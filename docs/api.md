# API reference

Base URL: `/api/v1`

All requests except login require:

```http
Authorization: Bearer <access-token>
X-NEXTERP-SITE: demo
```

Errors have one shape:

```json
{"error":{"code":"validation_error","message":"Customer is required"}}
```

## Authentication and platform

| Method | Route | Purpose |
| --- | --- | --- |
| POST | `/auth/login` | Authenticate inside the selected site |
| GET | `/auth/me` | Return tenant-bound token claims |
| GET | `/modules` | List enabled applications and DocType counts |
| GET | `/doctypes` | List permitted document definitions |
| GET | `/doctypes/{name}` | Read one definition |
| POST | `/doctypes` | Create a definition; System Manager only |
| PUT | `/doctypes/{name}` | Update fields, permissions, or workflow |

Login example:

```bash
curl -s http://localhost:8080/api/v1/auth/login \
  -H 'Content-Type: application/json' \
  -H 'X-NEXTERP-SITE: demo' \
  -d '{"email":"admin@demo.local","password":"admin123"}'
```

## Documents

| Method | Route | Purpose |
| --- | --- | --- |
| GET | `/documents/{doctype}` | Permission-filtered list with `q`, `docstatus`, `limit`, and `offset` |
| POST | `/documents/{doctype}` | Validate metadata fields, allocate a name, and create a draft |
| GET | `/documents/{doctype}/{id-or-name}` | Read one document |
| PUT | `/documents/{doctype}/{id}?version=N` | Update a draft with optimistic concurrency |
| DELETE | `/documents/{doctype}/{id}` | Delete a draft |
| POST | `/documents/{doctype}/{id}/actions/{action}` | Execute a configured workflow transition |
| POST | `/documents/{doctype}/{id}/submit` | Compatibility shortcut for the configured Submit transition |
| POST | `/documents/{doctype}/{id}/cancel` | Compatibility shortcut for the configured Cancel transition |
| GET | `/documents/{doctype}/{id}/timeline` | Audit events and comments |
| POST | `/documents/{doctype}/{id}/comments` | Add a comment |

The body for create and update is the document's field-value object:

```json
{
  "customer_name": "Example Industries",
  "customer_group": "Commercial",
  "territory": "South India",
  "credit_limit": 500000
}
```

## Search, reports, and administration

| Method | Route | Purpose |
| --- | --- | --- |
| GET | `/search?q=...` | Permission-aware cross-DocType PostgreSQL search |
| GET | `/dashboard` | Site-wide metrics and recent records |
| GET | `/reports/general-ledger` | Append-only accounting ledger |
| GET | `/reports/stock-balance` | Quantity and value by item and warehouse |
| GET | `/audit` | Recent immutable audit events; System Manager only |
| GET | `/users/roles` | Role assignment summary |
| GET | `/users` | List site-local users; System Manager only |
| POST | `/users` | Create a user with initial roles |
| PUT | `/users/{id}/roles` | Replace a user's site roles |

## Important response codes

| Status | Meaning |
| --- | --- |
| 400 | Malformed or unknown JSON fields |
| 401 | Missing, expired, or wrong-site token |
| 403 | Role or document permission denied |
| 404 | Unknown site, DocType, or document |
| 409 | Duplicate record, invalid workflow state, submitted mutation, or version conflict |
| 422 | Metadata validation or ledger posting failure |
