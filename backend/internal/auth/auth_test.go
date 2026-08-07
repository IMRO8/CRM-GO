package auth

import (
	"testing"
	"time"
)

func TestPasswordRoundTrip(t *testing.T){hash,err:=HashPassword("correct horse battery staple");if err!=nil{t.Fatal(err)};if !VerifyPassword(hash,"correct horse battery staple"){t.Fatal("valid password rejected")};if VerifyPassword(hash,"wrong password"){t.Fatal("invalid password accepted")}}
func TestTokenIsSiteBound(t *testing.T){m:=NewTokenManager("a-secret-that-is-longer-than-thirty-two-bytes",time.Hour);token,err:=m.Issue(Claims{Subject:"user-1",Email:"admin@example.com",Site:"alpha",Roles:[]string{"System Manager"}});if err!=nil{t.Fatal(err)};claims,err:=m.Parse(token);if err!=nil{t.Fatal(err)};if claims.Site!="alpha"||claims.Subject!="user-1"{t.Fatalf("unexpected claims: %#v",claims)}}
