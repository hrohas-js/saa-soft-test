import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { Account } from '@/types'
import { loadFromStorage, saveToStorage } from '@/utils/storage'

interface State {
  accounts: Account[]
}

function uid() {
  return Math.random().toString(36).slice(2, 10)
}

export const useAccountsStore = defineStore('accounts', () => {
  const accounts = ref<Account[]>([])

  const persist = () => {
    saveToStorage<State>({ accounts: accounts.value })
  }

  const init = () => {
    const data = loadFromStorage<State>()
    if (data && Array.isArray(data.accounts)) {
      accounts.value = data.accounts
    }
  }

  const addEmpty = () => {
    accounts.value.push({
      id: uid(),
      labels: [],
      type: 'LDAP',
      login: '',
      password: null,
    })
    persist()
  }

  const remove = (id: string) => {
    accounts.value = accounts.value.filter(a => a.id !== id)
    persist()
  }

  const upsert = (partial: Account) => {
    const idx = accounts.value.findIndex(a => a.id === partial.id)
    if (idx === -1) {
      accounts.value.push(partial)
    } else {
      // через splice — чтобы гарантировать реактивность замены элемента
      accounts.value.splice(idx, 1, { ...partial })
    }
    persist()
  }

  return {
    // state
    accounts,

    // actions
    init,
    addEmpty,
    remove,
    upsert,
    persist,
  }
})
