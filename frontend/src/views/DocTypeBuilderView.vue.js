import { computed, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { api, messageFrom } from '@/services/api';
import { usePlatformStore } from '@/stores/platform';
const route = useRoute(), router = useRouter(), platform = usePlatformStore();
const step = ref(1), saving = ref(false), error = ref(''), name = ref(''), label = ref('');
const moduleName = ref(String(route.query.module || 'Setup')), icon = ref('mdi-file-document-outline');
const autoname = ref('DOC-.YYYY.-.#####'), titleField = ref(''), workflowMode = ref('none');
const fields = ref([{ name: 'title', label: 'Title', type: 'Data', required: true }]), listFields = ref(['title']);
const permissionRows = ref([{ role: 'System Manager', actions: ['*'] }, { role: 'Administrator', actions: ['*'] }]);
const roleOptions = ['Administrator', 'System Manager', 'Accounts Manager', 'Sales Manager', 'Purchase Manager', 'Stock Manager', 'HR Manager', 'Manufacturing Manager', 'Projects Manager', 'Support Manager', 'All'];
const actionOptions = ['*', 'read', 'create', 'write', 'delete', 'submit', 'cancel'];
const types = ['Data', 'Text', 'Select', 'Link', 'Date', 'Datetime', 'Currency', 'Float', 'Int', 'Check', 'Table'];
const fieldOptions = computed(() => fields.value.map(f => ({ title: f.label, value: f.name })));
const submittable = computed(() => workflowMode.value !== 'none');
const permissionsDefinition = computed(() => Object.fromEntries(permissionRows.value.filter(x => x.role).map(x => [x.role, x.actions])));
const workflowDefinition = computed(() => workflowMode.value === 'none' ? {} : workflowMode.value === 'submit'
    ? { states: ['Draft', 'Submitted', 'Cancelled'], transitions: [{ action: 'Submit', from: 'Draft', to: 'Submitted' }, { action: 'Cancel', from: 'Submitted', to: 'Cancelled' }] }
    : { states: ['Draft', 'Pending Approval', 'Submitted', 'Rejected', 'Cancelled'], transitions: [{ action: 'Send for Approval', from: 'Draft', to: 'Pending Approval' }, { action: 'Approve', from: 'Pending Approval', to: 'Submitted', roles: ['System Manager'] }, { action: 'Reject', from: 'Pending Approval', to: 'Rejected', roles: ['System Manager'] }, { action: 'Revise', from: 'Rejected', to: 'Draft' }, { action: 'Cancel', from: 'Submitted', to: 'Cancelled', roles: ['System Manager'] }] });
function slugLabel(v) { if (!name.value || name.value === label.value)
    name.value = v; label.value = v; }
function addField() { fields.value.push({ name: `field_${fields.value.length + 1}`, label: 'New field', type: 'Data' }); }
function remove(i) { const key = fields.value[i].name; fields.value.splice(i, 1); listFields.value = listFields.value.filter(x => x !== key); }
function addPermission() { permissionRows.value.push({ role: '', actions: ['read'] }); }
async function create() { saving.value = true; error.value = ''; try {
    await api.post('/doctypes', { name: name.value, label: label.value, module: moduleName.value, icon: icon.value, autoname: autoname.value, title_field: titleField.value || null, fields: fields.value, list_fields: listFields.value, search_fields: listFields.value, permissions: permissionsDefinition.value, workflow: workflowDefinition.value, is_submittable: submittable.value, track_changes: true, system: false });
    await platform.load(true);
    router.push({ name: 'list', params: { doctype: name.value } });
}
catch (e) {
    error.value = messageFrom(e);
}
finally {
    saving.value = false;
} }
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
/** @type {__VLS_StyleScopedClasses['step-content']} */ ;
/** @type {__VLS_StyleScopedClasses['step-content']} */ ;
/** @type {__VLS_StyleScopedClasses['review-card']} */ ;
/** @type {__VLS_StyleScopedClasses['generated-grid']} */ ;
/** @type {__VLS_StyleScopedClasses['builder-layout']} */ ;
/** @type {__VLS_StyleScopedClasses['field-row']} */ ;
/** @type {__VLS_StyleScopedClasses['field-flags']} */ ;
/** @type {__VLS_StyleScopedClasses['two-col']} */ ;
/** @type {__VLS_StyleScopedClasses['generated-grid']} */ ;
/** @type {__VLS_StyleScopedClasses['field-row']} */ ;
/** @type {__VLS_StyleScopedClasses['permission-row']} */ ;
/** @type {__VLS_StyleScopedClasses['field-flags']} */ ;
/** @type {__VLS_StyleScopedClasses['builder-head']} */ ;
// CSS variable injection 
// CSS variable injection end 
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "page-container builder-page" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "builder-head" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({
    ...{ class: "eyebrow" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.h1, __VLS_intrinsicElements.h1)({
    ...{ class: "page-title" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({
    ...{ class: "page-subtitle" },
});
const __VLS_0 = {}.VBtn;
/** @type {[typeof __VLS_components.VBtn, typeof __VLS_components.vBtn, typeof __VLS_components.VBtn, typeof __VLS_components.vBtn, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    variant: "text",
    prependIcon: "mdi-close",
    to: ({ name: 'dashboard' }),
}));
const __VLS_2 = __VLS_1({
    variant: "text",
    prependIcon: "mdi-close",
    to: ({ name: 'dashboard' }),
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
__VLS_3.slots.default;
var __VLS_3;
if (__VLS_ctx.error) {
    const __VLS_4 = {}.VAlert;
    /** @type {[typeof __VLS_components.VAlert, typeof __VLS_components.vAlert, typeof __VLS_components.VAlert, typeof __VLS_components.vAlert, ]} */ ;
    // @ts-ignore
    const __VLS_5 = __VLS_asFunctionalComponent(__VLS_4, new __VLS_4({
        type: "error",
        variant: "tonal",
        ...{ class: "mt-4" },
    }));
    const __VLS_6 = __VLS_5({
        type: "error",
        variant: "tonal",
        ...{ class: "mt-4" },
    }, ...__VLS_functionalComponentArgsRest(__VLS_5));
    __VLS_7.slots.default;
    (__VLS_ctx.error);
    var __VLS_7;
}
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "builder-layout mt-5" },
});
const __VLS_8 = {}.VCard;
/** @type {[typeof __VLS_components.VCard, typeof __VLS_components.vCard, typeof __VLS_components.VCard, typeof __VLS_components.vCard, ]} */ ;
// @ts-ignore
const __VLS_9 = __VLS_asFunctionalComponent(__VLS_8, new __VLS_8({
    ...{ class: "surface-card pa-6" },
}));
const __VLS_10 = __VLS_9({
    ...{ class: "surface-card pa-6" },
}, ...__VLS_functionalComponentArgsRest(__VLS_9));
__VLS_11.slots.default;
const __VLS_12 = {}.VStepper;
/** @type {[typeof __VLS_components.VStepper, typeof __VLS_components.vStepper, typeof __VLS_components.VStepper, typeof __VLS_components.vStepper, ]} */ ;
// @ts-ignore
const __VLS_13 = __VLS_asFunctionalComponent(__VLS_12, new __VLS_12({
    modelValue: (__VLS_ctx.step),
    flat: true,
    items: (['Identity', 'Fields', 'Behaviour', 'Review']),
}));
const __VLS_14 = __VLS_13({
    modelValue: (__VLS_ctx.step),
    flat: true,
    items: (['Identity', 'Fields', 'Behaviour', 'Review']),
}, ...__VLS_functionalComponentArgsRest(__VLS_13));
__VLS_15.slots.default;
{
    const { 'item.1': __VLS_thisSlot } = __VLS_15.slots;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "step-content" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "two-col mt-5" },
    });
    const __VLS_16 = {}.VTextField;
    /** @type {[typeof __VLS_components.VTextField, typeof __VLS_components.vTextField, ]} */ ;
    // @ts-ignore
    const __VLS_17 = __VLS_asFunctionalComponent(__VLS_16, new __VLS_16({
        ...{ 'onUpdate:modelValue': {} },
        modelValue: (__VLS_ctx.label),
        label: "Label",
        placeholder: "Service Contract",
    }));
    const __VLS_18 = __VLS_17({
        ...{ 'onUpdate:modelValue': {} },
        modelValue: (__VLS_ctx.label),
        label: "Label",
        placeholder: "Service Contract",
    }, ...__VLS_functionalComponentArgsRest(__VLS_17));
    let __VLS_20;
    let __VLS_21;
    let __VLS_22;
    const __VLS_23 = {
        'onUpdate:modelValue': (__VLS_ctx.slugLabel)
    };
    var __VLS_19;
    const __VLS_24 = {}.VTextField;
    /** @type {[typeof __VLS_components.VTextField, typeof __VLS_components.vTextField, ]} */ ;
    // @ts-ignore
    const __VLS_25 = __VLS_asFunctionalComponent(__VLS_24, new __VLS_24({
        modelValue: (__VLS_ctx.name),
        label: "Internal name",
        hint: "Used by the API and metadata engine",
        persistentHint: true,
    }));
    const __VLS_26 = __VLS_25({
        modelValue: (__VLS_ctx.name),
        label: "Internal name",
        hint: "Used by the API and metadata engine",
        persistentHint: true,
    }, ...__VLS_functionalComponentArgsRest(__VLS_25));
    const __VLS_28 = {}.VSelect;
    /** @type {[typeof __VLS_components.VSelect, typeof __VLS_components.vSelect, ]} */ ;
    // @ts-ignore
    const __VLS_29 = __VLS_asFunctionalComponent(__VLS_28, new __VLS_28({
        modelValue: (__VLS_ctx.moduleName),
        label: "Application",
        items: (__VLS_ctx.platform.modules),
        itemTitle: "label",
        itemValue: "name",
    }));
    const __VLS_30 = __VLS_29({
        modelValue: (__VLS_ctx.moduleName),
        label: "Application",
        items: (__VLS_ctx.platform.modules),
        itemTitle: "label",
        itemValue: "name",
    }, ...__VLS_functionalComponentArgsRest(__VLS_29));
    const __VLS_32 = {}.VTextField;
    /** @type {[typeof __VLS_components.VTextField, typeof __VLS_components.vTextField, ]} */ ;
    // @ts-ignore
    const __VLS_33 = __VLS_asFunctionalComponent(__VLS_32, new __VLS_32({
        modelValue: (__VLS_ctx.icon),
        label: "Material Design icon",
    }));
    const __VLS_34 = __VLS_33({
        modelValue: (__VLS_ctx.icon),
        label: "Material Design icon",
    }, ...__VLS_functionalComponentArgsRest(__VLS_33));
    const __VLS_36 = {}.VTextField;
    /** @type {[typeof __VLS_components.VTextField, typeof __VLS_components.vTextField, ]} */ ;
    // @ts-ignore
    const __VLS_37 = __VLS_asFunctionalComponent(__VLS_36, new __VLS_36({
        modelValue: (__VLS_ctx.autoname),
        label: "Naming pattern",
        hint: "Example: CONTRACT-.YYYY.-.#####",
        persistentHint: true,
    }));
    const __VLS_38 = __VLS_37({
        modelValue: (__VLS_ctx.autoname),
        label: "Naming pattern",
        hint: "Example: CONTRACT-.YYYY.-.#####",
        persistentHint: true,
    }, ...__VLS_functionalComponentArgsRest(__VLS_37));
    const __VLS_40 = {}.VSelect;
    /** @type {[typeof __VLS_components.VSelect, typeof __VLS_components.vSelect, ]} */ ;
    // @ts-ignore
    const __VLS_41 = __VLS_asFunctionalComponent(__VLS_40, new __VLS_40({
        modelValue: (__VLS_ctx.titleField),
        label: "Title field",
        items: (__VLS_ctx.fieldOptions),
        clearable: true,
    }));
    const __VLS_42 = __VLS_41({
        modelValue: (__VLS_ctx.titleField),
        label: "Title field",
        items: (__VLS_ctx.fieldOptions),
        clearable: true,
    }, ...__VLS_functionalComponentArgsRest(__VLS_41));
}
{
    const { 'item.2': __VLS_thisSlot } = __VLS_15.slots;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "step-content" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "d-flex justify-space-between align-center" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({});
    const __VLS_44 = {}.VBtn;
    /** @type {[typeof __VLS_components.VBtn, typeof __VLS_components.vBtn, typeof __VLS_components.VBtn, typeof __VLS_components.vBtn, ]} */ ;
    // @ts-ignore
    const __VLS_45 = __VLS_asFunctionalComponent(__VLS_44, new __VLS_44({
        ...{ 'onClick': {} },
        color: "primary",
        variant: "tonal",
        prependIcon: "mdi-plus",
    }));
    const __VLS_46 = __VLS_45({
        ...{ 'onClick': {} },
        color: "primary",
        variant: "tonal",
        prependIcon: "mdi-plus",
    }, ...__VLS_functionalComponentArgsRest(__VLS_45));
    let __VLS_48;
    let __VLS_49;
    let __VLS_50;
    const __VLS_51 = {
        onClick: (__VLS_ctx.addField)
    };
    __VLS_47.slots.default;
    var __VLS_47;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "field-builder mt-5" },
    });
    for (const [field, i] of __VLS_getVForSourceType((__VLS_ctx.fields))) {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
            key: (i),
            ...{ class: "field-row" },
        });
        const __VLS_52 = {}.VTextField;
        /** @type {[typeof __VLS_components.VTextField, typeof __VLS_components.vTextField, ]} */ ;
        // @ts-ignore
        const __VLS_53 = __VLS_asFunctionalComponent(__VLS_52, new __VLS_52({
            ...{ 'onUpdate:modelValue': {} },
            modelValue: (field.label),
            label: "Label",
            hideDetails: true,
        }));
        const __VLS_54 = __VLS_53({
            ...{ 'onUpdate:modelValue': {} },
            modelValue: (field.label),
            label: "Label",
            hideDetails: true,
        }, ...__VLS_functionalComponentArgsRest(__VLS_53));
        let __VLS_56;
        let __VLS_57;
        let __VLS_58;
        const __VLS_59 = {
            'onUpdate:modelValue': (...[$event]) => {
                field.name = String($event).toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
            }
        };
        var __VLS_55;
        const __VLS_60 = {}.VTextField;
        /** @type {[typeof __VLS_components.VTextField, typeof __VLS_components.vTextField, ]} */ ;
        // @ts-ignore
        const __VLS_61 = __VLS_asFunctionalComponent(__VLS_60, new __VLS_60({
            modelValue: (field.name),
            label: "Field name",
            hideDetails: true,
        }));
        const __VLS_62 = __VLS_61({
            modelValue: (field.name),
            label: "Field name",
            hideDetails: true,
        }, ...__VLS_functionalComponentArgsRest(__VLS_61));
        const __VLS_64 = {}.VSelect;
        /** @type {[typeof __VLS_components.VSelect, typeof __VLS_components.vSelect, ]} */ ;
        // @ts-ignore
        const __VLS_65 = __VLS_asFunctionalComponent(__VLS_64, new __VLS_64({
            modelValue: (field.type),
            items: (__VLS_ctx.types),
            label: "Type",
            hideDetails: true,
        }));
        const __VLS_66 = __VLS_65({
            modelValue: (field.type),
            items: (__VLS_ctx.types),
            label: "Type",
            hideDetails: true,
        }, ...__VLS_functionalComponentArgsRest(__VLS_65));
        if (['Select', 'Link', 'Table'].includes(field.type)) {
            const __VLS_68 = {}.VTextField;
            /** @type {[typeof __VLS_components.VTextField, typeof __VLS_components.vTextField, ]} */ ;
            // @ts-ignore
            const __VLS_69 = __VLS_asFunctionalComponent(__VLS_68, new __VLS_68({
                modelValue: field.options,
                label: "Options / linked type",
                hideDetails: true,
            }));
            const __VLS_70 = __VLS_69({
                modelValue: field.options,
                label: "Options / linked type",
                hideDetails: true,
            }, ...__VLS_functionalComponentArgsRest(__VLS_69));
        }
        __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
            ...{ class: "field-flags" },
        });
        const __VLS_72 = {}.VCheckbox;
        /** @type {[typeof __VLS_components.VCheckbox, typeof __VLS_components.vCheckbox, ]} */ ;
        // @ts-ignore
        const __VLS_73 = __VLS_asFunctionalComponent(__VLS_72, new __VLS_72({
            modelValue: (field.required),
            label: "Required",
            hideDetails: true,
            density: "compact",
        }));
        const __VLS_74 = __VLS_73({
            modelValue: (field.required),
            label: "Required",
            hideDetails: true,
            density: "compact",
        }, ...__VLS_functionalComponentArgsRest(__VLS_73));
        const __VLS_76 = {}.VCheckbox;
        /** @type {[typeof __VLS_components.VCheckbox, typeof __VLS_components.vCheckbox, ]} */ ;
        // @ts-ignore
        const __VLS_77 = __VLS_asFunctionalComponent(__VLS_76, new __VLS_76({
            modelValue: (field.read_only),
            label: "Read only",
            hideDetails: true,
            density: "compact",
        }));
        const __VLS_78 = __VLS_77({
            modelValue: (field.read_only),
            label: "Read only",
            hideDetails: true,
            density: "compact",
        }, ...__VLS_functionalComponentArgsRest(__VLS_77));
        const __VLS_80 = {}.VBtn;
        /** @type {[typeof __VLS_components.VBtn, typeof __VLS_components.vBtn, ]} */ ;
        // @ts-ignore
        const __VLS_81 = __VLS_asFunctionalComponent(__VLS_80, new __VLS_80({
            ...{ 'onClick': {} },
            icon: "mdi-delete-outline",
            color: "error",
            variant: "text",
        }));
        const __VLS_82 = __VLS_81({
            ...{ 'onClick': {} },
            icon: "mdi-delete-outline",
            color: "error",
            variant: "text",
        }, ...__VLS_functionalComponentArgsRest(__VLS_81));
        let __VLS_84;
        let __VLS_85;
        let __VLS_86;
        const __VLS_87 = {
            onClick: (...[$event]) => {
                __VLS_ctx.remove(i);
            }
        };
        var __VLS_83;
    }
}
{
    const { 'item.3': __VLS_thisSlot } = __VLS_15.slots;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "step-content" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({});
    const __VLS_88 = {}.VSelect;
    /** @type {[typeof __VLS_components.VSelect, typeof __VLS_components.vSelect, ]} */ ;
    // @ts-ignore
    const __VLS_89 = __VLS_asFunctionalComponent(__VLS_88, new __VLS_88({
        modelValue: (__VLS_ctx.workflowMode),
        ...{ class: "mt-5" },
        label: "Workflow",
        items: ([{ title: 'Standard record (editable)', value: 'none' }, { title: 'Submit and cancel', value: 'submit' }, { title: 'Approval workflow', value: 'approval' }]),
    }));
    const __VLS_90 = __VLS_89({
        modelValue: (__VLS_ctx.workflowMode),
        ...{ class: "mt-5" },
        label: "Workflow",
        items: ([{ title: 'Standard record (editable)', value: 'none' }, { title: 'Submit and cancel', value: 'submit' }, { title: 'Approval workflow', value: 'approval' }]),
    }, ...__VLS_functionalComponentArgsRest(__VLS_89));
    const __VLS_92 = {}.VSelect;
    /** @type {[typeof __VLS_components.VSelect, typeof __VLS_components.vSelect, ]} */ ;
    // @ts-ignore
    const __VLS_93 = __VLS_asFunctionalComponent(__VLS_92, new __VLS_92({
        modelValue: (__VLS_ctx.listFields),
        label: "Fields shown in list view",
        items: (__VLS_ctx.fieldOptions),
        multiple: true,
        chips: true,
        closableChips: true,
    }));
    const __VLS_94 = __VLS_93({
        modelValue: (__VLS_ctx.listFields),
        label: "Fields shown in list view",
        items: (__VLS_ctx.fieldOptions),
        multiple: true,
        chips: true,
        closableChips: true,
    }, ...__VLS_functionalComponentArgsRest(__VLS_93));
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "d-flex justify-space-between align-center mt-5 mb-2" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.b, __VLS_intrinsicElements.b)({
        ...{ class: "text-body-2" },
    });
    const __VLS_96 = {}.VBtn;
    /** @type {[typeof __VLS_components.VBtn, typeof __VLS_components.vBtn, typeof __VLS_components.VBtn, typeof __VLS_components.vBtn, ]} */ ;
    // @ts-ignore
    const __VLS_97 = __VLS_asFunctionalComponent(__VLS_96, new __VLS_96({
        ...{ 'onClick': {} },
        size: "small",
        variant: "tonal",
        prependIcon: "mdi-plus",
    }));
    const __VLS_98 = __VLS_97({
        ...{ 'onClick': {} },
        size: "small",
        variant: "tonal",
        prependIcon: "mdi-plus",
    }, ...__VLS_functionalComponentArgsRest(__VLS_97));
    let __VLS_100;
    let __VLS_101;
    let __VLS_102;
    const __VLS_103 = {
        onClick: (__VLS_ctx.addPermission)
    };
    __VLS_99.slots.default;
    var __VLS_99;
    for (const [row, i] of __VLS_getVForSourceType((__VLS_ctx.permissionRows))) {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
            key: (i),
            ...{ class: "permission-row" },
        });
        const __VLS_104 = {}.VSelect;
        /** @type {[typeof __VLS_components.VSelect, typeof __VLS_components.vSelect, ]} */ ;
        // @ts-ignore
        const __VLS_105 = __VLS_asFunctionalComponent(__VLS_104, new __VLS_104({
            modelValue: (row.role),
            items: (__VLS_ctx.roleOptions),
            label: "Role",
            hideDetails: true,
        }));
        const __VLS_106 = __VLS_105({
            modelValue: (row.role),
            items: (__VLS_ctx.roleOptions),
            label: "Role",
            hideDetails: true,
        }, ...__VLS_functionalComponentArgsRest(__VLS_105));
        const __VLS_108 = {}.VSelect;
        /** @type {[typeof __VLS_components.VSelect, typeof __VLS_components.vSelect, ]} */ ;
        // @ts-ignore
        const __VLS_109 = __VLS_asFunctionalComponent(__VLS_108, new __VLS_108({
            modelValue: (row.actions),
            items: (__VLS_ctx.actionOptions),
            label: "Allowed actions",
            multiple: true,
            chips: true,
            hideDetails: true,
        }));
        const __VLS_110 = __VLS_109({
            modelValue: (row.actions),
            items: (__VLS_ctx.actionOptions),
            label: "Allowed actions",
            multiple: true,
            chips: true,
            hideDetails: true,
        }, ...__VLS_functionalComponentArgsRest(__VLS_109));
        if (i > 1) {
            const __VLS_112 = {}.VBtn;
            /** @type {[typeof __VLS_components.VBtn, typeof __VLS_components.vBtn, ]} */ ;
            // @ts-ignore
            const __VLS_113 = __VLS_asFunctionalComponent(__VLS_112, new __VLS_112({
                ...{ 'onClick': {} },
                icon: "mdi-delete-outline",
                variant: "text",
                color: "error",
            }));
            const __VLS_114 = __VLS_113({
                ...{ 'onClick': {} },
                icon: "mdi-delete-outline",
                variant: "text",
                color: "error",
            }, ...__VLS_functionalComponentArgsRest(__VLS_113));
            let __VLS_116;
            let __VLS_117;
            let __VLS_118;
            const __VLS_119 = {
                onClick: (...[$event]) => {
                    if (!(i > 1))
                        return;
                    __VLS_ctx.permissionRows.splice(i, 1);
                }
            };
            var __VLS_115;
        }
    }
    const __VLS_120 = {}.VAlert;
    /** @type {[typeof __VLS_components.VAlert, typeof __VLS_components.vAlert, typeof __VLS_components.VAlert, typeof __VLS_components.vAlert, ]} */ ;
    // @ts-ignore
    const __VLS_121 = __VLS_asFunctionalComponent(__VLS_120, new __VLS_120({
        type: "info",
        variant: "tonal",
        density: "compact",
        ...{ class: "mt-4" },
    }));
    const __VLS_122 = __VLS_121({
        type: "info",
        variant: "tonal",
        density: "compact",
        ...{ class: "mt-4" },
    }, ...__VLS_functionalComponentArgsRest(__VLS_121));
    __VLS_123.slots.default;
    var __VLS_123;
}
{
    const { 'item.4': __VLS_thisSlot } = __VLS_15.slots;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "step-content" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({});
    const __VLS_124 = {}.VCard;
    /** @type {[typeof __VLS_components.VCard, typeof __VLS_components.vCard, typeof __VLS_components.VCard, typeof __VLS_components.vCard, ]} */ ;
    // @ts-ignore
    const __VLS_125 = __VLS_asFunctionalComponent(__VLS_124, new __VLS_124({
        variant: "tonal",
        color: "primary",
        ...{ class: "pa-5 mt-5 review-card" },
    }));
    const __VLS_126 = __VLS_125({
        variant: "tonal",
        color: "primary",
        ...{ class: "pa-5 mt-5 review-card" },
    }, ...__VLS_functionalComponentArgsRest(__VLS_125));
    __VLS_127.slots.default;
    const __VLS_128 = {}.VAvatar;
    /** @type {[typeof __VLS_components.VAvatar, typeof __VLS_components.vAvatar, typeof __VLS_components.VAvatar, typeof __VLS_components.vAvatar, ]} */ ;
    // @ts-ignore
    const __VLS_129 = __VLS_asFunctionalComponent(__VLS_128, new __VLS_128({
        color: "primary",
        rounded: "lg",
    }));
    const __VLS_130 = __VLS_129({
        color: "primary",
        rounded: "lg",
    }, ...__VLS_functionalComponentArgsRest(__VLS_129));
    __VLS_131.slots.default;
    const __VLS_132 = {}.VIcon;
    /** @type {[typeof __VLS_components.VIcon, typeof __VLS_components.vIcon, typeof __VLS_components.VIcon, typeof __VLS_components.vIcon, ]} */ ;
    // @ts-ignore
    const __VLS_133 = __VLS_asFunctionalComponent(__VLS_132, new __VLS_132({}));
    const __VLS_134 = __VLS_133({}, ...__VLS_functionalComponentArgsRest(__VLS_133));
    __VLS_135.slots.default;
    (__VLS_ctx.icon);
    var __VLS_135;
    var __VLS_131;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.h3, __VLS_intrinsicElements.h3)({});
    (__VLS_ctx.label || 'Untitled document type');
    __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({});
    (__VLS_ctx.moduleName);
    (__VLS_ctx.fields.length);
    (__VLS_ctx.workflowMode);
    var __VLS_127;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "generated-grid" },
    });
    for (const [x] of __VLS_getVForSourceType(([['mdi-database-outline', 'Isolated storage'], ['mdi-api', 'REST API'], ['mdi-form-select', 'Generated forms'], ['mdi-text-search', 'Global search'], ['mdi-shield-account-outline', 'Permissions'], ['mdi-history', 'Audit history']]))) {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
            key: (x[1]),
        });
        const __VLS_136 = {}.VIcon;
        /** @type {[typeof __VLS_components.VIcon, typeof __VLS_components.vIcon, typeof __VLS_components.VIcon, typeof __VLS_components.vIcon, ]} */ ;
        // @ts-ignore
        const __VLS_137 = __VLS_asFunctionalComponent(__VLS_136, new __VLS_136({
            color: "primary",
        }));
        const __VLS_138 = __VLS_137({
            color: "primary",
        }, ...__VLS_functionalComponentArgsRest(__VLS_137));
        __VLS_139.slots.default;
        (x[0]);
        var __VLS_139;
        __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({});
        (x[1]);
    }
    const __VLS_140 = {}.VBtn;
    /** @type {[typeof __VLS_components.VBtn, typeof __VLS_components.vBtn, typeof __VLS_components.VBtn, typeof __VLS_components.vBtn, ]} */ ;
    // @ts-ignore
    const __VLS_141 = __VLS_asFunctionalComponent(__VLS_140, new __VLS_140({
        ...{ 'onClick': {} },
        block: true,
        color: "primary",
        size: "large",
        loading: (__VLS_ctx.saving),
        disabled: (!__VLS_ctx.name || !__VLS_ctx.label || !__VLS_ctx.fields.length),
    }));
    const __VLS_142 = __VLS_141({
        ...{ 'onClick': {} },
        block: true,
        color: "primary",
        size: "large",
        loading: (__VLS_ctx.saving),
        disabled: (!__VLS_ctx.name || !__VLS_ctx.label || !__VLS_ctx.fields.length),
    }, ...__VLS_functionalComponentArgsRest(__VLS_141));
    let __VLS_144;
    let __VLS_145;
    let __VLS_146;
    const __VLS_147 = {
        onClick: (__VLS_ctx.create)
    };
    __VLS_143.slots.default;
    var __VLS_143;
}
var __VLS_15;
var __VLS_11;
__VLS_asFunctionalElement(__VLS_intrinsicElements.aside, __VLS_intrinsicElements.aside)({});
const __VLS_148 = {}.VCard;
/** @type {[typeof __VLS_components.VCard, typeof __VLS_components.vCard, typeof __VLS_components.VCard, typeof __VLS_components.vCard, ]} */ ;
// @ts-ignore
const __VLS_149 = __VLS_asFunctionalComponent(__VLS_148, new __VLS_148({
    ...{ class: "surface-card pa-5" },
}));
const __VLS_150 = __VLS_149({
    ...{ class: "surface-card pa-5" },
}, ...__VLS_functionalComponentArgsRest(__VLS_149));
__VLS_151.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({
    ...{ class: "section-title" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.pre, __VLS_intrinsicElements.pre)({});
(JSON.stringify({ name: __VLS_ctx.name, label: __VLS_ctx.label, module: __VLS_ctx.moduleName, autoname: __VLS_ctx.autoname, title_field: __VLS_ctx.titleField, fields: __VLS_ctx.fields, list_fields: __VLS_ctx.listFields, permissions: __VLS_ctx.permissionsDefinition, workflow: __VLS_ctx.workflowDefinition, is_submittable: __VLS_ctx.submittable }, null, 2));
var __VLS_151;
/** @type {__VLS_StyleScopedClasses['page-container']} */ ;
/** @type {__VLS_StyleScopedClasses['builder-page']} */ ;
/** @type {__VLS_StyleScopedClasses['builder-head']} */ ;
/** @type {__VLS_StyleScopedClasses['eyebrow']} */ ;
/** @type {__VLS_StyleScopedClasses['page-title']} */ ;
/** @type {__VLS_StyleScopedClasses['page-subtitle']} */ ;
/** @type {__VLS_StyleScopedClasses['mt-4']} */ ;
/** @type {__VLS_StyleScopedClasses['builder-layout']} */ ;
/** @type {__VLS_StyleScopedClasses['mt-5']} */ ;
/** @type {__VLS_StyleScopedClasses['surface-card']} */ ;
/** @type {__VLS_StyleScopedClasses['pa-6']} */ ;
/** @type {__VLS_StyleScopedClasses['step-content']} */ ;
/** @type {__VLS_StyleScopedClasses['two-col']} */ ;
/** @type {__VLS_StyleScopedClasses['mt-5']} */ ;
/** @type {__VLS_StyleScopedClasses['step-content']} */ ;
/** @type {__VLS_StyleScopedClasses['d-flex']} */ ;
/** @type {__VLS_StyleScopedClasses['justify-space-between']} */ ;
/** @type {__VLS_StyleScopedClasses['align-center']} */ ;
/** @type {__VLS_StyleScopedClasses['field-builder']} */ ;
/** @type {__VLS_StyleScopedClasses['mt-5']} */ ;
/** @type {__VLS_StyleScopedClasses['field-row']} */ ;
/** @type {__VLS_StyleScopedClasses['field-flags']} */ ;
/** @type {__VLS_StyleScopedClasses['step-content']} */ ;
/** @type {__VLS_StyleScopedClasses['mt-5']} */ ;
/** @type {__VLS_StyleScopedClasses['d-flex']} */ ;
/** @type {__VLS_StyleScopedClasses['justify-space-between']} */ ;
/** @type {__VLS_StyleScopedClasses['align-center']} */ ;
/** @type {__VLS_StyleScopedClasses['mt-5']} */ ;
/** @type {__VLS_StyleScopedClasses['mb-2']} */ ;
/** @type {__VLS_StyleScopedClasses['text-body-2']} */ ;
/** @type {__VLS_StyleScopedClasses['permission-row']} */ ;
/** @type {__VLS_StyleScopedClasses['mt-4']} */ ;
/** @type {__VLS_StyleScopedClasses['step-content']} */ ;
/** @type {__VLS_StyleScopedClasses['pa-5']} */ ;
/** @type {__VLS_StyleScopedClasses['mt-5']} */ ;
/** @type {__VLS_StyleScopedClasses['review-card']} */ ;
/** @type {__VLS_StyleScopedClasses['generated-grid']} */ ;
/** @type {__VLS_StyleScopedClasses['surface-card']} */ ;
/** @type {__VLS_StyleScopedClasses['pa-5']} */ ;
/** @type {__VLS_StyleScopedClasses['section-title']} */ ;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            platform: platform,
            step: step,
            saving: saving,
            error: error,
            name: name,
            label: label,
            moduleName: moduleName,
            icon: icon,
            autoname: autoname,
            titleField: titleField,
            workflowMode: workflowMode,
            fields: fields,
            listFields: listFields,
            permissionRows: permissionRows,
            roleOptions: roleOptions,
            actionOptions: actionOptions,
            types: types,
            fieldOptions: fieldOptions,
            submittable: submittable,
            permissionsDefinition: permissionsDefinition,
            workflowDefinition: workflowDefinition,
            slugLabel: slugLabel,
            addField: addField,
            remove: remove,
            addPermission: addPermission,
            create: create,
        };
    },
});
export default (await import('vue')).defineComponent({
    setup() {
        return {};
    },
});
; /* PartiallyEnd: #4569/main.vue */
