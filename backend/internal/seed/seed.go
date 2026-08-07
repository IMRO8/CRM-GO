package seed

import (
	"context"
	_ "embed"
	"encoding/json"
	"fmt"
	"time"

	"github.com/nexterp/nexterp/backend/internal/auth"
	"github.com/nexterp/nexterp/backend/internal/db"
)

//go:embed definitions.json
var definitionsJSON []byte

type definition struct {
	Name string `json:"name"`; Label string `json:"label"`; Module string `json:"module"`; Icon string `json:"icon"`; Autoname string `json:"autoname"`; TitleField string `json:"title_field"`
	ListFields []string `json:"list_fields"`; SearchFields []string `json:"search_fields"`; Fields json.RawMessage `json:"fields"`; Permissions json.RawMessage `json:"permissions"`; Workflow json.RawMessage `json:"workflow"`
	IsSubmittable bool `json:"is_submittable"`; System bool `json:"system"`
}

var modules = []struct{Name,Label,Icon string; Position int}{
	{"Setup","Setup","mdi-cog-outline",5},{"Accounting","Accounting","mdi-calculator-variant-outline",10},{"CRM","CRM","mdi-bullseye-arrow",20},{"Selling","Selling","mdi-handshake-outline",30},{"Buying","Buying","mdi-cart-arrow-down",40},{"Stock","Stock","mdi-package-variant-closed",50},{"HR","HR","mdi-account-group-outline",60},{"Payroll","Payroll","mdi-cash-multiple",70},{"Manufacturing","Manufacturing","mdi-factory",80},{"Projects","Projects","mdi-briefcase-outline",90},{"Support","Support","mdi-lifebuoy",100},
}

func Install(ctx context.Context, store *db.Store, adminEmail, adminPassword string, withDemo bool) error {
	for _,m:=range modules { if _,err:=store.Pool.Exec(ctx,`INSERT INTO modules(name,label,icon,position) VALUES($1,$2,$3,$4) ON CONFLICT(name) DO UPDATE SET label=EXCLUDED.label,icon=EXCLUDED.icon,position=EXCLUDED.position`,m.Name,m.Label,m.Icon,m.Position);err!=nil{return err} }
	var defs []definition; if err:=json.Unmarshal(definitionsJSON,&defs);err!=nil{return err}
	draftWorkflow:=json.RawMessage(`{"states":["Draft","Submitted","Cancelled"],"transitions":[{"action":"Submit","from":"Draft","to":"Submitted"},{"action":"Cancel","from":"Submitted","to":"Cancelled"}]}`)
	for _,d:=range defs { if len(d.Permissions)==0{d.Permissions=permissionsFor(d.Module)};if len(d.Workflow)==0&&d.IsSubmittable{d.Workflow=draftWorkflow}; if len(d.Workflow)==0{d.Workflow=json.RawMessage(`{}`)}; if len(d.SearchFields)==0{d.SearchFields=d.ListFields}; _,err:=store.Pool.Exec(ctx,`INSERT INTO doctype_definitions(name,label,module,icon,autoname,title_field,fields,list_fields,search_fields,permissions,workflow,is_submittable,system) VALUES($1,$2,$3,$4,$5,NULLIF($6,''),$7,$8,$9,$10,$11,$12,$13) ON CONFLICT(name) DO UPDATE SET label=EXCLUDED.label,module=EXCLUDED.module,icon=EXCLUDED.icon,fields=EXCLUDED.fields,list_fields=EXCLUDED.list_fields,search_fields=EXCLUDED.search_fields,permissions=EXCLUDED.permissions,workflow=EXCLUDED.workflow,is_submittable=EXCLUDED.is_submittable,updated_at=now()`,d.Name,d.Label,d.Module,d.Icon,d.Autoname,d.TitleField,d.Fields,d.ListFields,d.SearchFields,d.Permissions,d.Workflow,d.IsSubmittable,d.System);if err!=nil{return fmt.Errorf("doctype %s: %w",d.Name,err)} }
	var adminID string; err:=store.Pool.QueryRow(ctx,"SELECT id::text FROM users WHERE email=$1",adminEmail).Scan(&adminID)
	if err!=nil { hash,e:=auth.HashPassword(adminPassword);if e!=nil{return e};if e=store.Pool.QueryRow(ctx,`INSERT INTO users(email,password_hash,full_name) VALUES($1,$2,'System Administrator') RETURNING id::text`,adminEmail,hash).Scan(&adminID);e!=nil{return e} }
	roles:=[]string{"Administrator","System Manager","Accounts Manager","Sales Manager","Purchase Manager","Stock Manager","HR Manager","Manufacturing Manager","Projects Manager","Support Manager"};for _,role:=range roles{if _,err=store.Pool.Exec(ctx,"INSERT INTO user_roles(user_id,role) VALUES($1,$2) ON CONFLICT DO NOTHING",adminID,role);err!=nil{return err}}
	if withDemo { return seedDemo(ctx,store,adminID) }; return nil
}

func permissionsFor(module string) json.RawMessage {
	role:=map[string]string{"Accounting":"Accounts Manager","CRM":"Sales Manager","Selling":"Sales Manager","Buying":"Purchase Manager","Stock":"Stock Manager","HR":"HR Manager","Payroll":"HR Manager","Manufacturing":"Manufacturing Manager","Projects":"Projects Manager","Support":"Support Manager"}[module]
	perms:=map[string][]string{"Administrator":{"*"},"System Manager":{"*"}}
	if role!=""{perms[role]=[]string{"read","create","write","delete","submit","cancel"}}
	b,_:=json.Marshal(perms);return b
}

func seedDemo(ctx context.Context, store *db.Store, owner string) error {
	var count int; if err:=store.Pool.QueryRow(ctx,"SELECT count(*) FROM documents").Scan(&count);err!=nil||count>0{return err}
	today:=time.Now().Format("2006-01-02"); samples:=[]struct{doctype,name,state string;status int;data map[string]any}{
		{"Company","COMP-001","Draft",0,map[string]any{"company_name":"Northstar Components","abbr":"NC","country":"India","default_currency":"INR","tax_id":"29AABCN1234F1Z5"}},
		{"Customer","CUST-00001","Draft",0,map[string]any{"customer_name":"Aperture Retail","customer_group":"Commercial","territory":"South India","email":"accounts@aperture.example","credit_limit":500000}},
		{"Customer","CUST-00002","Draft",0,map[string]any{"customer_name":"Meridian Labs","customer_group":"Commercial","territory":"West India","email":"finance@meridian.example","credit_limit":750000}},
		{"Supplier","SUPP-00001","Draft",0,map[string]any{"supplier_name":"Vertex Industrial Supply","supplier_group":"Raw Material","country":"India","email":"orders@vertex.example"}},
		{"Item","ITEM-00001","Draft",0,map[string]any{"item_code":"AL-6061","item_name":"Aluminium Sheet 6061","item_group":"Raw Material","stock_uom":"Kg","is_stock_item":true,"standard_rate":285}},
		{"Item","ITEM-00002","Draft",0,map[string]any{"item_code":"ENC-100","item_name":"Control Enclosure","item_group":"Finished Goods","stock_uom":"Nos","is_stock_item":true,"standard_rate":2450}},
		{"Warehouse","WH-001","Draft",0,map[string]any{"warehouse_name":"Main Stores - NC","company":"COMP-001","is_group":false}},
		{"Employee","EMP-00001","Draft",0,map[string]any{"employee_name":"Meera Shah","department":"Operations","designation":"Production Manager","date_of_joining":"2024-04-08","status":"Active","salary":95000}},
		{"Project","PROJ-2026-001","Draft",0,map[string]any{"project_name":"Aurora Controls Rollout","customer":"CUST-00001","status":"Open","expected_start_date":today,"percent_complete":42,"budget":1800000}},
		{"Sales Invoice","SINV-2026-00418","Submitted",1,map[string]any{"posting_date":today,"customer":"CUST-00001","due_date":today,"income_account":"Sales","receivable_account":"Accounts Receivable","items":[]any{map[string]any{"item":"ITEM-00002","qty":50,"rate":3690,"amount":184500}},"net_total":184500,"tax_amount":0,"grand_total":184500,"outstanding_amount":184500}},
		{"Purchase Order","PO-2026-00187","Submitted",1,map[string]any{"transaction_date":today,"supplier":"SUPP-00001","schedule_date":today,"items":[]any{map[string]any{"item":"ITEM-00001","qty":240,"rate":301,"amount":72240}},"grand_total":72240}},
		{"Work Order","WO-2026-00063","Submitted",1,map[string]any{"production_item":"ITEM-00002","bom":"BOM-00001","qty":100,"planned_start_date":today,"wip_warehouse":"WH-001","target_warehouse":"WH-001","status":"In Process"}},
		{"Issue","ISS-2026-00129","Draft",0,map[string]any{"subject":"Intermittent relay fault on batch C18","customer":"CUST-00002","status":"Open","priority":"High","raised_by":"ops@meridian.example","description":"Relay output drops after extended load."}},
	}
	for _,s:=range samples { b,_:=json.Marshal(s.data); search:=s.name+" "+string(b); if _,err:=store.Pool.Exec(ctx,`INSERT INTO documents(doctype,name,owner_id,docstatus,workflow_state,data,search_text) VALUES($1,$2,$3,$4,$5,$6,$7)`,s.doctype,s.name,owner,s.status,s.state,b,search);err!=nil{return err} }
	return nil
}
