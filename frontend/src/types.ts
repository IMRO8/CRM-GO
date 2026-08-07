export type FieldType = 'Data'|'Text'|'Select'|'Link'|'Date'|'Datetime'|'Currency'|'Float'|'Int'|'Check'|'Table'
export interface DocField { name:string; label:string; type:FieldType; required?:boolean; read_only?:boolean; hidden?:boolean; options?:string|string[]; default?:unknown; description?:string }
export interface DocType { name:string; label:string; module:string; icon:string; autoname:string; title_field?:string; fields:DocField[]; list_fields:string[]; search_fields:string[]; permissions:Record<string,string[]>; workflow:Record<string,unknown>; is_submittable:boolean; track_changes:boolean; system:boolean }
export interface ERPDocument { id:string; doctype:string; name:string; owner_id?:string; docstatus:0|1|2; workflow_state:string; version:number; data:Record<string,any>; created_at:string; updated_at:string }
export interface Module { name:string; label:string; icon:string; position:number; doctype_count:number }
export interface User { id:string; email:string; full_name:string; roles:string[] }
export interface TimelineItem { kind:'audit'|'comment'; action:string; actor:string; created_at:string; metadata:Record<string,any> }
