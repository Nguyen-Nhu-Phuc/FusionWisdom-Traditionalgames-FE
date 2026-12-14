import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

// Vuetify
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

// Global Heritage Styles
import './assets/styles/main.scss'

const vietHeritageTheme = {
  dark: false,
  colors: {
    background: '#FAF6F0',
    surface: '#FFFFFF',
    primary: '#B91C1C',
    secondary: '#C68B2C',
    accent: '#D97706',
    error: '#DC2626',
    info: '#2563EB',
    success: '#15803D',
    warning: '#D97706',
  },
}

const vuetify = createVuetify({
  components,
  directives,
  theme: {
    defaultTheme: 'vietHeritage',
    themes: {
      vietHeritage: vietHeritageTheme,
    },
  },
})

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(vuetify)

app.mount('#app')
