import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createI18n } from 'vue-i18n'
import { load } from 'js-yaml'
import App from './App.vue'
import { useUiStore } from './stores/ui'

import enRaw from './locales/en.yml?raw'
import ruRaw from './locales/ru.yml?raw'

const en = (load(enRaw) || {}) as Record<string, any>
const ru = (load(ruRaw) || {}) as Record<string, any>
const messages = { ru, en }

const i18n = createI18n({
	legacy: false,
	locale: 'ru',
	fallbackLocale: 'en',
	messages,
})

const app = createApp(App)
const pinia = createPinia()
app.use(pinia)
app.use(i18n)

// Синхронизируем локаль i18n со значением в ui-store
const ui = useUiStore()
// При изменении ui.lang обновляем глобальную локаль i18n
ui.$subscribe(() => {
	const locale = ui.lang || 'ru'
	i18n.global.locale.value = locale
})

app.mount('#app')
