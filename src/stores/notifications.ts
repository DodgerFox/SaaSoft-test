import { defineStore } from 'pinia'

// Типы уведомлений
export type NotifyType = 'success' | 'error' | 'info'

// Модель уведомления
export type Notification = {
  id: string
  type: NotifyType
  message: string
}

// Хранилище уведомлений: добавление, удаление и очистка
export const useNotificationsStore = defineStore('notifications', {
  state: () => ({
    items: [] as Notification[],
  }),
  actions: {
    // Добавляет уведомление и возвращает сгенерированный id.
    // Если ttl > 0, уведомление автоматически удалится спустя ttl мс.
    push(notification: Omit<Notification, 'id'>, ttl = 4000) {
      const id = Date.now().toString() + Math.random().toString(36).slice(2)
      const item: Notification = { id, ...notification }
      this.items.push(item)
      if (ttl > 0) {
        setTimeout(() => {
          this.remove(id)
        }, ttl)
      }
      return id
    },

    // Удаляет уведомление по id
    remove(id: string) {
      this.items = this.items.filter((i) => i.id !== id)
    },

    // Очищает все уведомления
    clear() {
      this.items = []
    }
  }
})
