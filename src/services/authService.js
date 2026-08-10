import { findUser, createUser } from '../data/authData'

const delay = (ms = 350) => new Promise((resolve) => setTimeout(resolve, ms))

const CURRENT_USER_KEY = 'wedonate_current_user'

export function getStoredUser() {
  try {
    const raw = localStorage.getItem(CURRENT_USER_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function storeUser(user) {
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user))
}

export function clearStoredUser() {
  localStorage.removeItem(CURRENT_USER_KEY)
}

export const authService = {
  async signIn({ email, password }) {
    await delay()
    const user = findUser(email, password)
    if (!user) {
      throw new Error('Invalid email or password. Use a demo account (see sign-in page hints).')
    }
    const { password: _pw, ...safeUser } = user
    storeUser(safeUser)
    return safeUser
  },

  async signUp({ role, name, email, phone, location }) {
    await delay()
    const user = createUser({ role, name, email, phone, location })
    if (!user) {
      throw new Error('An account with this email already exists.')
    }
    const { password: _pw, ...safeUser } = user
    storeUser(safeUser)
    return safeUser
  },

  async signOut() {
    await delay(100)
    clearStoredUser()
  },

  getCurrentUser() {
    return getStoredUser()
  }
}
