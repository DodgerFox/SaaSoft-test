import { defineStore } from 'pinia'

export type Label = { text: string }

export type AccountType = 'LDAP' | 'Local'

export type Account = {
  id: string
  labels: Label[]
  type: AccountType
  login: string
  password: string | null
}

const STORAGE_KEY = 'accounts_v1'

function saveToStorage(accounts: Account[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(accounts))
  } catch (e) {
    // Игнорируем ошибки при сохранении в localStorage (например, нет доступа)
  }
}

function loadFromStorage(): Account[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    return JSON.parse(raw) as Account[]
  } catch (e) {
    // При ошибке чтения возвращаем пустой список
    return []
  }
}

export const useAccountsStore = defineStore('accounts', {
  state: () => ({
    accounts: loadFromStorage() as Account[],
  }),
  actions: {
    addAccount() {
      const a: Account = {
        id: String(Date.now()) + Math.random().toString(36).slice(2),
        labels: [],
        type: 'Local',
        login: '',
        password: '',
      }
      this.accounts.push(a)
      saveToStorage(this.accounts)
      return a
    },
    updateAccount(updated: Account) {
      const idx = this.accounts.findIndex((a) => a.id === updated.id)
      if (idx >= 0) {
        this.accounts[idx] = { ...updated }
      } else {
        this.accounts.push({ ...updated })
      }
      saveToStorage(this.accounts)
    },
    deleteAccount(id: string) {
      this.accounts = this.accounts.filter((a) => a.id !== id)
      saveToStorage(this.accounts)
    },
    replaceAll(accounts: Account[]) {
      this.accounts = accounts
      saveToStorage(this.accounts)
    }
  }
})
