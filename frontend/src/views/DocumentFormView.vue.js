import { computed, onMounted, reactive, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { api, messageFrom } from '@/services/api';
import { usePlatformStore } from '@/stores/platform';
import { useAuthStore } from '@/stores/auth';
import FieldRenderer from '@/components/FieldRenderer.vue';
import StatusChip from '@/components/StatusChip.vue';
const route = useRoute(), router = useRouter(), platform = usePlatformStore(), auth = useAuthStore();
const meta = ref(), doc = ref(), formData = reactive({}), timeline = ref([]);
const loading = ref(true), saving = ref(false), error = ref(''), success = ref(''), comment = ref('');
const doctype = computed(() => String(route.params.doctype)), id = computed(() => String(route.params.id)), isNew = computed(() => id.value === 'new');
const editable = computed(() => isNew.value || doc.value?.docstatus === 0);
const availableActions = computed(() => {
    const transitions = (meta.value?.workflow?.transitions || []);
    return transitions.filter(t => t.from === doc.value?.workflow_state && (!t.roles?.length || t.roles.some(r => auth.user?.roles.includes(r))));
});
async function load() { loading.value = true; error.value = ''; try {
    meta.value = await platform.getDoctype(doctype.value);
    Object.keys(formData).forEach(k => delete formData[k]);
    if (isNew.value) {
        for (const f of meta.value.fields) {
            if (f.default !== undefined)
                formData[f.name] = f.default;
            else if (f.type === 'Table')
                formData[f.name] = [];
        }
        doc.value = undefined;
        timeline.value = [];
    }
    else {
        doc.value = (await api.get(`/documents/${encodeURIComponent(doctype.value)}/${id.value}`)).data.data;
        Object.assign(formData, doc.value.data);
        timeline.value = (await api.get(`/documents/${encodeURIComponent(doctype.value)}/${id.value}/timeline`)).data.data;
    }
}
catch (e) {
    error.value = messageFrom(e);
}
finally {
    loading.value = false;
} }
onMounted(load);
watch(() => route.fullPath, load);
async function save() { saving.value = true; error.value = ''; try {
    if (isNew.value) {
        const res = await api.post(`/documents/${encodeURIComponent(doctype.value)}`, formData);
        success.value = 'Document created';
        await router.replace({ name: 'document', params: { doctype: doctype.value, id: res.data.data.id } });
    }
    else {
        doc.value = (await api.put(`/documents/${encodeURIComponent(doctype.value)}/${id.value}?version=${doc.value?.version}`, formData)).data.data;
        success.value = 'Changes saved';
        await load();
    }
}
catch (e) {
    error.value = messageFrom(e);
}
finally {
    saving.value = false;
} }
async function workflow(action) { saving.value = true; error.value = ''; try {
    doc.value = (await api.post(`/documents/${encodeURIComponent(doctype.value)}/${id.value}/actions/${encodeURIComponent(action)}`)).data.data;
    success.value = `${action} completed`;
    await load();
}
catch (e) {
    error.value = messageFrom(e);
}
finally {
    saving.value = false;
} }
async function remove() { if (!confirm(`Delete ${doc.value?.name}? This cannot be undone.`))
    return; try {
    await api.delete(`/documents/${encodeURIComponent(doctype.value)}/${id.value}`);
    await router.push({ name: 'list', params: { doctype: doctype.value } });
}
catch (e) {
    error.value = messageFrom(e);
} }
async function addComment() { if (!comment.value.trim())
    return; try {
    await api.post(`/documents/${encodeURIComponent(doctype.value)}/${id.value}/comments`, { content: comment.value });
    comment.value = '';
    await load();
}
catch (e) {
    error.value = messageFrom(e);
} }
function setValue(name, value) { formData[name] = value; }
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
/** @type {__VLS_StyleScopedClasses['form-actions']} */ ;
/** @type {__VLS_StyleScopedClasses['table-label']} */ ;
/** @type {__VLS_StyleScopedClasses['timeline']} */ ;
/** @type {__VLS_StyleScopedClasses['timeline']} */ ;
/** @type {__VLS_StyleScopedClasses['system-info']} */ ;
/** @type {__VLS_StyleScopedClasses['system-info']} */ ;
/** @type {__VLS_StyleScopedClasses['system-info']} */ ;
/** @type {__VLS_StyleScopedClasses['form-layout']} */ ;
/** @type {__VLS_StyleScopedClasses['form-head']} */ ;
/** @type {__VLS_StyleScopedClasses['field-grid']} */ ;
/** @type {__VLS_StyleScopedClasses['form-actions']} */ ;
// CSS variable injection 
// CSS variable injection end 
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "page-container form-page" },
});
if (__VLS_ctx.loading) {
    const __VLS_0 = {}.VSkeletonLoader;
    /** @type {[typeof __VLS_components.VSkeletonLoader, typeof __VLS_components.vSkeletonLoader, ]} */ ;
    // @ts-ignore
    const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
        type: "article,article",
    }));
    const __VLS_2 = __VLS_1({
        type: "article,article",
    }, ...__VLS_functionalComponentArgsRest(__VLS_1));
}
else {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "form-head" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "d-flex align-center ga-3" },
    });
    const __VLS_4 = {}.VBtn;
    /** @type {[typeof __VLS_components.VBtn, typeof __VLS_components.vBtn, ]} */ ;
    // @ts-ignore
    const __VLS_5 = __VLS_asFunctionalComponent(__VLS_4, new __VLS_4({
        icon: "mdi-arrow-left",
        variant: "text",
        to: ({ name: 'list', params: { doctype: __VLS_ctx.doctype } }),
    }));
    const __VLS_6 = __VLS_5({
        icon: "mdi-arrow-left",
        variant: "text",
        to: ({ name: 'list', params: { doctype: __VLS_ctx.doctype } }),
    }, ...__VLS_functionalComponentArgsRest(__VLS_5));
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({
        ...{ class: "eyebrow" },
    });
    (__VLS_ctx.meta?.module);
    (__VLS_ctx.meta?.label);
    __VLS_asFunctionalElement(__VLS_intrinsicElements.h1, __VLS_intrinsicElements.h1)({
        ...{ class: "page-title" },
    });
    (__VLS_ctx.isNew ? `New ${__VLS_ctx.meta?.label}` : __VLS_ctx.doc?.name);
    if (__VLS_ctx.doc) {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({
            ...{ class: "page-subtitle" },
        });
        (new Date(__VLS_ctx.doc.created_at).toLocaleString());
        (__VLS_ctx.doc.version);
    }
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "form-actions" },
    });
    if (__VLS_ctx.doc) {
        /** @type {[typeof StatusChip, ]} */ ;
        // @ts-ignore
        const __VLS_8 = __VLS_asFunctionalComponent(StatusChip, new StatusChip({
            status: (__VLS_ctx.doc.workflow_state),
            docstatus: (__VLS_ctx.doc.docstatus),
        }));
        const __VLS_9 = __VLS_8({
            status: (__VLS_ctx.doc.workflow_state),
            docstatus: (__VLS_ctx.doc.docstatus),
        }, ...__VLS_functionalComponentArgsRest(__VLS_8));
    }
    if (__VLS_ctx.doc?.docstatus === 0) {
        const __VLS_11 = {}.VBtn;
        /** @type {[typeof __VLS_components.VBtn, typeof __VLS_components.vBtn, ]} */ ;
        // @ts-ignore
        const __VLS_12 = __VLS_asFunctionalComponent(__VLS_11, new __VLS_11({
            ...{ 'onClick': {} },
            variant: "text",
            color: "error",
            icon: "mdi-delete-outline",
        }));
        const __VLS_13 = __VLS_12({
            ...{ 'onClick': {} },
            variant: "text",
            color: "error",
            icon: "mdi-delete-outline",
        }, ...__VLS_functionalComponentArgsRest(__VLS_12));
        let __VLS_15;
        let __VLS_16;
        let __VLS_17;
        const __VLS_18 = {
            onClick: (__VLS_ctx.remove)
        };
        var __VLS_14;
    }
    if (__VLS_ctx.editable) {
        const __VLS_19 = {}.VBtn;
        /** @type {[typeof __VLS_components.VBtn, typeof __VLS_components.vBtn, typeof __VLS_components.VBtn, typeof __VLS_components.vBtn, ]} */ ;
        // @ts-ignore
        const __VLS_20 = __VLS_asFunctionalComponent(__VLS_19, new __VLS_19({
            ...{ 'onClick': {} },
            variant: "outlined",
            prependIcon: "mdi-content-save-outline",
            loading: (__VLS_ctx.saving),
        }));
        const __VLS_21 = __VLS_20({
            ...{ 'onClick': {} },
            variant: "outlined",
            prependIcon: "mdi-content-save-outline",
            loading: (__VLS_ctx.saving),
        }, ...__VLS_functionalComponentArgsRest(__VLS_20));
        let __VLS_23;
        let __VLS_24;
        let __VLS_25;
        const __VLS_26 = {
            onClick: (__VLS_ctx.save)
        };
        __VLS_22.slots.default;
        var __VLS_22;
    }
    for (const [action] of __VLS_getVForSourceType((__VLS_ctx.availableActions))) {
        const __VLS_27 = {}.VBtn;
        /** @type {[typeof __VLS_components.VBtn, typeof __VLS_components.vBtn, typeof __VLS_components.VBtn, typeof __VLS_components.vBtn, ]} */ ;
        // @ts-ignore
        const __VLS_28 = __VLS_asFunctionalComponent(__VLS_27, new __VLS_27({
            ...{ 'onClick': {} },
            key: (action.action),
            color: (action.to === 'Cancelled' || action.to === 'Rejected' ? 'error' : 'primary'),
            variant: (action.to === 'Cancelled' || action.to === 'Rejected' ? 'tonal' : 'flat'),
            prependIcon: "mdi-source-branch",
            loading: (__VLS_ctx.saving),
        }));
        const __VLS_29 = __VLS_28({
            ...{ 'onClick': {} },
            key: (action.action),
            color: (action.to === 'Cancelled' || action.to === 'Rejected' ? 'error' : 'primary'),
            variant: (action.to === 'Cancelled' || action.to === 'Rejected' ? 'tonal' : 'flat'),
            prependIcon: "mdi-source-branch",
            loading: (__VLS_ctx.saving),
        }, ...__VLS_functionalComponentArgsRest(__VLS_28));
        let __VLS_31;
        let __VLS_32;
        let __VLS_33;
        const __VLS_34 = {
            onClick: (...[$event]) => {
                if (!!(__VLS_ctx.loading))
                    return;
                __VLS_ctx.workflow(action.action);
            }
        };
        __VLS_30.slots.default;
        (action.action);
        var __VLS_30;
    }
    if (__VLS_ctx.error) {
        const __VLS_35 = {}.VAlert;
        /** @type {[typeof __VLS_components.VAlert, typeof __VLS_components.vAlert, typeof __VLS_components.VAlert, typeof __VLS_components.vAlert, ]} */ ;
        // @ts-ignore
        const __VLS_36 = __VLS_asFunctionalComponent(__VLS_35, new __VLS_35({
            type: "error",
            variant: "tonal",
            ...{ class: "mt-4" },
        }));
        const __VLS_37 = __VLS_36({
            type: "error",
            variant: "tonal",
            ...{ class: "mt-4" },
        }, ...__VLS_functionalComponentArgsRest(__VLS_36));
        __VLS_38.slots.default;
        (__VLS_ctx.error);
        var __VLS_38;
    }
    const __VLS_39 = {}.VSnackbar;
    /** @type {[typeof __VLS_components.VSnackbar, typeof __VLS_components.vSnackbar, typeof __VLS_components.VSnackbar, typeof __VLS_components.vSnackbar, ]} */ ;
    // @ts-ignore
    const __VLS_40 = __VLS_asFunctionalComponent(__VLS_39, new __VLS_39({
        ...{ 'onUpdate:modelValue': {} },
        modelValue: (!!__VLS_ctx.success),
        color: "secondary",
        timeout: "2500",
    }));
    const __VLS_41 = __VLS_40({
        ...{ 'onUpdate:modelValue': {} },
        modelValue: (!!__VLS_ctx.success),
        color: "secondary",
        timeout: "2500",
    }, ...__VLS_functionalComponentArgsRest(__VLS_40));
    let __VLS_43;
    let __VLS_44;
    let __VLS_45;
    const __VLS_46 = {
        'onUpdate:modelValue': (v => { if (!v)
            __VLS_ctx.success = ''; })
    };
    __VLS_42.slots.default;
    (__VLS_ctx.success);
    var __VLS_42;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "form-layout mt-5" },
    });
    const __VLS_47 = {}.VCard;
    /** @type {[typeof __VLS_components.VCard, typeof __VLS_components.vCard, typeof __VLS_components.VCard, typeof __VLS_components.vCard, ]} */ ;
    // @ts-ignore
    const __VLS_48 = __VLS_asFunctionalComponent(__VLS_47, new __VLS_47({
        ...{ class: "surface-card pa-6" },
    }));
    const __VLS_49 = __VLS_48({
        ...{ class: "surface-card pa-6" },
    }, ...__VLS_functionalComponentArgsRest(__VLS_48));
    __VLS_50.slots.default;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "form-section-head" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({
        ...{ class: "section-title" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({
        ...{ class: "page-subtitle" },
    });
    (__VLS_ctx.meta?.name);
    const __VLS_51 = {}.VChip;
    /** @type {[typeof __VLS_components.VChip, typeof __VLS_components.vChip, typeof __VLS_components.VChip, typeof __VLS_components.vChip, ]} */ ;
    // @ts-ignore
    const __VLS_52 = __VLS_asFunctionalComponent(__VLS_51, new __VLS_51({
        size: "small",
        variant: "tonal",
        color: "info",
    }));
    const __VLS_53 = __VLS_52({
        size: "small",
        variant: "tonal",
        color: "info",
    }, ...__VLS_functionalComponentArgsRest(__VLS_52));
    __VLS_54.slots.default;
    (__VLS_ctx.meta?.fields.length);
    var __VLS_54;
    const __VLS_55 = {}.VForm;
    /** @type {[typeof __VLS_components.VForm, typeof __VLS_components.vForm, typeof __VLS_components.VForm, typeof __VLS_components.vForm, ]} */ ;
    // @ts-ignore
    const __VLS_56 = __VLS_asFunctionalComponent(__VLS_55, new __VLS_55({
        ...{ 'onSubmit': {} },
    }));
    const __VLS_57 = __VLS_56({
        ...{ 'onSubmit': {} },
    }, ...__VLS_functionalComponentArgsRest(__VLS_56));
    let __VLS_59;
    let __VLS_60;
    let __VLS_61;
    const __VLS_62 = {
        onSubmit: (__VLS_ctx.save)
    };
    __VLS_58.slots.default;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "field-grid mt-6" },
    });
    for (const [field] of __VLS_getVForSourceType((__VLS_ctx.meta?.fields))) {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
            key: (field.name),
            ...{ class: ({ 'field-wide': field.type === 'Table' }) },
        });
        if (field.type === 'Table') {
            __VLS_asFunctionalElement(__VLS_intrinsicElements.label, __VLS_intrinsicElements.label)({
                ...{ class: "table-label" },
            });
            (field.label);
            if (field.required) {
                __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({});
            }
        }
        /** @type {[typeof FieldRenderer, ]} */ ;
        // @ts-ignore
        const __VLS_63 = __VLS_asFunctionalComponent(FieldRenderer, new FieldRenderer({
            ...{ 'onUpdate:modelValue': {} },
            field: (field),
            modelValue: (__VLS_ctx.formData[field.name]),
            disabled: (!__VLS_ctx.editable),
        }));
        const __VLS_64 = __VLS_63({
            ...{ 'onUpdate:modelValue': {} },
            field: (field),
            modelValue: (__VLS_ctx.formData[field.name]),
            disabled: (!__VLS_ctx.editable),
        }, ...__VLS_functionalComponentArgsRest(__VLS_63));
        let __VLS_66;
        let __VLS_67;
        let __VLS_68;
        const __VLS_69 = {
            'onUpdate:modelValue': (...[$event]) => {
                if (!!(__VLS_ctx.loading))
                    return;
                __VLS_ctx.setValue(field.name, $event);
            }
        };
        var __VLS_65;
    }
    var __VLS_58;
    var __VLS_50;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.aside, __VLS_intrinsicElements.aside)({});
    const __VLS_70 = {}.VCard;
    /** @type {[typeof __VLS_components.VCard, typeof __VLS_components.vCard, typeof __VLS_components.VCard, typeof __VLS_components.vCard, ]} */ ;
    // @ts-ignore
    const __VLS_71 = __VLS_asFunctionalComponent(__VLS_70, new __VLS_70({
        ...{ class: "surface-card pa-5" },
    }));
    const __VLS_72 = __VLS_71({
        ...{ class: "surface-card pa-5" },
    }, ...__VLS_functionalComponentArgsRest(__VLS_71));
    __VLS_73.slots.default;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({
        ...{ class: "section-title" },
    });
    if (!__VLS_ctx.isNew) {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
            ...{ class: "comment-box" },
        });
        const __VLS_74 = {}.VTextarea;
        /** @type {[typeof __VLS_components.VTextarea, typeof __VLS_components.vTextarea, ]} */ ;
        // @ts-ignore
        const __VLS_75 = __VLS_asFunctionalComponent(__VLS_74, new __VLS_74({
            modelValue: (__VLS_ctx.comment),
            rows: "2",
            hideDetails: true,
            placeholder: "Add a comment…",
        }));
        const __VLS_76 = __VLS_75({
            modelValue: (__VLS_ctx.comment),
            rows: "2",
            hideDetails: true,
            placeholder: "Add a comment…",
        }, ...__VLS_functionalComponentArgsRest(__VLS_75));
        const __VLS_78 = {}.VBtn;
        /** @type {[typeof __VLS_components.VBtn, typeof __VLS_components.vBtn, typeof __VLS_components.VBtn, typeof __VLS_components.vBtn, ]} */ ;
        // @ts-ignore
        const __VLS_79 = __VLS_asFunctionalComponent(__VLS_78, new __VLS_78({
            ...{ 'onClick': {} },
            size: "small",
            color: "primary",
            variant: "tonal",
            disabled: (!__VLS_ctx.comment.trim()),
        }));
        const __VLS_80 = __VLS_79({
            ...{ 'onClick': {} },
            size: "small",
            color: "primary",
            variant: "tonal",
            disabled: (!__VLS_ctx.comment.trim()),
        }, ...__VLS_functionalComponentArgsRest(__VLS_79));
        let __VLS_82;
        let __VLS_83;
        let __VLS_84;
        const __VLS_85 = {
            onClick: (__VLS_ctx.addComment)
        };
        __VLS_81.slots.default;
        var __VLS_81;
    }
    if (__VLS_ctx.timeline.length) {
        const __VLS_86 = {}.VTimeline;
        /** @type {[typeof __VLS_components.VTimeline, typeof __VLS_components.vTimeline, typeof __VLS_components.VTimeline, typeof __VLS_components.vTimeline, ]} */ ;
        // @ts-ignore
        const __VLS_87 = __VLS_asFunctionalComponent(__VLS_86, new __VLS_86({
            side: "end",
            density: "compact",
            truncateLine: "both",
            ...{ class: "timeline" },
        }));
        const __VLS_88 = __VLS_87({
            side: "end",
            density: "compact",
            truncateLine: "both",
            ...{ class: "timeline" },
        }, ...__VLS_functionalComponentArgsRest(__VLS_87));
        __VLS_89.slots.default;
        for (const [item] of __VLS_getVForSourceType((__VLS_ctx.timeline))) {
            const __VLS_90 = {}.VTimelineItem;
            /** @type {[typeof __VLS_components.VTimelineItem, typeof __VLS_components.vTimelineItem, typeof __VLS_components.VTimelineItem, typeof __VLS_components.vTimelineItem, ]} */ ;
            // @ts-ignore
            const __VLS_91 = __VLS_asFunctionalComponent(__VLS_90, new __VLS_90({
                key: (item.created_at + item.action),
                size: "x-small",
                dotColor: (item.kind === 'comment' ? 'info' : 'primary'),
            }));
            const __VLS_92 = __VLS_91({
                key: (item.created_at + item.action),
                size: "x-small",
                dotColor: (item.kind === 'comment' ? 'info' : 'primary'),
            }, ...__VLS_functionalComponentArgsRest(__VLS_91));
            __VLS_93.slots.default;
            __VLS_asFunctionalElement(__VLS_intrinsicElements.b, __VLS_intrinsicElements.b)({});
            (item.action);
            if (item.metadata?.content) {
                __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({});
                (item.metadata.content);
            }
            __VLS_asFunctionalElement(__VLS_intrinsicElements.small, __VLS_intrinsicElements.small)({});
            (item.actor);
            (new Date(item.created_at).toLocaleString());
            var __VLS_93;
        }
        var __VLS_89;
    }
    else {
        const __VLS_94 = {}.VEmptyState;
        /** @type {[typeof __VLS_components.VEmptyState, typeof __VLS_components.vEmptyState, ]} */ ;
        // @ts-ignore
        const __VLS_95 = __VLS_asFunctionalComponent(__VLS_94, new __VLS_94({
            icon: "mdi-history",
            title: "No activity yet",
            text: "Changes and comments appear here.",
            size: "small",
        }));
        const __VLS_96 = __VLS_95({
            icon: "mdi-history",
            title: "No activity yet",
            text: "Changes and comments appear here.",
            size: "small",
        }, ...__VLS_functionalComponentArgsRest(__VLS_95));
    }
    var __VLS_73;
    const __VLS_98 = {}.VCard;
    /** @type {[typeof __VLS_components.VCard, typeof __VLS_components.vCard, typeof __VLS_components.VCard, typeof __VLS_components.vCard, ]} */ ;
    // @ts-ignore
    const __VLS_99 = __VLS_asFunctionalComponent(__VLS_98, new __VLS_98({
        ...{ class: "surface-card pa-5 mt-4" },
    }));
    const __VLS_100 = __VLS_99({
        ...{ class: "surface-card pa-5 mt-4" },
    }, ...__VLS_functionalComponentArgsRest(__VLS_99));
    __VLS_101.slots.default;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.h2, __VLS_intrinsicElements.h2)({
        ...{ class: "section-title" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.dl, __VLS_intrinsicElements.dl)({
        ...{ class: "system-info" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.dt, __VLS_intrinsicElements.dt)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.dd, __VLS_intrinsicElements.dd)({});
    (__VLS_ctx.meta?.name);
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.dt, __VLS_intrinsicElements.dt)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.dd, __VLS_intrinsicElements.dd)({});
    (__VLS_ctx.meta?.is_submittable ? 'Workflow' : 'Standard');
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.dt, __VLS_intrinsicElements.dt)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.dd, __VLS_intrinsicElements.dd)({});
    (__VLS_ctx.meta?.track_changes ? 'Enabled' : 'Disabled');
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.dt, __VLS_intrinsicElements.dt)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.dd, __VLS_intrinsicElements.dd)({});
    (__VLS_ctx.meta?.autoname);
    var __VLS_101;
}
/** @type {__VLS_StyleScopedClasses['page-container']} */ ;
/** @type {__VLS_StyleScopedClasses['form-page']} */ ;
/** @type {__VLS_StyleScopedClasses['form-head']} */ ;
/** @type {__VLS_StyleScopedClasses['d-flex']} */ ;
/** @type {__VLS_StyleScopedClasses['align-center']} */ ;
/** @type {__VLS_StyleScopedClasses['ga-3']} */ ;
/** @type {__VLS_StyleScopedClasses['eyebrow']} */ ;
/** @type {__VLS_StyleScopedClasses['page-title']} */ ;
/** @type {__VLS_StyleScopedClasses['page-subtitle']} */ ;
/** @type {__VLS_StyleScopedClasses['form-actions']} */ ;
/** @type {__VLS_StyleScopedClasses['mt-4']} */ ;
/** @type {__VLS_StyleScopedClasses['form-layout']} */ ;
/** @type {__VLS_StyleScopedClasses['mt-5']} */ ;
/** @type {__VLS_StyleScopedClasses['surface-card']} */ ;
/** @type {__VLS_StyleScopedClasses['pa-6']} */ ;
/** @type {__VLS_StyleScopedClasses['form-section-head']} */ ;
/** @type {__VLS_StyleScopedClasses['section-title']} */ ;
/** @type {__VLS_StyleScopedClasses['page-subtitle']} */ ;
/** @type {__VLS_StyleScopedClasses['field-grid']} */ ;
/** @type {__VLS_StyleScopedClasses['mt-6']} */ ;
/** @type {__VLS_StyleScopedClasses['field-wide']} */ ;
/** @type {__VLS_StyleScopedClasses['table-label']} */ ;
/** @type {__VLS_StyleScopedClasses['surface-card']} */ ;
/** @type {__VLS_StyleScopedClasses['pa-5']} */ ;
/** @type {__VLS_StyleScopedClasses['section-title']} */ ;
/** @type {__VLS_StyleScopedClasses['comment-box']} */ ;
/** @type {__VLS_StyleScopedClasses['timeline']} */ ;
/** @type {__VLS_StyleScopedClasses['surface-card']} */ ;
/** @type {__VLS_StyleScopedClasses['pa-5']} */ ;
/** @type {__VLS_StyleScopedClasses['mt-4']} */ ;
/** @type {__VLS_StyleScopedClasses['section-title']} */ ;
/** @type {__VLS_StyleScopedClasses['system-info']} */ ;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            FieldRenderer: FieldRenderer,
            StatusChip: StatusChip,
            meta: meta,
            doc: doc,
            formData: formData,
            timeline: timeline,
            loading: loading,
            saving: saving,
            error: error,
            success: success,
            comment: comment,
            doctype: doctype,
            isNew: isNew,
            editable: editable,
            availableActions: availableActions,
            save: save,
            workflow: workflow,
            remove: remove,
            addComment: addComment,
            setValue: setValue,
        };
    },
});
export default (await import('vue')).defineComponent({
    setup() {
        return {};
    },
});
; /* PartiallyEnd: #4569/main.vue */
