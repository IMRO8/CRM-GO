# nextERP

nextERP is a metadata-driven ERP application platform inspired by Frappe's core ideas and implemented with Vue 3/Vuetify, Go, and PostgreSQL.

It is not a reskin of ERPNext. The reusable platform layer is the product: administrators can define document types, fields, naming rules, role permissions, and workflows; nextERP then supplies storage, REST APIs, list/form views, search, version checks, comments, and audit history.

## Included in this v1

- One PostgreSQL database per tenant site, resolved by hostname or `X-NEXTERP-SITE`.
- JWT authentication, PBKDF2 password hashing, tenant-bound tokens, and role permissions enforced by the API.
- Metadata-driven document types with generated Vue list and form interfaces.
- Custom fields: data, text, select, link, date, datetime, currency, numeric, checkbox, and child table.
- Configurable numbering, optimistic concurrency, draft/submitted/cancelled lifecycle, approval workflows, comments, and immutable audit events.
- Permission-aware PostgreSQL full-text and fuzzy search.
- Append-only general ledger and stock ledger posting from submitted documents.
- Standard applications for Accounting, CRM, Selling, Buying, Stock, HR, Payroll, Manufacturing, Projects, Support, and Setup.
- Seeded demo site containing representative master data and transactions.

The included standard applications are a coherent platform demonstration. Advanced ERPNext-scale capabilities such as statutory payroll engines for every jurisdiction, automated MRP planning, bank reconciliation, consolidated financial statements, and arbitrary server-side administrator scripts are intentionally outside this v1.

## Fastest way to run

Requirements: Docker Desktop with Docker Compose v2.

```bash
cp .env.example .env
docker compose up --build
```

Open [http://localhost:3000](http://localhost:3000).

The backend status is available at [http://localhost:8080](http://localhost:8080), with its health endpoint at [http://localhost:8080/health](http://localhost:8080/health).

Demo login:

```text
Site: demo
Email: admin@demo.local
Password: admin123
```

Change `ADMIN_PASSWORD`, `POSTGRES_PASSWORD`, and `JWT_SECRET` before exposing the system beyond local development.

Useful commands:

```bash
# Follow service logs
docker compose logs -f api frontend postgres

# Stop services but keep database data
docker compose down

# Stop and remove the local database volume
docker compose down --volumes

# Run the real API smoke test after the stack is healthy
./tests/smoke.sh
```

The Go service automatically applies idempotent migrations and installs standard metadata when a site database starts for the first time.

### If sign-in fails

The frontend access log only confirms that the browser loaded the page. Check the API and the login endpoint directly:

```bash
docker compose ps
docker compose logs --tail=100 api
curl -i http://localhost:3000/api/v1/auth/login \
  -H 'Content-Type: application/json' \
  -H 'X-NEXTERP-SITE: demo' \
  -d '{"email":"admin@demo.local","password":"admin123"}'
```

Use the `ADMIN_EMAIL` and `ADMIN_PASSWORD` values from your `.env` if you changed them. If this is a disposable first-time installation and the database contains stale credentials, the following command removes all nextERP PostgreSQL data and recreates the demo administrator on the next start:

```bash
docker compose down --volumes
docker compose up --build
```

Do not remove the volume when it contains data you need to keep.

## Local development without containers

Requirements: Go 1.24+, Node.js 22+, npm, and PostgreSQL 16+.

Create a database and start the backend:

```bash
createdb nexterp_demo
cd backend
export DATABASE_URL='postgres://nexterp:nexterp@localhost:5432/nexterp_demo?sslmode=disable'
export JWT_SECRET='local-development-secret-change-me-123456'
export DEFAULT_SITE='demo'
export ADMIN_EMAIL='admin@demo.local'
export ADMIN_PASSWORD='admin123'
export AUTO_MIGRATE='true'
export SEED_DEMO='true'
go mod tidy
go run ./cmd/server
```

In another terminal:

```bash
cd frontend
npm install
npm run dev
```

The development server runs at [http://localhost:3000](http://localhost:3000) and proxies `/api` to the Go service on port 8080.

## Create another isolated site

The `nexterp-site` command creates a separate PostgreSQL database, migrates it, installs all standard document definitions, and creates its administrator:

```bash
docker compose run --rm --entrypoint nexterp-site api \
  --site acme \
  --database nexterp_acme \
  --admin-dsn 'postgres://nexterp:nexterp@postgres:5432/postgres?sslmode=disable' \
  --admin-email admin@acme.example \
  --admin-password 'choose-a-strong-password'
```

Then place the complete site map in `.env` and restart the API:

```bash
SITE_DATABASES={"demo":"postgres://nexterp:nexterp@postgres:5432/nexterp_demo?sslmode=disable","acme":"postgres://nexterp:nexterp@postgres:5432/nexterp_acme?sslmode=disable"}
docker compose up -d api
```

Use `acme` on the login screen. In production, `acme.your-domain.example` resolves the same site without a custom header.

## Verification

```bash
cd frontend && npm run build
cd ../backend && go test ./...
```

`npm run build` includes strict Vue/TypeScript checking. The API smoke test exercises authentication, metadata retrieval, document creation, global search, update, and deletion against PostgreSQL.

## Project layout

```text
frontend/                 Vue 3 + Vuetify desk application
backend/cmd/server/       Go API entry point
backend/cmd/site/         Isolated-site provisioning command
backend/internal/auth/    Password and tenant-bound JWT implementation
backend/internal/db/      Site pool manager and SQL migration runner
backend/internal/httpapi/ REST API, permissions, workflow and posting engine
backend/internal/seed/    Standard modules, DocTypes and demo records
docs/                     Architecture and API reference
tests/smoke.sh            End-to-end API smoke test
docker-compose.yml        Complete local stack
```

The root `app/` directory is a lightweight product preview for the hosted review surface. The deployable ERP itself is `frontend/` + `backend/` + PostgreSQL.

See [Architecture](docs/architecture.md) and [API reference](docs/api.md) for implementation details.
