import { createContext, useContext, useState } from 'react'

const STORAGE_KEY = 'la_facon_auth'
const AuthContext = createContext(null)

function responseErrorMessage(text) {
  if (!text) return ''
  try {
    const payload = JSON.parse(text)
    return payload.detail || payload.error || payload.message || ''
  } catch {
    return text.slice(0, 500)
  }
}

function readStoredSession() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : null
  } catch {
    return null
  }
}

function getAuthBaseUrl() {
  const configured = import.meta.env.VITE_AUTH_API_URL
  if (configured) return configured.replace(/\/+$/, '')

  const tryOnUrl = import.meta.env.VITE_TRYON_API_URL
  if (tryOnUrl) {
    try {
      return new URL(tryOnUrl).origin
    } catch {
      return ''
    }
  }
  return ''
}

async function authenticate(path, payload) {
  const baseUrl = getAuthBaseUrl()
  if (!baseUrl) throw new Error('Authentication is not configured. Please try again later.')

  let response
  try {
    response = await fetch(`${baseUrl}/${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(payload),
    })
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error('Could not reach the account service. Check your connection and try again.')
    }
    throw error
  }

  const text = await response.text()
  let data = {}
  if (text) {
    try {
      data = JSON.parse(text)
    } catch {
      data = {}
    }
  }

  if (!response.ok) {
    throw new Error(responseErrorMessage(text) || `Authentication returned HTTP ${response.status}.`)
  }

  const user = data.user || data.profile || data
  const token = data.access_token || data.token || data.jwt || null
  if (typeof user === 'string') {
    return { user: { email: payload.email }, token }
  }
  return {
    user: {
      ...user,
      name: user.name || user.full_name || user.username || payload.name || '',
      email: user.email || payload.email || '',
    },
    token,
  }
}

export async function signUp({ name, email, password }) {
  return authenticate('signup', { name, email, password })
}

export async function logIn({ email, password }) {
  return authenticate('login', { email, password })
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(() => readStoredSession())

  function saveSession(nextSession) {
    setSession(nextSession)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextSession))
  }

  function logout() {
    setSession(null)
    localStorage.removeItem(STORAGE_KEY)
  }

  return (
    <AuthContext.Provider value={{ user: session?.user || null, token: session?.token || null, saveSession, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside AuthProvider')
  return context
}
