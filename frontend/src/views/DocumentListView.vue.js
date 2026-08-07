import { computed, onMounted, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { api, messageFrom } from '@/services/api';
import { usePlatformStore } from '@/stores/platform';
import StatusChip from '@/components/StatusChip.vue';
const route = useRoute(), router = useRouter(), platform = usePlatformStore(), meta = ref(), rows = ref([]), loading = ref(true), error = ref(''), query = ref(''), status = ref(null), page = ref(1), total = ref(0);
let timer;
const doctype = computed(() => String(route.params.doctype)), headers = computed(() => meta.value?.list_fields || []);
async function load() { loading.value = true; error.value = ''; try {
    meta.value = await platform.getDoctype(doctype.value);
    const { data } = await api.get(`/documents/${encodeURIComponent(doctype.value)}`, { params: { q: query.value, docstatus: status.value, limit: 25, offset: (page.value - 1) * 25 } });
    rows.value = data.data;
    total.value = data.meta.total;
}
catch (e) {
    error.value = messageFrom(e);
}
finally {
    loading.value = false;
} }
watch([query, status], () => { page.value = 1; clearTimeout(timer); timer = window.setTimeout(load, 260); });
watch(page, load);
watch(doctype, () => { query.value = ''; status.value = null; page.value = 1; load(); });
onMounted(load);
function open(doc) { router.push({ name: 'document', params: { doctype: doctype.value, id: doc.id } }); }
function show(value) { if (value == null || value === '')
    return '—'; if (typeof value === 'number')
    return value.toLocaleString('en-IN'); if (Array.isArray(value))
    return `${value.length} row${value.length === 1 ? '' : 's'}`; return String(value); }
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
/** @type {__VLS_StyleScopedClasses['doc-table']} */ ;
/** @type {__VLS_StyleScopedClasses['doc-table']} */ ;
/** @type {__VLS_StyleScopedClasses['doc-table']} */ ;
/** @type {__VLS_StyleScopedClasses['doc-table']} */ ;
/** @type {__VLS_StyleScopedClasses['list-head']} */ ;
/** @type {__VLS_StyleScopedClasses['list-toolbar']} */ ;
/** @type {__VLS_StyleScopedClasses['list-head']} */ ;
// CSS variable injection 
// CSS variable injection end 
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "page-container" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "list-head" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "d-flex align-center ga-3" },
});
const __VLS_0 = {}.VBtn;
/** @type {[typeof __VLS_components.VBtn, typeof __VLS_components.vBtn, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    icon: "mdi-arrow-left",
    variant: "text",
    size: "small",
    to: ({ name: 'module', params: { module: __VLS_ctx.meta?.module || '' } }),
}));
const __VLS_2 = __VLS_1({
    icon: "mdi-arrow-left",
    variant: "text",
    size: "small",
    to: ({ name: 'module', params: { module: __VLS_ctx.meta?.module || '' } }),
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
const __VLS_4 = {}.VAvatar;
/** @type {[typeof __VLS_components.VAvatar, typeof __VLS_components.vAvatar, typeof __VLS_components.VAvatar, typeof __VLS_components.vAvatar, ]} */ ;
// @ts-ignore
const __VLS_5 = __VLS_asFunctionalComponent(__VLS_4, new __VLS_4({
    color: "primary",
    variant: "tonal",
    rounded: "lg",
}));
const __VLS_6 = __VLS_5({
    color: "primary",
    variant: "tonal",
    rounded: "lg",
}, ...__VLS_functionalComponentArgsRest(__VLS_5));
__VLS_7.slots.default;
const __VLS_8 = {}.VIcon;
/** @type {[typeof __VLS_components.VIcon, typeof __VLS_components.vIcon, typeof __VLS_components.VIcon, typeof __VLS_components.vIcon, ]} */ ;
// @ts-ignore
const __VLS_9 = __VLS_asFunctionalComponent(__VLS_8, new __VLS_8({}));
const __VLS_10 = __VLS_9({}, ...__VLS_functionalComponentArgsRest(__VLS_9));
__VLS_11.slots.default;
(__VLS_ctx.meta?.icon);
var __VLS_11;
var __VLS_7;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.h1, __VLS_intrinsicElements.h1)({
    ...{ class: "page-title" },
});
(__VLS_ctx.meta?.label || __VLS_ctx.doctype);
__VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({
    ...{ class: "page-subtitle" },
});
(__VLS_ctx.total);
(__VLS_ctx.meta?.module);
const __VLS_12 = {}.VBtn;
/** @type {[typeof __VLS_components.VBtn, typeof __VLS_components.vBtn, typeof __VLS_components.VBtn, typeof __VLS_components.vBtn, ]} */ ;
// @ts-ignore
const __VLS_13 = __VLS_asFunctionalComponent(__VLS_12, new __VLS_12({
    color: "primary",
    prependIcon: "mdi-plus",
    to: ({ name: 'document', params: { doctype: __VLS_ctx.doctype, id: 'new' } }),
}));
const __VLS_14 = __VLS_13({
    color: "primary",
    prependIcon: "mdi-plus",
    to: ({ name: 'document', params: { doctype: __VLS_ctx.doctype, id: 'new' } }),
}, ...__VLS_functionalComponentArgsRest(__VLS_13));
__VLS_15.slots.default;
(__VLS_ctx.meta?.label);
var __VLS_15;
if (__VLS_ctx.error) {
    const __VLS_16 = {}.VAlert;
    /** @type {[typeof __VLS_components.VAlert, typeof __VLS_components.vAlert, typeof __VLS_components.VAlert, typeof __VLS_components.vAlert, ]} */ ;
    // @ts-ignore
    const __VLS_17 = __VLS_asFunctionalComponent(__VLS_16, new __VLS_16({
        type: "error",
        variant: "tonal",
        ...{ class: "mt-4" },
    }));
    const __VLS_18 = __VLS_17({
        type: "error",
        variant: "tonal",
        ...{ class: "mt-4" },
    }, ...__VLS_functionalComponentArgsRest(__VLS_17));
    __VLS_19.slots.default;
    (__VLS_ctx.error);
    var __VLS_19;
}
const __VLS_20 = {}.VCard;
/** @type {[typeof __VLS_components.VCard, typeof __VLS_components.vCard, typeof __VLS_components.VCard, typeof __VLS_components.vCard, ]} */ ;
// @ts-ignore
const __VLS_21 = __VLS_asFunctionalComponent(__VLS_20, new __VLS_20({
    ...{ class: "surface-card mt-5" },
}));
const __VLS_22 = __VLS_21({
    ...{ class: "surface-card mt-5" },
}, ...__VLS_functionalComponentArgsRest(__VLS_21));
__VLS_23.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "list-toolbar" },
});
const __VLS_24 = {}.VTextField;
/** @type {[typeof __VLS_components.VTextField, typeof __VLS_components.vTextField, ]} */ ;
// @ts-ignore
const __VLS_25 = __VLS_asFunctionalComponent(__VLS_24, new __VLS_24({
    modelValue: (__VLS_ctx.query),
    hideDetails: true,
    prependInnerIcon: "mdi-magnify",
    placeholder: (`Search ${__VLS_ctx.meta?.label || ''}…`),
}));
const __VLS_26 = __VLS_25({
    modelValue: (__VLS_ctx.query),
    hideDetails: true,
    prependInnerIcon: "mdi-magnify",
    placeholder: (`Search ${__VLS_ctx.meta?.label || ''}…`),
}, ...__VLS_functionalComponentArgsRest(__VLS_25));
const __VLS_28 = {}.VSelect;
/** @type {[typeof __VLS_components.VSelect, typeof __VLS_components.vSelect, ]} */ ;
// @ts-ignore
const __VLS_29 = __VLS_asFunctionalComponent(__VLS_28, new __VLS_28({
    modelValue: (__VLS_ctx.status),
    hideDetails: true,
    clearable: true,
    label: "Document status",
    items: ([{ title: 'Draft', value: '0' }, { title: 'Submitted', value: '1' }, { title: 'Cancelled', value: '2' }]),
}));
const __VLS_30 = __VLS_29({
    modelValue: (__VLS_ctx.status),
    hideDetails: true,
    clearable: true,
    label: "Document status",
    items: ([{ title: 'Draft', value: '0' }, { title: 'Submitted', value: '1' }, { title: 'Cancelled', value: '2' }]),
}, ...__VLS_functionalComponentArgsRest(__VLS_29));
if (__VLS_ctx.loading) {
    const __VLS_32 = {}.VSkeletonLoader;
    /** @type {[typeof __VLS_components.VSkeletonLoader, typeof __VLS_components.vSkeletonLoader, ]} */ ;
    // @ts-ignore
    const __VLS_33 = __VLS_asFunctionalComponent(__VLS_32, new __VLS_32({
        type: "table-tbody",
    }));
    const __VLS_34 = __VLS_33({
        type: "table-tbody",
    }, ...__VLS_functionalComponentArgsRest(__VLS_33));
}
else {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "table-scroll" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.table, __VLS_intrinsicElements.table)({
        ...{ class: "doc-table" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.thead, __VLS_intrinsicElements.thead)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.tr, __VLS_intrinsicElements.tr)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.th, __VLS_intrinsicElements.th)({});
    for (const [key] of __VLS_getVForSourceType((__VLS_ctx.headers))) {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.th, __VLS_intrinsicElements.th)({
            key: (key),
        });
        (__VLS_ctx.meta?.fields.find(f => f.name === key)?.label || key);
    }
    __VLS_asFunctionalElement(__VLS_intrinsicElements.th, __VLS_intrinsicElements.th)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.th, __VLS_intrinsicElements.th)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.tbody, __VLS_intrinsicElements.tbody)({});
    for (const [doc] of __VLS_getVForSourceType((__VLS_ctx.rows))) {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.tr, __VLS_intrinsicElements.tr)({
            ...{ onClick: (...[$event]) => {
                    if (!!(__VLS_ctx.loading))
                        return;
                    __VLS_ctx.open(doc);
                } },
            key: (doc.id),
        });
        __VLS_asFunctionalElement(__VLS_intrinsicElements.td, __VLS_intrinsicElements.td)({
            ...{ class: "doc-link" },
        });
        (doc.name);
        for (const [key] of __VLS_getVForSourceType((__VLS_ctx.headers))) {
            __VLS_asFunctionalElement(__VLS_intrinsicElements.td, __VLS_intrinsicElements.td)({
                key: (key),
            });
            (__VLS_ctx.show(doc.data[key]));
        }
        __VLS_asFunctionalElement(__VLS_intrinsicElements.td, __VLS_intrinsicElements.td)({});
        /** @type {[typeof StatusChip, ]} */ ;
        // @ts-ignore
        const __VLS_36 = __VLS_asFunctionalComponent(StatusChip, new StatusChip({
            status: (doc.workflow_state),
            docstatus: (doc.docstatus),
        }));
        const __VLS_37 = __VLS_36({
            status: (doc.workflow_state),
            docstatus: (doc.docstatus),
        }, ...__VLS_functionalComponentArgsRest(__VLS_36));
        __VLS_asFunctionalElement(__VLS_intrinsicElements.td, __VLS_intrinsicElements.td)({});
        (new Date(doc.updated_at).toLocaleDateString());
    }
    if (!__VLS_ctx.rows.length) {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.tr, __VLS_intrinsicElements.tr)({});
        __VLS_asFunctionalElement(__VLS_intrinsicElements.td, __VLS_intrinsicElements.td)({
            colspan: (__VLS_ctx.headers.length + 3),
        });
        const __VLS_39 = {}.VEmptyState;
        /** @type {[typeof __VLS_components.VEmptyState, typeof __VLS_components.vEmptyState, ]} */ ;
        // @ts-ignore
        const __VLS_40 = __VLS_asFunctionalComponent(__VLS_39, new __VLS_39({
            icon: "mdi-file-document-outline",
            title: "No records found",
            text: "Try a different search or create the first record.",
        }));
        const __VLS_41 = __VLS_40({
            icon: "mdi-file-document-outline",
            title: "No records found",
            text: "Try a different search or create the first record.",
        }, ...__VLS_functionalComponentArgsRest(__VLS_40));
    }
}
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "list-footer" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({});
(__VLS_ctx.rows.length);
(__VLS_ctx.total);
if (__VLS_ctx.total > 25) {
    const __VLS_43 = {}.VPagination;
    /** @type {[typeof __VLS_components.VPagination, typeof __VLS_components.vPagination, ]} */ ;
    // @ts-ignore
    const __VLS_44 = __VLS_asFunctionalComponent(__VLS_43, new __VLS_43({
        modelValue: (__VLS_ctx.page),
        length: (Math.ceil(__VLS_ctx.total / 25)),
        density: "comfortable",
    }));
    const __VLS_45 = __VLS_44({
        modelValue: (__VLS_ctx.page),
        length: (Math.ceil(__VLS_ctx.total / 25)),
        density: "comfortable",
    }, ...__VLS_functionalComponentArgsRest(__VLS_44));
}
var __VLS_23;
/** @type {__VLS_StyleScopedClasses['page-container']} */ ;
/** @type {__VLS_StyleScopedClasses['list-head']} */ ;
/** @type {__VLS_StyleScopedClasses['d-flex']} */ ;
/** @type {__VLS_StyleScopedClasses['align-center']} */ ;
/** @type {__VLS_StyleScopedClasses['ga-3']} */ ;
/** @type {__VLS_StyleScopedClasses['page-title']} */ ;
/** @type {__VLS_StyleScopedClasses['page-subtitle']} */ ;
/** @type {__VLS_StyleScopedClasses['mt-4']} */ ;
/** @type {__VLS_StyleScopedClasses['surface-card']} */ ;
/** @type {__VLS_StyleScopedClasses['mt-5']} */ ;
/** @type {__VLS_StyleScopedClasses['list-toolbar']} */ ;
/** @type {__VLS_StyleScopedClasses['table-scroll']} */ ;
/** @type {__VLS_StyleScopedClasses['doc-table']} */ ;
/** @type {__VLS_StyleScopedClasses['doc-link']} */ ;
/** @type {__VLS_StyleScopedClasses['list-footer']} */ ;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            StatusChip: StatusChip,
            meta: meta,
            rows: rows,
            loading: loading,
            error: error,
            query: query,
            status: status,
            page: page,
            total: total,
            doctype: doctype,
            headers: headers,
            open: open,
            show: show,
        };
    },
});
export default (await import('vue')).defineComponent({
    setup() {
        return {};
    },
});
; /* PartiallyEnd: #4569/main.vue */
