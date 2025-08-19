import axios from 'axios'
import { getToken } from './storage.js'

const USE_MOCK = true // GERÇEK API'ye geçince bunu false yap

const instance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000',
  timeout: 10000,
})

// Her isteğe token ekle
instance.interceptors.request.use((config) => {
  const token = getToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Basit mock (backend yoksa da demo çalışsın)
if (USE_MOCK) {
  // ufak gecikme
  instance.interceptors.request.use(async (config) => {
    await new Promise(r => setTimeout(r, 400))
    return config
  })

  // login ve me uçlarını sahtele
  instance.post = async (url, body) => {
    if (url === '/auth/login') {
      const { username, password } = body
      if (username === 'admin' && password === '1234') {
        return {
          data: {
            access_token: 'FAKE.JWT.TOKEN',
            user: { id: 1, username: 'admin', role: 'owner' },
          }
        }
      } else {
        const err = new Error('Unauthorized')
        err.response = { data: { message: 'Kullanıcı adı veya şifre hatalı' }, status: 401 }
        throw err
      }
    }
    return { data: {} }
  }

  instance.get = async (url) => {
    if (url === '/me') {
      const token = getToken()
      if (token) {
        return { data: { id: 1, username: 'admin', permissions: ['read:reports'] } }
      } else {
        const err = new Error('Unauthorized')
        err.response = { data: { message: 'Yetkisiz' }, status: 401 }
        throw err
      }
    }
    return { data: {} }
  }
}

export const api = instance
