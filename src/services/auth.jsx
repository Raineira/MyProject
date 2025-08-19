import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from './api.js'
import { AuthContext } from './auth-core.js'   // context'i ayrı dosyadan alıyoruz

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('token'))
  const [user,  setUser ] = useState(() => {
    const raw = localStorage.getItem('user')
    return raw ? JSON.parse(raw) : null
  })
  const navigate = useNavigate()

  useEffect(() => {
    if (token) localStorage.setItem('token', token)
    else localStorage.removeItem('token')
  }, [token])

  useEffect(() => {
    if (user) localStorage.setItem('user', JSON.stringify(user))
    else localStorage.removeItem('user')
  }, [user])

  const login = async (username, password) => {
    const res = await api.post('/auth/login', { username, password })
    const { access_token, user } = res.data
    setToken(access_token)
    setUser(user)
    navigate('/')
  }

  const logout = () => {
    setToken(null)
    setUser(null)
    navigate('/login')
  }

  const value = { token, user, login, logout }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
