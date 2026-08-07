import 'vuetify/styles';
import '@mdi/font/css/materialdesignicons.css';
import { createVuetify } from 'vuetify';
import * as components from 'vuetify/components';
import * as directives from 'vuetify/directives';
export default createVuetify({
    components,
    directives,
    theme: { defaultTheme: 'nextERPLight', themes: { nextERPLight: { dark: false, colors: { primary: '#087f70', secondary: '#173d37', background: '#f5f8f7', surface: '#ffffff', error: '#d84f47', warning: '#d6922d', success: '#168765', info: '#3b74b8' } } } },
    defaults: { VBtn: { rounded: 'lg', elevation: 0 }, VCard: { rounded: 'xl', elevation: 0 }, VTextField: { variant: 'outlined', density: 'comfortable', color: 'primary' }, VSelect: { variant: 'outlined', density: 'comfortable', color: 'primary' }, VAutocomplete: { variant: 'outlined', density: 'comfortable', color: 'primary' } }
});
