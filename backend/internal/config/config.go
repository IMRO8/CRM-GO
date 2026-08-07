package config

import (
	"encoding/json"
	"fmt"
	"log/slog"
	"os"
	"strconv"
	"strings"
	"time"
)

type Config struct {
	ListenAddress string
	Sites map[string]string
	DefaultSite string
	JWTSecret string
	TokenTTL time.Duration
	AllowedOrigins []string
	AutoMigrate bool
	SeedDemo bool
	AdminEmail string
	AdminPassword string
	LogLevel slog.Level
}

func Load() (Config, error) {
	c := Config{
		ListenAddress: env("LISTEN_ADDRESS", ":8080"), DefaultSite: env("DEFAULT_SITE", "demo"),
		JWTSecret: env("JWT_SECRET", "change-me-in-production-at-least-32-chars"), TokenTTL: 8*time.Hour,
		AllowedOrigins: split(env("ALLOWED_ORIGINS", "http://localhost:3000,http://localhost:5173")),
		AutoMigrate: envBool("AUTO_MIGRATE", true), SeedDemo: envBool("SEED_DEMO", true),
		AdminEmail: env("ADMIN_EMAIL", "admin@demo.local"), AdminPassword: env("ADMIN_PASSWORD", "admin123"),
		LogLevel: slog.LevelInfo,
	}
	if raw := os.Getenv("TOKEN_TTL"); raw != "" { d, err := time.ParseDuration(raw); if err != nil { return c, fmt.Errorf("TOKEN_TTL: %w", err) }; c.TokenTTL = d }
	if strings.EqualFold(os.Getenv("LOG_LEVEL"), "debug") { c.LogLevel = slog.LevelDebug }
	if raw := os.Getenv("SITE_DATABASES"); raw != "" {
		if err := json.Unmarshal([]byte(raw), &c.Sites); err != nil { return c, fmt.Errorf("SITE_DATABASES must be a JSON object: %w", err) }
	} else {
		dsn := env("DATABASE_URL", "postgres://nexterp:nexterp@localhost:5432/nexterp_demo?sslmode=disable")
		c.Sites = map[string]string{c.DefaultSite: dsn}
	}
	if _, ok := c.Sites[c.DefaultSite]; !ok { return c, fmt.Errorf("DEFAULT_SITE %q is not present in SITE_DATABASES", c.DefaultSite) }
	if len(c.JWTSecret) < 32 { return c, fmt.Errorf("JWT_SECRET must contain at least 32 characters") }
	return c, nil
}

func env(k, fallback string) string { if v := os.Getenv(k); v != "" { return v }; return fallback }
func envBool(k string, fallback bool) bool { v := os.Getenv(k); if v == "" { return fallback }; parsed, err := strconv.ParseBool(v); if err != nil { return fallback }; return parsed }
func split(v string) []string { var out []string; for _, x := range strings.Split(v, ",") { if x = strings.TrimSpace(x); x != "" { out = append(out, x) } }; return out }

