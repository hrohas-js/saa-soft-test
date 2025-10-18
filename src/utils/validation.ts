export const MAX_LABEL_LEN = 50
export const MAX_LOGIN_LEN = 100
export const MAX_PASSWORD_LEN = 100

export const parseLabels = (input: string): { text: string }[] => {
  return input
    .split(';')
    .map(s => s.trim())
    .filter(Boolean)
    .map(s => ({ text: s.substring(0, MAX_LABEL_LEN) }))
}

export const validateLabelsInput = (input: string): string | null => {
  if (!input.trim()) return null
  const parts = input.split(';').map(s => s.trim()).filter(Boolean)
  for (const p of parts) {
    if (p.length > MAX_LABEL_LEN) return `Одна из меток длиннее ${MAX_LABEL_LEN} символов`
  }
  return null
}

export const validateLogin = (login: string): string | null => {
  if (!login.trim()) return 'Логин обязателен'
  if (login.length > MAX_LOGIN_LEN) return `Логин не длиннее ${MAX_LOGIN_LEN} символов`
  return null
}

export const validatePassword = (type: 'LDAP' | 'Локальная', password: string | null): string | null => {
  if (type === 'LDAP') return null
  if (!password || !password.trim()) return 'Пароль обязателен для типа "Локальная"'
  if (password.length > MAX_PASSWORD_LEN) return `Пароль не длиннее ${MAX_PASSWORD_LEN} символов`
  return null
}
