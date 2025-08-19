import { useAuth } from '../services/auth-core.js'
import { api } from '../services/api.js'
import { useEffect, useState } from 'react'

export default function Dashboard() {
  const { user } = useAuth()
  const [data, setData] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    api.get('/me')
      .then(res => setData(res.data))
      .catch(err => setError(err?.response?.data?.message || 'Hata'))
  }, [])

  return (
    <div>
      <h2>Dashboard</h2>
      <p>Hoş geldin, {user?.username}!</p>

      {error && <p style={{ color:'red' }}>{error}</p>}

      {data ? (
        <pre>{JSON.stringify(data, null, 2)}</pre>
      ) : (
        <p>Veriler yükleniyor...</p>
      )}
    </div>
  )
}
