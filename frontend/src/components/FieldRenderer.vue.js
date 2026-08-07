import { onMounted, ref } from 'vue';
import { api } from '@/services/api';
import { usePlatformStore } from '@/stores/platform';
import TableField from './TableField.vue';
const props = defineProps(), emit = defineEmits(), linkItems = ref([]), loading = ref(false), platform = usePlatformStore();
onMounted(async () => { if (props.field.type === 'Link' && typeof props.field.options === 'string') {
    loading.value = true;
    try {
        const linked = await platform.getDoctype(props.field.options);
        const rows = (await api.get(`/documents/${encodeURIComponent(props.field.options)}`, { params: { limit: 100 } })).data.data;
        const key = linked.title_field || linked.list_fields[0];
        linkItems.value = rows.map((d) => ({ title: String(d.data[key] || d.name), value: d.name }));
    }
    catch { }
    finally {
        loading.value = false;
    }
} });
const set = (v) => emit('update:modelValue', v);
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
// CSS variable injection 
// CSS variable injection end 
if (!__VLS_ctx.field.hidden) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: ({ 'field-wide': __VLS_ctx.field.type === 'Text' || __VLS_ctx.field.type === 'Table' }) },
    });
    if (__VLS_ctx.field.type === 'Table') {
        /** @type {[typeof TableField, ]} */ ;
        // @ts-ignore
        const __VLS_0 = __VLS_asFunctionalComponent(TableField, new TableField({
            ...{ 'onUpdate:modelValue': {} },
            modelValue: (__VLS_ctx.modelValue || []),
            options: (__VLS_ctx.field.options),
            disabled: (__VLS_ctx.disabled || __VLS_ctx.field.read_only),
        }));
        const __VLS_1 = __VLS_0({
            ...{ 'onUpdate:modelValue': {} },
            modelValue: (__VLS_ctx.modelValue || []),
            options: (__VLS_ctx.field.options),
            disabled: (__VLS_ctx.disabled || __VLS_ctx.field.read_only),
        }, ...__VLS_functionalComponentArgsRest(__VLS_0));
        let __VLS_3;
        let __VLS_4;
        let __VLS_5;
        const __VLS_6 = {
            'onUpdate:modelValue': (__VLS_ctx.set)
        };
        var __VLS_2;
    }
    else if (__VLS_ctx.field.type === 'Text') {
        const __VLS_7 = {}.VTextarea;
        /** @type {[typeof __VLS_components.VTextarea, typeof __VLS_components.vTextarea, ]} */ ;
        // @ts-ignore
        const __VLS_8 = __VLS_asFunctionalComponent(__VLS_7, new __VLS_7({
            ...{ 'onUpdate:modelValue': {} },
            modelValue: (__VLS_ctx.modelValue),
            label: (__VLS_ctx.field.label),
            hint: (__VLS_ctx.field.description),
            persistentHint: true,
            rows: "3",
            required: (__VLS_ctx.field.required),
            disabled: (__VLS_ctx.disabled),
            readonly: (__VLS_ctx.field.read_only),
        }));
        const __VLS_9 = __VLS_8({
            ...{ 'onUpdate:modelValue': {} },
            modelValue: (__VLS_ctx.modelValue),
            label: (__VLS_ctx.field.label),
            hint: (__VLS_ctx.field.description),
            persistentHint: true,
            rows: "3",
            required: (__VLS_ctx.field.required),
            disabled: (__VLS_ctx.disabled),
            readonly: (__VLS_ctx.field.read_only),
        }, ...__VLS_functionalComponentArgsRest(__VLS_8));
        let __VLS_11;
        let __VLS_12;
        let __VLS_13;
        const __VLS_14 = {
            'onUpdate:modelValue': (__VLS_ctx.set)
        };
        var __VLS_10;
    }
    else if (__VLS_ctx.field.type === 'Select') {
        const __VLS_15 = {}.VSelect;
        /** @type {[typeof __VLS_components.VSelect, typeof __VLS_components.vSelect, ]} */ ;
        // @ts-ignore
        const __VLS_16 = __VLS_asFunctionalComponent(__VLS_15, new __VLS_15({
            ...{ 'onUpdate:modelValue': {} },
            modelValue: (__VLS_ctx.modelValue),
            items: (Array.isArray(__VLS_ctx.field.options) ? __VLS_ctx.field.options : String(__VLS_ctx.field.options || '').split('\n').filter(Boolean)),
            label: (__VLS_ctx.field.label),
            required: (__VLS_ctx.field.required),
            disabled: (__VLS_ctx.disabled),
            readonly: (__VLS_ctx.field.read_only),
            clearable: true,
        }));
        const __VLS_17 = __VLS_16({
            ...{ 'onUpdate:modelValue': {} },
            modelValue: (__VLS_ctx.modelValue),
            items: (Array.isArray(__VLS_ctx.field.options) ? __VLS_ctx.field.options : String(__VLS_ctx.field.options || '').split('\n').filter(Boolean)),
            label: (__VLS_ctx.field.label),
            required: (__VLS_ctx.field.required),
            disabled: (__VLS_ctx.disabled),
            readonly: (__VLS_ctx.field.read_only),
            clearable: true,
        }, ...__VLS_functionalComponentArgsRest(__VLS_16));
        let __VLS_19;
        let __VLS_20;
        let __VLS_21;
        const __VLS_22 = {
            'onUpdate:modelValue': (__VLS_ctx.set)
        };
        var __VLS_18;
    }
    else if (__VLS_ctx.field.type === 'Link') {
        const __VLS_23 = {}.VAutocomplete;
        /** @type {[typeof __VLS_components.VAutocomplete, typeof __VLS_components.vAutocomplete, ]} */ ;
        // @ts-ignore
        const __VLS_24 = __VLS_asFunctionalComponent(__VLS_23, new __VLS_23({
            ...{ 'onUpdate:modelValue': {} },
            modelValue: (__VLS_ctx.modelValue),
            items: (__VLS_ctx.linkItems),
            loading: (__VLS_ctx.loading),
            label: (__VLS_ctx.field.label),
            required: (__VLS_ctx.field.required),
            disabled: (__VLS_ctx.disabled),
            readonly: (__VLS_ctx.field.read_only),
            clearable: true,
        }));
        const __VLS_25 = __VLS_24({
            ...{ 'onUpdate:modelValue': {} },
            modelValue: (__VLS_ctx.modelValue),
            items: (__VLS_ctx.linkItems),
            loading: (__VLS_ctx.loading),
            label: (__VLS_ctx.field.label),
            required: (__VLS_ctx.field.required),
            disabled: (__VLS_ctx.disabled),
            readonly: (__VLS_ctx.field.read_only),
            clearable: true,
        }, ...__VLS_functionalComponentArgsRest(__VLS_24));
        let __VLS_27;
        let __VLS_28;
        let __VLS_29;
        const __VLS_30 = {
            'onUpdate:modelValue': (__VLS_ctx.set)
        };
        var __VLS_26;
    }
    else if (__VLS_ctx.field.type === 'Check') {
        const __VLS_31 = {}.VSwitch;
        /** @type {[typeof __VLS_components.VSwitch, typeof __VLS_components.vSwitch, ]} */ ;
        // @ts-ignore
        const __VLS_32 = __VLS_asFunctionalComponent(__VLS_31, new __VLS_31({
            ...{ 'onUpdate:modelValue': {} },
            modelValue: (Boolean(__VLS_ctx.modelValue)),
            label: (__VLS_ctx.field.label),
            color: "primary",
            inset: true,
            hideDetails: true,
            disabled: (__VLS_ctx.disabled || __VLS_ctx.field.read_only),
        }));
        const __VLS_33 = __VLS_32({
            ...{ 'onUpdate:modelValue': {} },
            modelValue: (Boolean(__VLS_ctx.modelValue)),
            label: (__VLS_ctx.field.label),
            color: "primary",
            inset: true,
            hideDetails: true,
            disabled: (__VLS_ctx.disabled || __VLS_ctx.field.read_only),
        }, ...__VLS_functionalComponentArgsRest(__VLS_32));
        let __VLS_35;
        let __VLS_36;
        let __VLS_37;
        const __VLS_38 = {
            'onUpdate:modelValue': (__VLS_ctx.set)
        };
        var __VLS_34;
    }
    else {
        const __VLS_39 = {}.VTextField;
        /** @type {[typeof __VLS_components.VTextField, typeof __VLS_components.vTextField, ]} */ ;
        // @ts-ignore
        const __VLS_40 = __VLS_asFunctionalComponent(__VLS_39, new __VLS_39({
            ...{ 'onUpdate:modelValue': {} },
            modelValue: (__VLS_ctx.modelValue),
            type: (__VLS_ctx.field.type === 'Date' ? 'date' : __VLS_ctx.field.type === 'Datetime' ? 'datetime-local' : ['Currency', 'Float', 'Int'].includes(__VLS_ctx.field.type) ? 'number' : 'text'),
            prefix: (__VLS_ctx.field.type === 'Currency' ? '₹' : undefined),
            step: (__VLS_ctx.field.type === 'Currency' ? '0.01' : __VLS_ctx.field.type === 'Float' ? 'any' : undefined),
            label: (__VLS_ctx.field.label),
            hint: (__VLS_ctx.field.description),
            persistentHint: true,
            required: (__VLS_ctx.field.required),
            disabled: (__VLS_ctx.disabled),
            readonly: (__VLS_ctx.field.read_only),
        }));
        const __VLS_41 = __VLS_40({
            ...{ 'onUpdate:modelValue': {} },
            modelValue: (__VLS_ctx.modelValue),
            type: (__VLS_ctx.field.type === 'Date' ? 'date' : __VLS_ctx.field.type === 'Datetime' ? 'datetime-local' : ['Currency', 'Float', 'Int'].includes(__VLS_ctx.field.type) ? 'number' : 'text'),
            prefix: (__VLS_ctx.field.type === 'Currency' ? '₹' : undefined),
            step: (__VLS_ctx.field.type === 'Currency' ? '0.01' : __VLS_ctx.field.type === 'Float' ? 'any' : undefined),
            label: (__VLS_ctx.field.label),
            hint: (__VLS_ctx.field.description),
            persistentHint: true,
            required: (__VLS_ctx.field.required),
            disabled: (__VLS_ctx.disabled),
            readonly: (__VLS_ctx.field.read_only),
        }, ...__VLS_functionalComponentArgsRest(__VLS_40));
        let __VLS_43;
        let __VLS_44;
        let __VLS_45;
        const __VLS_46 = {
            'onUpdate:modelValue': (__VLS_ctx.set)
        };
        var __VLS_42;
    }
}
/** @type {__VLS_StyleScopedClasses['field-wide']} */ ;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            TableField: TableField,
            linkItems: linkItems,
            loading: loading,
            set: set,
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
