package main

import (
	"context"
	"flag"
	"fmt"
	"net/url"
	"os"
	"regexp"
	"strings"

	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/nexterp/nexterp/backend/internal/db"
	"github.com/nexterp/nexterp/backend/internal/seed"
)

var validDatabase = regexp.MustCompile(`^[a-z][a-z0-9_]{2,62}$`)

func main() {
	adminDSN:=flag.String("admin-dsn","postgres://nexterp:nexterp@localhost:5432/postgres?sslmode=disable","PostgreSQL administrative DSN")
	database:=flag.String("database","","Database to create")
	site:=flag.String("site","","Site slug")
	email:=flag.String("admin-email","admin@example.com","Initial administrator email")
	password:=flag.String("admin-password","","Initial administrator password")
	withDemo:=flag.Bool("demo",false,"Install representative demo records")
	flag.Parse()
	if *site==""||*database==""||*password==""||!validDatabase.MatchString(*database){fmt.Fprintln(os.Stderr,"site, a safe database name, and admin-password are required");os.Exit(2)}
	ctx:=context.Background();admin,err:=pgxpool.New(ctx,*adminDSN);must(err);defer admin.Close()
	var exists bool;must(admin.QueryRow(ctx,"SELECT EXISTS(SELECT 1 FROM pg_database WHERE datname=$1)",*database).Scan(&exists))
	if !exists { _,err=admin.Exec(ctx,`CREATE DATABASE "`+strings.ReplaceAll(*database,`"`,`""`)+`"`);must(err) }
	u,err:=url.Parse(*adminDSN);must(err);u.Path="/"+*database
	pool,err:=pgxpool.New(ctx,u.String());must(err);defer pool.Close();store:=&db.Store{Pool:pool,Site:*site}
	must(store.Migrate(ctx));must(seed.Install(ctx,store,*email,*password,*withDemo))
	fmt.Printf("site %s is ready in database %s\n",*site,*database)
}
func must(err error){if err!=nil{fmt.Fprintln(os.Stderr,err);os.Exit(1)}}
