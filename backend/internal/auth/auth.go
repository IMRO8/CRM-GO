package auth

import (
	"crypto/hmac"
	"crypto/rand"
	"crypto/sha256"
	"crypto/subtle"
	"encoding/base64"
	"encoding/json"
	"errors"
	"fmt"
	"strconv"
	"strings"
	"time"
)

type Claims struct { Subject string `json:"sub"`; Email string `json:"email"`; FullName string `json:"name"`; Site string `json:"site"`; Roles []string `json:"roles"`; IssuedAt int64 `json:"iat"`; ExpiresAt int64 `json:"exp"` }
type TokenManager struct { secret []byte; ttl time.Duration }
func NewTokenManager(secret string, ttl time.Duration) *TokenManager { return &TokenManager{[]byte(secret), ttl} }

func (m *TokenManager) Issue(c Claims) (string, error) {
	now := time.Now(); c.IssuedAt = now.Unix(); c.ExpiresAt = now.Add(m.ttl).Unix()
	header := base64.RawURLEncoding.EncodeToString([]byte(`{"alg":"HS256","typ":"JWT"}`))
	body, err := json.Marshal(c); if err != nil { return "", err }
	payload := base64.RawURLEncoding.EncodeToString(body); input := header+"."+payload
	mac := hmac.New(sha256.New, m.secret); _, _ = mac.Write([]byte(input))
	return input+"."+base64.RawURLEncoding.EncodeToString(mac.Sum(nil)), nil
}

func (m *TokenManager) Parse(token string) (Claims, error) {
	var c Claims; parts := strings.Split(token, "."); if len(parts) != 3 { return c, errors.New("invalid token") }
	input := parts[0]+"."+parts[1]; mac := hmac.New(sha256.New, m.secret); _, _ = mac.Write([]byte(input))
	sig, err := base64.RawURLEncoding.DecodeString(parts[2]); if err != nil || !hmac.Equal(sig, mac.Sum(nil)) { return c, errors.New("invalid signature") }
	body, err := base64.RawURLEncoding.DecodeString(parts[1]); if err != nil || json.Unmarshal(body, &c) != nil { return c, errors.New("invalid claims") }
	if time.Now().Unix() >= c.ExpiresAt { return c, errors.New("token expired") }
	return c, nil
}

func HashPassword(password string) (string, error) {
	salt := make([]byte, 16); if _, err := rand.Read(salt); err != nil { return "", err }
	const rounds = 120000; key := pbkdf2([]byte(password), salt, rounds, 32)
	return fmt.Sprintf("pbkdf2_sha256$%d$%s$%s", rounds, base64.RawStdEncoding.EncodeToString(salt), base64.RawStdEncoding.EncodeToString(key)), nil
}

func VerifyPassword(encoded, password string) bool {
	parts := strings.Split(encoded, "$"); if len(parts) != 4 || parts[0] != "pbkdf2_sha256" { return false }
	rounds, err := strconv.Atoi(parts[1]); if err != nil || rounds < 10000 { return false }
	salt, e1 := base64.RawStdEncoding.DecodeString(parts[2]); expected, e2 := base64.RawStdEncoding.DecodeString(parts[3]); if e1 != nil || e2 != nil { return false }
	actual := pbkdf2([]byte(password), salt, rounds, len(expected)); return subtle.ConstantTimeCompare(actual, expected) == 1
}

func pbkdf2(password, salt []byte, iterations, keyLen int) []byte {
	hLen := sha256.Size; blocks := (keyLen+hLen-1)/hLen; out := make([]byte, 0, blocks*hLen)
	for i:=1;i<=blocks;i++ { mac:=hmac.New(sha256.New,password); mac.Write(salt); mac.Write([]byte{byte(i>>24),byte(i>>16),byte(i>>8),byte(i)}); u:=mac.Sum(nil); t:=append([]byte(nil),u...); for j:=1;j<iterations;j++ { mac=hmac.New(sha256.New,password); mac.Write(u); u=mac.Sum(nil); for k:=range t { t[k]^=u[k] } }; out=append(out,t...) }
	return out[:keyLen]
}

