import { computed, onMounted, ref } from 'vue';
import { useDisplay } from 'vuetify';
import { useAuthStore } from '@/stores/auth';
import { usePlatformStore } from '@/stores/platform';
import GlobalSearch from '@/components/GlobalSearch.vue';
const auth = useAuthStore(), platform = usePlatformStore(), display = useDisplay();
const drawer = ref(!display.mobile.value), searchOpen = ref(false);
const initials = computed(() => auth.user?.full_name.split(' ').map(x => x[0]).slice(0, 2).join('').toUpperCase() || 'NA');
onMounted(async () => { await Promise.all([auth.load(), platform.load()]); window.addEventListener('keydown', e => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    searchOpen.value = true;
} }); });
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
/** @type {__VLS_StyleScopedClasses['system-state']} */ ;
/** @type {__VLS_StyleScopedClasses['search-trigger']} */ ;
/** @type {__VLS_StyleScopedClasses['search-trigger']} */ ;
/** @type {__VLS_StyleScopedClasses['profile-copy']} */ ;
/** @type {__VLS_StyleScopedClasses['profile-copy']} */ ;
/** @type {__VLS_StyleScopedClasses['search-trigger']} */ ;
/** @type {__VLS_StyleScopedClasses['search-trigger']} */ ;
/** @type {__VLS_StyleScopedClasses['search-trigger']} */ ;
/** @type {__VLS_StyleScopedClasses['profile-copy']} */ ;
// CSS variable injection 
// CSS variable injection end 
const __VLS_0 = {}.VNavigationDrawer;
/** @type {[typeof __VLS_components.VNavigationDrawer, typeof __VLS_components.vNavigationDrawer, typeof __VLS_components.VNavigationDrawer, typeof __VLS_components.vNavigationDrawer, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    modelValue: (__VLS_ctx.drawer),
    permanent: (!__VLS_ctx.display.mobile.value),
    width: "250",
    color: "white",
    ...{ class: "nav-drawer" },
}));
const __VLS_2 = __VLS_1({
    modelValue: (__VLS_ctx.drawer),
    permanent: (!__VLS_ctx.display.mobile.value),
    width: "250",
    color: "white",
    ...{ class: "nav-drawer" },
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
__VLS_3.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "brand" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
    ...{ class: "brand-mark" },
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.b, __VLS_intrinsicElements.b)({});
const __VLS_4 = {}.VListItem;
/** @type {[typeof __VLS_components.VListItem, typeof __VLS_components.vListItem, typeof __VLS_components.VListItem, typeof __VLS_components.vListItem, ]} */ ;
// @ts-ignore
const __VLS_5 = __VLS_asFunctionalComponent(__VLS_4, new __VLS_4({
    ...{ class: "mx-3 mb-3 site-card" },
    rounded: "lg",
}));
const __VLS_6 = __VLS_5({
    ...{ class: "mx-3 mb-3 site-card" },
    rounded: "lg",
}, ...__VLS_functionalComponentArgsRest(__VLS_5));
__VLS_7.slots.default;
{
    const { prepend: __VLS_thisSlot } = __VLS_7.slots;
    const __VLS_8 = {}.VAvatar;
    /** @type {[typeof __VLS_components.VAvatar, typeof __VLS_components.vAvatar, typeof __VLS_components.VAvatar, typeof __VLS_components.vAvatar, ]} */ ;
    // @ts-ignore
    const __VLS_9 = __VLS_asFunctionalComponent(__VLS_8, new __VLS_8({
        color: "#e0f2ee",
        size: "36",
    }));
    const __VLS_10 = __VLS_9({
        color: "#e0f2ee",
        size: "36",
    }, ...__VLS_functionalComponentArgsRest(__VLS_9));
    __VLS_11.slots.default;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
        ...{ class: "text-primary text-caption font-weight-bold" },
    });
    (__VLS_ctx.auth.site.slice(0, 2).toUpperCase());
    var __VLS_11;
}
const __VLS_12 = {}.VListItemTitle;
/** @type {[typeof __VLS_components.VListItemTitle, typeof __VLS_components.vListItemTitle, typeof __VLS_components.VListItemTitle, typeof __VLS_components.vListItemTitle, ]} */ ;
// @ts-ignore
const __VLS_13 = __VLS_asFunctionalComponent(__VLS_12, new __VLS_12({
    ...{ class: "text-body-2 font-weight-bold" },
}));
const __VLS_14 = __VLS_13({
    ...{ class: "text-body-2 font-weight-bold" },
}, ...__VLS_functionalComponentArgsRest(__VLS_13));
__VLS_15.slots.default;
(__VLS_ctx.auth.site);
var __VLS_15;
const __VLS_16 = {}.VListItemSubtitle;
/** @type {[typeof __VLS_components.VListItemSubtitle, typeof __VLS_components.vListItemSubtitle, typeof __VLS_components.VListItemSubtitle, typeof __VLS_components.vListItemSubtitle, ]} */ ;
// @ts-ignore
const __VLS_17 = __VLS_asFunctionalComponent(__VLS_16, new __VLS_16({
    ...{ class: "text-caption" },
}));
const __VLS_18 = __VLS_17({
    ...{ class: "text-caption" },
}, ...__VLS_functionalComponentArgsRest(__VLS_17));
__VLS_19.slots.default;
var __VLS_19;
var __VLS_7;
const __VLS_20 = {}.VList;
/** @type {[typeof __VLS_components.VList, typeof __VLS_components.vList, typeof __VLS_components.VList, typeof __VLS_components.vList, ]} */ ;
// @ts-ignore
const __VLS_21 = __VLS_asFunctionalComponent(__VLS_20, new __VLS_20({
    density: "compact",
    nav: true,
    ...{ class: "px-2" },
}));
const __VLS_22 = __VLS_21({
    density: "compact",
    nav: true,
    ...{ class: "px-2" },
}, ...__VLS_functionalComponentArgsRest(__VLS_21));
__VLS_23.slots.default;
const __VLS_24 = {}.VListItem;
/** @type {[typeof __VLS_components.VListItem, typeof __VLS_components.vListItem, ]} */ ;
// @ts-ignore
const __VLS_25 = __VLS_asFunctionalComponent(__VLS_24, new __VLS_24({
    title: "Home",
    prependIcon: "mdi-home-outline",
    to: ({ name: 'dashboard' }),
    exact: true,
}));
const __VLS_26 = __VLS_25({
    title: "Home",
    prependIcon: "mdi-home-outline",
    to: ({ name: 'dashboard' }),
    exact: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_25));
for (const [mod] of __VLS_getVForSourceType((__VLS_ctx.platform.modules))) {
    const __VLS_28 = {}.VListItem;
    /** @type {[typeof __VLS_components.VListItem, typeof __VLS_components.vListItem, ]} */ ;
    // @ts-ignore
    const __VLS_29 = __VLS_asFunctionalComponent(__VLS_28, new __VLS_28({
        key: (mod.name),
        title: (mod.label),
        prependIcon: (mod.icon),
        to: ({ name: 'module', params: { module: mod.name } }),
    }));
    const __VLS_30 = __VLS_29({
        key: (mod.name),
        title: (mod.label),
        prependIcon: (mod.icon),
        to: ({ name: 'module', params: { module: mod.name } }),
    }, ...__VLS_functionalComponentArgsRest(__VLS_29));
}
const __VLS_32 = {}.VDivider;
/** @type {[typeof __VLS_components.VDivider, typeof __VLS_components.vDivider, ]} */ ;
// @ts-ignore
const __VLS_33 = __VLS_asFunctionalComponent(__VLS_32, new __VLS_32({
    ...{ class: "my-2" },
}));
const __VLS_34 = __VLS_33({
    ...{ class: "my-2" },
}, ...__VLS_functionalComponentArgsRest(__VLS_33));
const __VLS_36 = {}.VListGroup;
/** @type {[typeof __VLS_components.VListGroup, typeof __VLS_components.vListGroup, typeof __VLS_components.VListGroup, typeof __VLS_components.vListGroup, ]} */ ;
// @ts-ignore
const __VLS_37 = __VLS_asFunctionalComponent(__VLS_36, new __VLS_36({
    value: "reports",
}));
const __VLS_38 = __VLS_37({
    value: "reports",
}, ...__VLS_functionalComponentArgsRest(__VLS_37));
__VLS_39.slots.default;
{
    const { activator: __VLS_thisSlot } = __VLS_39.slots;
    const [{ props }] = __VLS_getSlotParams(__VLS_thisSlot);
    const __VLS_40 = {}.VListItem;
    /** @type {[typeof __VLS_components.VListItem, typeof __VLS_components.vListItem, ]} */ ;
    // @ts-ignore
    const __VLS_41 = __VLS_asFunctionalComponent(__VLS_40, new __VLS_40({
        ...(props),
        title: "Reports",
        prependIcon: "mdi-chart-box-outline",
    }));
    const __VLS_42 = __VLS_41({
        ...(props),
        title: "Reports",
        prependIcon: "mdi-chart-box-outline",
    }, ...__VLS_functionalComponentArgsRest(__VLS_41));
}
const __VLS_44 = {}.VListItem;
/** @type {[typeof __VLS_components.VListItem, typeof __VLS_components.vListItem, ]} */ ;
// @ts-ignore
const __VLS_45 = __VLS_asFunctionalComponent(__VLS_44, new __VLS_44({
    title: "General Ledger",
    to: ({ name: 'report', params: { report: 'general-ledger' } }),
}));
const __VLS_46 = __VLS_45({
    title: "General Ledger",
    to: ({ name: 'report', params: { report: 'general-ledger' } }),
}, ...__VLS_functionalComponentArgsRest(__VLS_45));
const __VLS_48 = {}.VListItem;
/** @type {[typeof __VLS_components.VListItem, typeof __VLS_components.vListItem, ]} */ ;
// @ts-ignore
const __VLS_49 = __VLS_asFunctionalComponent(__VLS_48, new __VLS_48({
    title: "Stock Balance",
    to: ({ name: 'report', params: { report: 'stock-balance' } }),
}));
const __VLS_50 = __VLS_49({
    title: "Stock Balance",
    to: ({ name: 'report', params: { report: 'stock-balance' } }),
}, ...__VLS_functionalComponentArgsRest(__VLS_49));
var __VLS_39;
const __VLS_52 = {}.VListGroup;
/** @type {[typeof __VLS_components.VListGroup, typeof __VLS_components.vListGroup, typeof __VLS_components.VListGroup, typeof __VLS_components.vListGroup, ]} */ ;
// @ts-ignore
const __VLS_53 = __VLS_asFunctionalComponent(__VLS_52, new __VLS_52({
    value: "build",
}));
const __VLS_54 = __VLS_53({
    value: "build",
}, ...__VLS_functionalComponentArgsRest(__VLS_53));
__VLS_55.slots.default;
{
    const { activator: __VLS_thisSlot } = __VLS_55.slots;
    const [{ props }] = __VLS_getSlotParams(__VLS_thisSlot);
    const __VLS_56 = {}.VListItem;
    /** @type {[typeof __VLS_components.VListItem, typeof __VLS_components.vListItem, ]} */ ;
    // @ts-ignore
    const __VLS_57 = __VLS_asFunctionalComponent(__VLS_56, new __VLS_56({
        ...(props),
        title: "Build",
        prependIcon: "mdi-hammer-wrench",
    }));
    const __VLS_58 = __VLS_57({
        ...(props),
        title: "Build",
        prependIcon: "mdi-hammer-wrench",
    }, ...__VLS_functionalComponentArgsRest(__VLS_57));
}
const __VLS_60 = {}.VListItem;
/** @type {[typeof __VLS_components.VListItem, typeof __VLS_components.vListItem, ]} */ ;
// @ts-ignore
const __VLS_61 = __VLS_asFunctionalComponent(__VLS_60, new __VLS_60({
    title: "Document Types",
    to: ({ name: 'builder' }),
}));
const __VLS_62 = __VLS_61({
    title: "Document Types",
    to: ({ name: 'builder' }),
}, ...__VLS_functionalComponentArgsRest(__VLS_61));
const __VLS_64 = {}.VListItem;
/** @type {[typeof __VLS_components.VListItem, typeof __VLS_components.vListItem, ]} */ ;
// @ts-ignore
const __VLS_65 = __VLS_asFunctionalComponent(__VLS_64, new __VLS_64({
    title: "Users",
    to: ({ name: 'users' }),
}));
const __VLS_66 = __VLS_65({
    title: "Users",
    to: ({ name: 'users' }),
}, ...__VLS_functionalComponentArgsRest(__VLS_65));
const __VLS_68 = {}.VListItem;
/** @type {[typeof __VLS_components.VListItem, typeof __VLS_components.vListItem, ]} */ ;
// @ts-ignore
const __VLS_69 = __VLS_asFunctionalComponent(__VLS_68, new __VLS_68({
    title: "Roles",
    to: ({ name: 'roles' }),
}));
const __VLS_70 = __VLS_69({
    title: "Roles",
    to: ({ name: 'roles' }),
}, ...__VLS_functionalComponentArgsRest(__VLS_69));
const __VLS_72 = {}.VListItem;
/** @type {[typeof __VLS_components.VListItem, typeof __VLS_components.vListItem, ]} */ ;
// @ts-ignore
const __VLS_73 = __VLS_asFunctionalComponent(__VLS_72, new __VLS_72({
    title: "Audit log",
    to: ({ name: 'audit' }),
}));
const __VLS_74 = __VLS_73({
    title: "Audit log",
    to: ({ name: 'audit' }),
}, ...__VLS_functionalComponentArgsRest(__VLS_73));
var __VLS_55;
var __VLS_23;
{
    const { append: __VLS_thisSlot } = __VLS_3.slots;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "system-state" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span)({});
}
var __VLS_3;
const __VLS_76 = {}.VAppBar;
/** @type {[typeof __VLS_components.VAppBar, typeof __VLS_components.vAppBar, typeof __VLS_components.VAppBar, typeof __VLS_components.vAppBar, ]} */ ;
// @ts-ignore
const __VLS_77 = __VLS_asFunctionalComponent(__VLS_76, new __VLS_76({
    flat: true,
    height: "68",
    color: "white",
    ...{ class: "app-bar" },
}));
const __VLS_78 = __VLS_77({
    flat: true,
    height: "68",
    color: "white",
    ...{ class: "app-bar" },
}, ...__VLS_functionalComponentArgsRest(__VLS_77));
__VLS_79.slots.default;
if (__VLS_ctx.display.mobile.value) {
    const __VLS_80 = {}.VAppBarNavIcon;
    /** @type {[typeof __VLS_components.VAppBarNavIcon, typeof __VLS_components.vAppBarNavIcon, ]} */ ;
    // @ts-ignore
    const __VLS_81 = __VLS_asFunctionalComponent(__VLS_80, new __VLS_80({
        ...{ 'onClick': {} },
    }));
    const __VLS_82 = __VLS_81({
        ...{ 'onClick': {} },
    }, ...__VLS_functionalComponentArgsRest(__VLS_81));
    let __VLS_84;
    let __VLS_85;
    let __VLS_86;
    const __VLS_87 = {
        onClick: (...[$event]) => {
            if (!(__VLS_ctx.display.mobile.value))
                return;
            __VLS_ctx.drawer = !__VLS_ctx.drawer;
        }
    };
    var __VLS_83;
}
__VLS_asFunctionalElement(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.searchOpen = true;
        } },
    ...{ class: "search-trigger" },
});
const __VLS_88 = {}.VIcon;
/** @type {[typeof __VLS_components.VIcon, typeof __VLS_components.vIcon, typeof __VLS_components.VIcon, typeof __VLS_components.vIcon, ]} */ ;
// @ts-ignore
const __VLS_89 = __VLS_asFunctionalComponent(__VLS_88, new __VLS_88({
    size: "17",
}));
const __VLS_90 = __VLS_89({
    size: "17",
}, ...__VLS_functionalComponentArgsRest(__VLS_89));
__VLS_91.slots.default;
var __VLS_91;
__VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({});
__VLS_asFunctionalElement(__VLS_intrinsicElements.kbd, __VLS_intrinsicElements.kbd)({});
const __VLS_92 = {}.VSpacer;
/** @type {[typeof __VLS_components.VSpacer, typeof __VLS_components.vSpacer, ]} */ ;
// @ts-ignore
const __VLS_93 = __VLS_asFunctionalComponent(__VLS_92, new __VLS_92({}));
const __VLS_94 = __VLS_93({}, ...__VLS_functionalComponentArgsRest(__VLS_93));
const __VLS_96 = {}.VBtn;
/** @type {[typeof __VLS_components.VBtn, typeof __VLS_components.vBtn, typeof __VLS_components.VBtn, typeof __VLS_components.vBtn, ]} */ ;
// @ts-ignore
const __VLS_97 = __VLS_asFunctionalComponent(__VLS_96, new __VLS_96({
    icon: true,
    variant: "text",
    'aria-label': "Notifications",
}));
const __VLS_98 = __VLS_97({
    icon: true,
    variant: "text",
    'aria-label': "Notifications",
}, ...__VLS_functionalComponentArgsRest(__VLS_97));
__VLS_99.slots.default;
const __VLS_100 = {}.VBadge;
/** @type {[typeof __VLS_components.VBadge, typeof __VLS_components.vBadge, typeof __VLS_components.VBadge, typeof __VLS_components.vBadge, ]} */ ;
// @ts-ignore
const __VLS_101 = __VLS_asFunctionalComponent(__VLS_100, new __VLS_100({
    color: "error",
    dot: true,
}));
const __VLS_102 = __VLS_101({
    color: "error",
    dot: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_101));
__VLS_103.slots.default;
const __VLS_104 = {}.VIcon;
/** @type {[typeof __VLS_components.VIcon, typeof __VLS_components.vIcon, typeof __VLS_components.VIcon, typeof __VLS_components.vIcon, ]} */ ;
// @ts-ignore
const __VLS_105 = __VLS_asFunctionalComponent(__VLS_104, new __VLS_104({}));
const __VLS_106 = __VLS_105({}, ...__VLS_functionalComponentArgsRest(__VLS_105));
__VLS_107.slots.default;
var __VLS_107;
var __VLS_103;
var __VLS_99;
const __VLS_108 = {}.VMenu;
/** @type {[typeof __VLS_components.VMenu, typeof __VLS_components.vMenu, typeof __VLS_components.VMenu, typeof __VLS_components.vMenu, ]} */ ;
// @ts-ignore
const __VLS_109 = __VLS_asFunctionalComponent(__VLS_108, new __VLS_108({}));
const __VLS_110 = __VLS_109({}, ...__VLS_functionalComponentArgsRest(__VLS_109));
__VLS_111.slots.default;
{
    const { activator: __VLS_thisSlot } = __VLS_111.slots;
    const [{ props }] = __VLS_getSlotParams(__VLS_thisSlot);
    const __VLS_112 = {}.VBtn;
    /** @type {[typeof __VLS_components.VBtn, typeof __VLS_components.vBtn, typeof __VLS_components.VBtn, typeof __VLS_components.vBtn, ]} */ ;
    // @ts-ignore
    const __VLS_113 = __VLS_asFunctionalComponent(__VLS_112, new __VLS_112({
        ...(props),
        ...{ class: "profile-button" },
        variant: "text",
    }));
    const __VLS_114 = __VLS_113({
        ...(props),
        ...{ class: "profile-button" },
        variant: "text",
    }, ...__VLS_functionalComponentArgsRest(__VLS_113));
    __VLS_115.slots.default;
    const __VLS_116 = {}.VAvatar;
    /** @type {[typeof __VLS_components.VAvatar, typeof __VLS_components.vAvatar, typeof __VLS_components.VAvatar, typeof __VLS_components.vAvatar, ]} */ ;
    // @ts-ignore
    const __VLS_117 = __VLS_asFunctionalComponent(__VLS_116, new __VLS_116({
        color: "secondary",
        size: "34",
        ...{ class: "mr-2" },
    }));
    const __VLS_118 = __VLS_117({
        color: "secondary",
        size: "34",
        ...{ class: "mr-2" },
    }, ...__VLS_functionalComponentArgsRest(__VLS_117));
    __VLS_119.slots.default;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
        ...{ class: "text-caption" },
    });
    (__VLS_ctx.initials);
    var __VLS_119;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
        ...{ class: "profile-copy" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.b, __VLS_intrinsicElements.b)({});
    (__VLS_ctx.auth.user?.full_name);
    __VLS_asFunctionalElement(__VLS_intrinsicElements.small, __VLS_intrinsicElements.small)({});
    (__VLS_ctx.auth.user?.roles?.[0]);
    const __VLS_120 = {}.VIcon;
    /** @type {[typeof __VLS_components.VIcon, typeof __VLS_components.vIcon, typeof __VLS_components.VIcon, typeof __VLS_components.vIcon, ]} */ ;
    // @ts-ignore
    const __VLS_121 = __VLS_asFunctionalComponent(__VLS_120, new __VLS_120({
        size: "16",
        ...{ class: "ml-2" },
    }));
    const __VLS_122 = __VLS_121({
        size: "16",
        ...{ class: "ml-2" },
    }, ...__VLS_functionalComponentArgsRest(__VLS_121));
    __VLS_123.slots.default;
    var __VLS_123;
    var __VLS_115;
}
const __VLS_124 = {}.VList;
/** @type {[typeof __VLS_components.VList, typeof __VLS_components.vList, typeof __VLS_components.VList, typeof __VLS_components.vList, ]} */ ;
// @ts-ignore
const __VLS_125 = __VLS_asFunctionalComponent(__VLS_124, new __VLS_124({
    density: "compact",
}));
const __VLS_126 = __VLS_125({
    density: "compact",
}, ...__VLS_functionalComponentArgsRest(__VLS_125));
__VLS_127.slots.default;
const __VLS_128 = {}.VListItem;
/** @type {[typeof __VLS_components.VListItem, typeof __VLS_components.vListItem, ]} */ ;
// @ts-ignore
const __VLS_129 = __VLS_asFunctionalComponent(__VLS_128, new __VLS_128({
    prependIcon: "mdi-account-outline",
    title: "My profile",
}));
const __VLS_130 = __VLS_129({
    prependIcon: "mdi-account-outline",
    title: "My profile",
}, ...__VLS_functionalComponentArgsRest(__VLS_129));
const __VLS_132 = {}.VListItem;
/** @type {[typeof __VLS_components.VListItem, typeof __VLS_components.vListItem, ]} */ ;
// @ts-ignore
const __VLS_133 = __VLS_asFunctionalComponent(__VLS_132, new __VLS_132({
    ...{ 'onClick': {} },
    prependIcon: "mdi-logout",
    title: "Sign out",
}));
const __VLS_134 = __VLS_133({
    ...{ 'onClick': {} },
    prependIcon: "mdi-logout",
    title: "Sign out",
}, ...__VLS_functionalComponentArgsRest(__VLS_133));
let __VLS_136;
let __VLS_137;
let __VLS_138;
const __VLS_139 = {
    onClick: (__VLS_ctx.auth.logout)
};
var __VLS_135;
var __VLS_127;
var __VLS_111;
var __VLS_79;
const __VLS_140 = {}.VMain;
/** @type {[typeof __VLS_components.VMain, typeof __VLS_components.vMain, typeof __VLS_components.VMain, typeof __VLS_components.vMain, ]} */ ;
// @ts-ignore
const __VLS_141 = __VLS_asFunctionalComponent(__VLS_140, new __VLS_140({}));
const __VLS_142 = __VLS_141({}, ...__VLS_functionalComponentArgsRest(__VLS_141));
__VLS_143.slots.default;
const __VLS_144 = {}.RouterView;
/** @type {[typeof __VLS_components.RouterView, typeof __VLS_components.routerView, typeof __VLS_components.RouterView, typeof __VLS_components.routerView, ]} */ ;
// @ts-ignore
const __VLS_145 = __VLS_asFunctionalComponent(__VLS_144, new __VLS_144({}));
const __VLS_146 = __VLS_145({}, ...__VLS_functionalComponentArgsRest(__VLS_145));
{
    const { default: __VLS_thisSlot } = __VLS_147.slots;
    const [{ Component }] = __VLS_getSlotParams(__VLS_thisSlot);
    const __VLS_148 = {}.transition;
    /** @type {[typeof __VLS_components.Transition, typeof __VLS_components.transition, typeof __VLS_components.Transition, typeof __VLS_components.transition, ]} */ ;
    // @ts-ignore
    const __VLS_149 = __VLS_asFunctionalComponent(__VLS_148, new __VLS_148({
        name: "fade",
        mode: "out-in",
    }));
    const __VLS_150 = __VLS_149({
        name: "fade",
        mode: "out-in",
    }, ...__VLS_functionalComponentArgsRest(__VLS_149));
    __VLS_151.slots.default;
    const __VLS_152 = ((Component));
    // @ts-ignore
    const __VLS_153 = __VLS_asFunctionalComponent(__VLS_152, new __VLS_152({}));
    const __VLS_154 = __VLS_153({}, ...__VLS_functionalComponentArgsRest(__VLS_153));
    var __VLS_151;
    __VLS_147.slots['' /* empty slot name completion */];
}
var __VLS_147;
var __VLS_143;
/** @type {[typeof GlobalSearch, ]} */ ;
// @ts-ignore
const __VLS_156 = __VLS_asFunctionalComponent(GlobalSearch, new GlobalSearch({
    modelValue: (__VLS_ctx.searchOpen),
}));
const __VLS_157 = __VLS_156({
    modelValue: (__VLS_ctx.searchOpen),
}, ...__VLS_functionalComponentArgsRest(__VLS_156));
/** @type {__VLS_StyleScopedClasses['nav-drawer']} */ ;
/** @type {__VLS_StyleScopedClasses['brand']} */ ;
/** @type {__VLS_StyleScopedClasses['brand-mark']} */ ;
/** @type {__VLS_StyleScopedClasses['mx-3']} */ ;
/** @type {__VLS_StyleScopedClasses['mb-3']} */ ;
/** @type {__VLS_StyleScopedClasses['site-card']} */ ;
/** @type {__VLS_StyleScopedClasses['text-primary']} */ ;
/** @type {__VLS_StyleScopedClasses['text-caption']} */ ;
/** @type {__VLS_StyleScopedClasses['font-weight-bold']} */ ;
/** @type {__VLS_StyleScopedClasses['text-body-2']} */ ;
/** @type {__VLS_StyleScopedClasses['font-weight-bold']} */ ;
/** @type {__VLS_StyleScopedClasses['text-caption']} */ ;
/** @type {__VLS_StyleScopedClasses['px-2']} */ ;
/** @type {__VLS_StyleScopedClasses['my-2']} */ ;
/** @type {__VLS_StyleScopedClasses['system-state']} */ ;
/** @type {__VLS_StyleScopedClasses['app-bar']} */ ;
/** @type {__VLS_StyleScopedClasses['search-trigger']} */ ;
/** @type {__VLS_StyleScopedClasses['profile-button']} */ ;
/** @type {__VLS_StyleScopedClasses['mr-2']} */ ;
/** @type {__VLS_StyleScopedClasses['text-caption']} */ ;
/** @type {__VLS_StyleScopedClasses['profile-copy']} */ ;
/** @type {__VLS_StyleScopedClasses['ml-2']} */ ;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            GlobalSearch: GlobalSearch,
            auth: auth,
            platform: platform,
            display: display,
            drawer: drawer,
            searchOpen: searchOpen,
            initials: initials,
        };
    },
});
export default (await import('vue')).defineComponent({
    setup() {
        return {};
    },
});
; /* PartiallyEnd: #4569/main.vue */
