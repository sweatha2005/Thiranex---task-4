import { createContext, useContext, useEffect, useState } from 'react'
import api from '../api.js'

const AuthContext = createContext(null)
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  useEffect(() => { const token = localStorage.getItem('inkwell_token'); if (!token) return setLoading(false); api.get('/auth/me').then(({ data }) => setUser(data.user)).catch(() => localStorage.removeItem('inkwell_token')).finally(() => setLoading(false)); const expire = () => setUser(null); window.addEventListener('auth-expired', expire); return () => window.removeEventListener('auth-expired', expire) }, [])
  const signIn = async (credentials, register = false) => { const { data } = await api.post(`/auth/${register ? 'register' : 'login'}`, credentials); localStorage.setItem('inkwell_token', data.token); setUser(data.user); return data.user }
  const signOut = () => { localStorage.removeItem('inkwell_token'); setUser(null) }
  return <AuthContext.Provider value={{ user, loading, signIn, signOut }}>{children}</AuthContext.Provider>
}
export const useAuth = () => useContext(AuthContext)
