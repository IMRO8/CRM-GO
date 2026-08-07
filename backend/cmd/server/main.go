package main

import (
	"context"
	"log/slog"
	"net/http"
	"os"
	"os/signal"
	"syscall"
	"time"

	"github.com/nexterp/nexterp/backend/internal/auth"
	"github.com/nexterp/nexterp/backend/internal/config"
	"github.com/nexterp/nexterp/backend/internal/db"
	"github.com/nexterp/nexterp/backend/internal/httpapi"
	"github.com/nexterp/nexterp/backend/internal/seed"
)

func main() {
	cfg, err := config.Load()
	if err != nil { slog.Error("configuration failed", "error", err); os.Exit(1) }
	logger := slog.New(slog.NewJSONHandler(os.Stdout, &slog.HandlerOptions{Level: cfg.LogLevel}))
	sites := db.NewSiteManager(cfg.Sites, cfg.DefaultSite)
	defer sites.Close()

	ctx, cancel := signal.NotifyContext(context.Background(), syscall.SIGINT, syscall.SIGTERM)
	defer cancel()
	if cfg.AutoMigrate {
		if err := sites.ForEach(ctx, func(site string, store *db.Store) error {
			logger.Info("migrating site", "site", site)
			if err := store.Migrate(ctx); err != nil { return err }
			if err := seed.Install(ctx, store, cfg.AdminEmail, cfg.AdminPassword, cfg.SeedDemo); err != nil { return err }
			return nil
		}); err != nil { logger.Error("site initialization failed", "error", err); os.Exit(1) }
	}

	tokens := auth.NewTokenManager(cfg.JWTSecret, cfg.TokenTTL)
	api := httpapi.New(cfg, sites, tokens, logger)
	server := &http.Server{Addr: cfg.ListenAddress, Handler: api.Handler(), ReadHeaderTimeout: 10 * time.Second, IdleTimeout: 90 * time.Second}
	go func() {
		logger.Info("nextERP API listening", "address", cfg.ListenAddress, "sites", len(cfg.Sites))
		if err := server.ListenAndServe(); err != nil && err != http.ErrServerClosed { logger.Error("server stopped", "error", err); cancel() }
	}()
	<-ctx.Done()
	shutdown, stop := context.WithTimeout(context.Background(), 10*time.Second); defer stop()
	if err := server.Shutdown(shutdown); err != nil { logger.Error("graceful shutdown failed", "error", err) }
}

