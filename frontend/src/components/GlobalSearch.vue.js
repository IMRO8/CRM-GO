import { ref, watch } from 'vue';
import { useRouter } from 'vue-router';
import { api } from '@/services/api';
const model = defineModel({ required: true }), query = ref(''), results = ref([]), loading = ref(false), router = useRouter();
let timer;
watch(query, (q) => { clearTimeout(timer); if (q.trim().length < 2) {
    results.value = [];
    return;
} ; timer = window.setTimeout(async () => { loading.value = true; try {
    results.value = (await api.get('/search', { params: { q } })).data.data;
}
finally {
    loading.value = false;
} }, 220); });
function open(item) { model.value = false; query.value = ''; router.push({ name: 'document', params: { doctype: item.doctype, id: item.id } }); }
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_defaults = {};
const __VLS_modelEmit = defineEmits();
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
/** @type {__VLS_StyleScopedClasses['search-empty']} */ ;
// CSS variable injection 
// CSS variable injection end 
const __VLS_0 = {}.VDialog;
/** @type {[typeof __VLS_components.VDialog, typeof __VLS_components.vDialog, typeof __VLS_components.VDialog, typeof __VLS_components.vDialog, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    modelValue: (__VLS_ctx.model),
    maxWidth: "680",
}));
const __VLS_2 = __VLS_1({
    modelValue: (__VLS_ctx.model),
    maxWidth: "680",
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
var __VLS_4 = {};
__VLS_3.slots.default;
const __VLS_5 = {}.VCard;
/** @type {[typeof __VLS_components.VCard, typeof __VLS_components.vCard, typeof __VLS_components.VCard, typeof __VLS_components.vCard, ]} */ ;
// @ts-ignore
const __VLS_6 = __VLS_asFunctionalComponent(__VLS_5, new __VLS_5({
    ...{ class: "search-card" },
}));
const __VLS_7 = __VLS_6({
    ...{ class: "search-card" },
}, ...__VLS_functionalComponentArgsRest(__VLS_6));
__VLS_8.slots.default;
const __VLS_9 = {}.VTextField;
/** @type {[typeof __VLS_components.VTextField, typeof __VLS_components.vTextField, ]} */ ;
// @ts-ignore
const __VLS_10 = __VLS_asFunctionalComponent(__VLS_9, new __VLS_9({
    modelValue: (__VLS_ctx.query),
    autofocus: true,
    hideDetails: true,
    placeholder: "Search customers, invoices, items, projects…",
    prependInnerIcon: "mdi-magnify",
    variant: "solo",
    flat: true,
    loading: (__VLS_ctx.loading),
}));
const __VLS_11 = __VLS_10({
    modelValue: (__VLS_ctx.query),
    autofocus: true,
    hideDetails: true,
    placeholder: "Search customers, invoices, items, projects…",
    prependInnerIcon: "mdi-magnify",
    variant: "solo",
    flat: true,
    loading: (__VLS_ctx.loading),
}, ...__VLS_functionalComponentArgsRest(__VLS_10));
const __VLS_13 = {}.VDivider;
/** @type {[typeof __VLS_components.VDivider, typeof __VLS_components.vDivider, ]} */ ;
// @ts-ignore
const __VLS_14 = __VLS_asFunctionalComponent(__VLS_13, new __VLS_13({}));
const __VLS_15 = __VLS_14({}, ...__VLS_functionalComponentArgsRest(__VLS_14));
if (__VLS_ctx.query.length < 2) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "search-empty" },
    });
    const __VLS_17 = {}.VIcon;
    /** @type {[typeof __VLS_components.VIcon, typeof __VLS_components.vIcon, typeof __VLS_components.VIcon, typeof __VLS_components.vIcon, ]} */ ;
    // @ts-ignore
    const __VLS_18 = __VLS_asFunctionalComponent(__VLS_17, new __VLS_17({}));
    const __VLS_19 = __VLS_18({}, ...__VLS_functionalComponentArgsRest(__VLS_18));
    __VLS_20.slots.default;
    var __VLS_20;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({});
}
else if (__VLS_ctx.results.length) {
    const __VLS_21 = {}.VList;
    /** @type {[typeof __VLS_components.VList, typeof __VLS_components.vList, typeof __VLS_components.VList, typeof __VLS_components.vList, ]} */ ;
    // @ts-ignore
    const __VLS_22 = __VLS_asFunctionalComponent(__VLS_21, new __VLS_21({
        lines: "two",
        ...{ class: "py-2" },
    }));
    const __VLS_23 = __VLS_22({
        lines: "two",
        ...{ class: "py-2" },
    }, ...__VLS_functionalComponentArgsRest(__VLS_22));
    __VLS_24.slots.default;
    for (const [item] of __VLS_getVForSourceType((__VLS_ctx.results))) {
        const __VLS_25 = {}.VListItem;
        /** @type {[typeof __VLS_components.VListItem, typeof __VLS_components.vListItem, typeof __VLS_components.VListItem, typeof __VLS_components.vListItem, ]} */ ;
        // @ts-ignore
        const __VLS_26 = __VLS_asFunctionalComponent(__VLS_25, new __VLS_25({
            ...{ 'onClick': {} },
            key: (item.id),
        }));
        const __VLS_27 = __VLS_26({
            ...{ 'onClick': {} },
            key: (item.id),
        }, ...__VLS_functionalComponentArgsRest(__VLS_26));
        let __VLS_29;
        let __VLS_30;
        let __VLS_31;
        const __VLS_32 = {
            onClick: (...[$event]) => {
                if (!!(__VLS_ctx.query.length < 2))
                    return;
                if (!(__VLS_ctx.results.length))
                    return;
                __VLS_ctx.open(item);
            }
        };
        __VLS_28.slots.default;
        {
            const { prepend: __VLS_thisSlot } = __VLS_28.slots;
            const __VLS_33 = {}.VAvatar;
            /** @type {[typeof __VLS_components.VAvatar, typeof __VLS_components.vAvatar, typeof __VLS_components.VAvatar, typeof __VLS_components.vAvatar, ]} */ ;
            // @ts-ignore
            const __VLS_34 = __VLS_asFunctionalComponent(__VLS_33, new __VLS_33({
                color: "#e8f3f0",
                rounded: "lg",
            }));
            const __VLS_35 = __VLS_34({
                color: "#e8f3f0",
                rounded: "lg",
            }, ...__VLS_functionalComponentArgsRest(__VLS_34));
            __VLS_36.slots.default;
            const __VLS_37 = {}.VIcon;
            /** @type {[typeof __VLS_components.VIcon, typeof __VLS_components.vIcon, typeof __VLS_components.VIcon, typeof __VLS_components.vIcon, ]} */ ;
            // @ts-ignore
            const __VLS_38 = __VLS_asFunctionalComponent(__VLS_37, new __VLS_37({
                color: "primary",
            }));
            const __VLS_39 = __VLS_38({
                color: "primary",
            }, ...__VLS_functionalComponentArgsRest(__VLS_38));
            __VLS_40.slots.default;
            var __VLS_40;
            var __VLS_36;
        }
        const __VLS_41 = {}.VListItemTitle;
        /** @type {[typeof __VLS_components.VListItemTitle, typeof __VLS_components.vListItemTitle, typeof __VLS_components.VListItemTitle, typeof __VLS_components.vListItemTitle, ]} */ ;
        // @ts-ignore
        const __VLS_42 = __VLS_asFunctionalComponent(__VLS_41, new __VLS_41({
            ...{ class: "font-weight-bold" },
        }));
        const __VLS_43 = __VLS_42({
            ...{ class: "font-weight-bold" },
        }, ...__VLS_functionalComponentArgsRest(__VLS_42));
        __VLS_44.slots.default;
        (item.name);
        var __VLS_44;
        const __VLS_45 = {}.VListItemSubtitle;
        /** @type {[typeof __VLS_components.VListItemSubtitle, typeof __VLS_components.vListItemSubtitle, typeof __VLS_components.VListItemSubtitle, typeof __VLS_components.vListItemSubtitle, ]} */ ;
        // @ts-ignore
        const __VLS_46 = __VLS_asFunctionalComponent(__VLS_45, new __VLS_45({}));
        const __VLS_47 = __VLS_46({}, ...__VLS_functionalComponentArgsRest(__VLS_46));
        __VLS_48.slots.default;
        (item.doctype);
        (item.data[Object.keys(item.data)[0]]);
        var __VLS_48;
        {
            const { append: __VLS_thisSlot } = __VLS_28.slots;
            const __VLS_49 = {}.VChip;
            /** @type {[typeof __VLS_components.VChip, typeof __VLS_components.vChip, typeof __VLS_components.VChip, typeof __VLS_components.vChip, ]} */ ;
            // @ts-ignore
            const __VLS_50 = __VLS_asFunctionalComponent(__VLS_49, new __VLS_49({
                size: "x-small",
                variant: "tonal",
            }));
            const __VLS_51 = __VLS_50({
                size: "x-small",
                variant: "tonal",
            }, ...__VLS_functionalComponentArgsRest(__VLS_50));
            __VLS_52.slots.default;
            (item.workflow_state);
            var __VLS_52;
        }
        var __VLS_28;
    }
    var __VLS_24;
}
else {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "search-empty" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({});
}
var __VLS_8;
var __VLS_3;
/** @type {__VLS_StyleScopedClasses['search-card']} */ ;
/** @type {__VLS_StyleScopedClasses['search-empty']} */ ;
/** @type {__VLS_StyleScopedClasses['py-2']} */ ;
/** @type {__VLS_StyleScopedClasses['font-weight-bold']} */ ;
/** @type {__VLS_StyleScopedClasses['search-empty']} */ ;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            model: model,
            query: query,
            results: results,
            loading: loading,
            open: open,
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
