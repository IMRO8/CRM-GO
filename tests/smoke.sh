#!/usr/bin/env sh
set -eu

API_URL="${API_URL:-http://localhost:8080/api/v1}"
SITE="${NEXTERP_SITE:-demo}"
EMAIL="${NEXTERP_EMAIL:-admin@demo.local}"
PASSWORD="${NEXTERP_PASSWORD:-admin123}"

login="$(curl -fsS "$API_URL/auth/login" -H 'Content-Type: application/json' -H "X-NEXTERP-SITE: $SITE" -d "{\"email\":\"$EMAIL\",\"password\":\"$PASSWORD\"}")"
token="$(printf '%s' "$login" | python3 -c 'import json,sys; print(json.load(sys.stdin)["data"]["access_token"])')"
headers="Authorization: Bearer $token"

curl -fsS "$API_URL/modules" -H "$headers" -H "X-NEXTERP-SITE: $SITE" >/dev/null
curl -fsS "$API_URL/doctypes/Customer" -H "$headers" -H "X-NEXTERP-SITE: $SITE" >/dev/null

stamp="$(date +%s)"
created="$(curl -fsS "$API_URL/documents/Customer" -H "$headers" -H "X-NEXTERP-SITE: $SITE" -H 'Content-Type: application/json' -d "{\"customer_name\":\"Smoke Test $stamp\",\"customer_group\":\"Commercial\",\"territory\":\"Test\"}")"
doc_id="$(printf '%s' "$created" | python3 -c 'import json,sys; print(json.load(sys.stdin)["data"]["id"])')"

curl -fsS "$API_URL/search?q=Smoke%20Test%20$stamp" -H "$headers" -H "X-NEXTERP-SITE: $SITE" | python3 -c 'import json,sys; assert len(json.load(sys.stdin)["data"]) >= 1'
curl -fsS -X DELETE "$API_URL/documents/Customer/$doc_id" -H "$headers" -H "X-NEXTERP-SITE: $SITE" >/dev/null

echo "nextERP smoke test passed"
