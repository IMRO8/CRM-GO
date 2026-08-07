package db

import (
	"context"
	"embed"
	"fmt"
	"sort"
	"strings"
	"sync"

	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgxpool"
)

//go:embed migrations/*.sql
var migrations embed.FS

type Store struct { Pool *pgxpool.Pool; Site string }
type SiteManager struct { mu sync.Mutex; dsns map[string]string; pools map[string]*Store; defaultSite string }

func NewSiteManager(dsns map[string]string, defaultSite string) *SiteManager { return &SiteManager{dsns:dsns,pools:map[string]*Store{},defaultSite:defaultSite} }
func (m *SiteManager) DefaultSite() string { return m.defaultSite }
func (m *SiteManager) Has(site string) bool { _, ok := m.dsns[site]; return ok }
func (m *SiteManager) SiteNames() []string { out:=make([]string,0,len(m.dsns)); for site:=range m.dsns { out=append(out,site) }; sort.Strings(out); return out }
func (m *SiteManager) Get(ctx context.Context, site string) (*Store,error) {
	m.mu.Lock(); defer m.mu.Unlock(); if s:=m.pools[site]; s!=nil { return s,nil }
	dsn,ok:=m.dsns[site]; if !ok { return nil,fmt.Errorf("unknown site %q",site) }
	pool,err:=pgxpool.New(ctx,dsn); if err!=nil{return nil,err}; if err=pool.Ping(ctx);err!=nil{pool.Close();return nil,err}
	s:=&Store{Pool:pool,Site:site}; m.pools[site]=s; return s,nil
}
func (m *SiteManager) ForEach(ctx context.Context, fn func(string,*Store) error) error { for _,site:=range m.SiteNames(){s,err:=m.Get(ctx,site);if err!=nil{return err};if err=fn(site,s);err!=nil{return fmt.Errorf("site %s: %w",site,err)}};return nil }
func (m *SiteManager) Close(){m.mu.Lock();defer m.mu.Unlock();for _,s:=range m.pools{s.Pool.Close()}}

func (s *Store) Migrate(ctx context.Context) error {
	if _,err:=s.Pool.Exec(ctx,`CREATE TABLE IF NOT EXISTS schema_migrations (name text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())`);err!=nil{return err}
	entries,err:=migrations.ReadDir("migrations");if err!=nil{return err}; sort.Slice(entries,func(i,j int)bool{return entries[i].Name()<entries[j].Name()})
	for _,entry:=range entries { if entry.IsDir()||!strings.HasSuffix(entry.Name(),".sql"){continue}; var exists bool; if err=s.Pool.QueryRow(ctx,"SELECT EXISTS(SELECT 1 FROM schema_migrations WHERE name=$1)",entry.Name()).Scan(&exists);err!=nil{return err};if exists{continue};sqlBytes,err:=migrations.ReadFile("migrations/"+entry.Name());if err!=nil{return err};tx,err:=s.Pool.Begin(ctx);if err!=nil{return err};if _,err=tx.Exec(ctx,string(sqlBytes),pgx.QueryExecModeSimpleProtocol);err==nil{_,err=tx.Exec(ctx,"INSERT INTO schema_migrations(name) VALUES($1)",entry.Name())};if err!=nil{_ = tx.Rollback(ctx);return fmt.Errorf("migration %s: %w",entry.Name(),err)};if err=tx.Commit(ctx);err!=nil{return err} }
	return nil
}
