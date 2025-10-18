const KEY = 'accounts_store_v1'

export const saveToStorage = <T>(data: T) => {
  localStorage.setItem(KEY, JSON.stringify(data))
}

export const loadFromStorage = <T>(): T | null => {
  const raw = localStorage.getItem(KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw) as T
  } catch {
    return null
  }
}
