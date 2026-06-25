import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { authLogin, authMe } from '../services/api.js'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const bootstrapAuth = async () => {
      const token = localStorage.getItem('dpb-token')
      if (!token) {
        setLoading(false)
        return
      }

      try {
        const response = await authMe()
        setUser(response.user)
      } catch {
        localStorage.removeItem('dpb-token')
        localStorage.removeItem('dpb-user')
      } finally {
        setLoading(false)
      }
    }

    bootstrapAuth()
  }, [])

  const login = async (credentials) => {
    const response = await authLogin(credentials)
    localStorage.setItem('dpb-token', response.token)
    localStorage.setItem('dpb-user', JSON.stringify(response))
    setUser(response)
    toast.success('Logged in successfully')
    return response
  }

  const logout = () => {
    localStorage.removeItem('dpb-token')
    localStorage.removeItem('dpb-user')
    setUser(null)
    toast.success('Logged out')
  }

  const value = useMemo(() => ({ user, loading, login, logout, isAuthenticated: Boolean(user) }), [user, loading])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)