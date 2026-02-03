import { defineStore } from 'pinia'

// Тип для поддержки локалей
export type Lang = 'ru' | 'en'

// UI-store содержит только текущую локаль пользователя
export const useUiStore = defineStore('ui', {
  state: () => ({
    // Пытаемся прочитать сохранённый язык из localStorage, по умолчанию 'ru'
    lang: (localStorage.getItem('ui_lang') as Lang) || 'ru',
  }),
  actions: {
    // Переключает язык и сохраняет выбор в localStorage
    toggleLang() {
      this.lang = this.lang === 'ru' ? 'en' : 'ru'
      localStorage.setItem('ui_lang', this.lang)
    },
    // Устанавливает язык явно
    setLang(l: Lang) {
      this.lang = l
      localStorage.setItem('ui_lang', l)
    }
  }
})
