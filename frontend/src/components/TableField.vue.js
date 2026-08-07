import { computed } from 'vue';
const props = defineProps(), emit = defineEmits();
const columns = computed(() => { const o = String(props.options || ''); if (o.includes('Journal'))
    return [{ k: 'account', l: 'Account', n: false }, { k: 'party_type', l: 'Party type', n: false }, { k: 'party', l: 'Party', n: false }, { k: 'debit', l: 'Debit', n: true }, { k: 'credit', l: 'Credit', n: true }]; if (o.includes('Timesheet'))
    return [{ k: 'project', l: 'Project', n: false }, { k: 'activity', l: 'Activity', n: false }, { k: 'hours', l: 'Hours', n: true }]; if (o.includes('Payroll'))
    return [{ k: 'employee', l: 'Employee', n: false }, { k: 'gross_pay', l: 'Gross', n: true }, { k: 'deductions', l: 'Deductions', n: true }, { k: 'net_pay', l: 'Net', n: true }]; if (o.includes('Operation'))
    return [{ k: 'operation', l: 'Operation', n: false }, { k: 'workstation', l: 'Workstation', n: false }, { k: 'time_in_mins', l: 'Minutes', n: true }, { k: 'hour_rate', l: 'Rate', n: true }]; return [{ k: 'item', l: 'Item', n: false }, { k: 'qty', l: 'Qty', n: true }, { k: 'rate', l: 'Rate', n: true }, { k: 'amount', l: 'Amount', n: true }, { k: 'warehouse', l: 'Warehouse', n: false }]; });
function setCell(i, key, value) { const rows = [...(props.modelValue || [])]; rows[i] = { ...rows[i], [key]: value }; if ((key === 'qty' || key === 'rate') && rows[i].qty != null && rows[i].rate != null)
    rows[i].amount = Number(rows[i].qty) * Number(rows[i].rate); emit('update:modelValue', rows); }
function add() { emit('update:modelValue', [...(props.modelValue || []), Object.fromEntries(columns.value.map(c => [c.k, c.n ? 0 : '']))]); }
function remove(i) { emit('update:modelValue', (props.modelValue || []).filter((_, x) => x !== i)); }
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
// CSS variable injection 
// CSS variable injection end 
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "table-field" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "table-scroll" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.table, __VLS_intrinsicElements.table)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.thead, __VLS_intrinsicElements.thead)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.tr, __VLS_intrinsicElements.tr)({});
for (const [col] of __VLS_getVForSourceType((__VLS_ctx.columns))) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.th, __VLS_intrinsicElements.th)({
        key: (col.k),
    });
    (col.l);
}
__VLS_asFunctionalElement(__VLS_intrinsicElements.th)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.tbody, __VLS_intrinsicElements.tbody)({});
for (const [row, i] of __VLS_getVForSourceType((__VLS_ctx.modelValue))) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.tr, __VLS_intrinsicElements.tr)({
        key: (i),
    });
    for (const [col] of __VLS_getVForSourceType((__VLS_ctx.columns))) {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.td, __VLS_intrinsicElements.td)({
            key: (col.k),
        });
        __VLS_asFunctionalElement(__VLS_intrinsicElements.input)({
            ...{ onInput: (...[$event]) => {
                    __VLS_ctx.setCell(i, col.k, $event.target.value);
                } },
            type: (col.n ? 'number' : 'text'),
            value: (row[col.k]),
            disabled: (__VLS_ctx.disabled),
        });
    }
    __VLS_asFunctionalElement(__VLS_intrinsicElements.td, __VLS_intrinsicElements.td)({});
    if (!__VLS_ctx.disabled) {
        const __VLS_0 = {}.VBtn;
        /** @type {[typeof __VLS_components.VBtn, typeof __VLS_components.vBtn, ]} */ ;
        // @ts-ignore
        const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
            ...{ 'onClick': {} },
            icon: "mdi-delete-outline",
            size: "x-small",
            variant: "text",
            color: "error",
        }));
        const __VLS_2 = __VLS_1({
            ...{ 'onClick': {} },
            icon: "mdi-delete-outline",
            size: "x-small",
            variant: "text",
            color: "error",
        }, ...__VLS_functionalComponentArgsRest(__VLS_1));
        let __VLS_4;
        let __VLS_5;
        let __VLS_6;
        const __VLS_7 = {
            onClick: (...[$event]) => {
                if (!(!__VLS_ctx.disabled))
                    return;
                __VLS_ctx.remove(i);
            }
        };
        var __VLS_3;
    }
}
if (!__VLS_ctx.modelValue?.length) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.tr, __VLS_intrinsicElements.tr)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.td, __VLS_intrinsicElements.td)({
        colspan: (__VLS_ctx.columns.length + 1),
        ...{ class: "empty-row" },
    });
}
if (!__VLS_ctx.disabled) {
    const __VLS_8 = {}.VBtn;
    /** @type {[typeof __VLS_components.VBtn, typeof __VLS_components.vBtn, typeof __VLS_components.VBtn, typeof __VLS_components.vBtn, ]} */ ;
    // @ts-ignore
    const __VLS_9 = __VLS_asFunctionalComponent(__VLS_8, new __VLS_8({
        ...{ 'onClick': {} },
        ...{ class: "mt-2" },
        size: "small",
        variant: "tonal",
        prependIcon: "mdi-plus",
    }));
    const __VLS_10 = __VLS_9({
        ...{ 'onClick': {} },
        ...{ class: "mt-2" },
        size: "small",
        variant: "tonal",
        prependIcon: "mdi-plus",
    }, ...__VLS_functionalComponentArgsRest(__VLS_9));
    let __VLS_12;
    let __VLS_13;
    let __VLS_14;
    const __VLS_15 = {
        onClick: (__VLS_ctx.add)
    };
    __VLS_11.slots.default;
    var __VLS_11;
}
/** @type {__VLS_StyleScopedClasses['table-field']} */ ;
/** @type {__VLS_StyleScopedClasses['table-scroll']} */ ;
/** @type {__VLS_StyleScopedClasses['empty-row']} */ ;
/** @type {__VLS_StyleScopedClasses['mt-2']} */ ;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            columns: columns,
            setCell: setCell,
            add: add,
            remove: remove,
        };
    },
    __typeEmits: {},
    __typeProps: {},
});
export default (await import('vue')).defineComponent({
    setup() {
        return {};
    },
    __typeEmits: {},
    __typeProps: {},
});
; /* PartiallyEnd: #4569/main.vue */
