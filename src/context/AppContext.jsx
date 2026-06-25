import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { authService } from '../services/authService.js'

const AppContext = createContext(null)

const storedUser = () => {
  try {
    const raw = localStorage.getItem('dpb-user')
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function AppProvider({ children }) {
  const [user, setUser] = useState(storedUser)

  useEffect(() => {
    if (user) {
      localStorage.setItem('dpb-user', JSON.stringify(user))
    } else {
      localStorage.removeItem('dpb-user')
    }
  }, [user])

  const value = useMemo(
    () => ({
      user,
      setUser,
      login: async (credentials) => {
        const data = await authService.login(credentials)
        setUser(data)
        return data
      },
      logout: () => setUser(null),
    }),
    [user]
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}
