# nextERP architecture

## Design intent

nextERP uses Frappe's most valuable architectural pattern—business objects described by metadata—without dynamically creating a new SQL table for every object. Standard and custom documents use a shared, indexed document store. Integrity-sensitive accounting and stock movements are projected into append-only typed ledgers.

```mermaid
flowchart TD
    Browser[Vue + Vuetify desk]
    API[Go REST API]
    Resolver[Site resolver]
    Engine[Metadata document engine]
    Tenant[(PostgreSQL site database)]

    Browser --> API
    API --> Resolver
    Resolver --> Engine
    Engine --> Tenant
```

## Tenant isolation

Each site slug maps to a distinct PostgreSQL connection string in `SITE_DATABASES`. A request chooses a site from:

1. `X-NEXTERP-SITE`, used by the local Vue login screen and API clients.
2. The first hostname label, such as `acme` in `acme.example.com`.
3. `DEFAULT_SITE` for localhost and single-site deployments.

The API obtains a dedicated connection pool for that database. Users, tokens, roles, metadata, documents, ledger entries, number series, comments, and audit history are site-local. JWT claims contain the site slug and are rejected when reused against another site.

## Metadata document engine

`doctype_definitions` stores:

- identity, label, module, icon, and naming pattern;
- field definitions and list/search fields;
- role-to-action permissions;
- workflow states and transitions;
- document lifecycle and audit settings.

`documents` stores common envelope fields and a JSONB `data` payload. The database maintains GIN indexes for JSON queries, a generated full-text vector, and trigram search. This lets a new document type become immediately usable without a runtime database migration.

## Lifecycle and concurrency

Every document has `docstatus`, `workflow_state`, and `version`:

- `0`: editable draft or intermediate workflow state;
- `1`: submitted and immutable;
- `2`: cancelled and immutable.

Updates require the current version. A stale client receives HTTP `409` instead of overwriting another user's work. Workflow transitions execute inside the same transaction as ledger posting and audit insertion.

## Accounting and inventory integrity

Submitted Journal Entry, Sales Invoice, Purchase Invoice, and Payment Entry documents project balanced rows into `ledger_entries`. Submitted Purchase Receipt, Delivery Note, and Stock Entry documents project item movements into `stock_ledger_entries`. Cancellation appends reversing entries; it does not delete history.

Reports read these ledgers rather than recalculating financial truth from mutable document JSON.

## Security model

- PBKDF2-HMAC-SHA256 passwords with random salts and 120,000 iterations.
- HMAC-SHA256 signed access tokens bound to a single site.
- Permission checks in API handlers, independent of Vue visibility.
- Explicit create/read/write/delete/submit/cancel actions per role and document type.
- Transition-level role restrictions for approvals.
- Optimistic concurrency on every document update.
- Parameterized SQL and validated metadata names.
- Two-megabyte request-body limits and strict JSON decoding for typed endpoints.

For public production deployments, place the API behind TLS, use a managed secret store, shorten access-token lifetime, add rotating refresh tokens, rate limits, CSRF protection if cookie auth is introduced, database backup/restore automation, and per-site connection limits.

## Standard application metadata

The seed package installs representative document types for all requested applications:

| Application | Included document types |
| --- | --- |
| Accounting | Account, Journal Entry, Payment Entry, Sales Invoice, Purchase Invoice |
| CRM and Selling | Lead, Opportunity, Customer, Quotation, Sales Order, Delivery Note |
| Buying and Inventory | Supplier, Material Request, Purchase Order, Purchase Receipt, Item, Warehouse, Stock Entry |
| HR and Payroll | Employee, Attendance, Leave Application, Payroll Entry |
| Manufacturing | BOM, Production Plan, Work Order |
| Projects and Support | Project, Task, Timesheet, Issue |
| Setup | Company |
