import { useState } from 'react'
import { useAuth } from '../services/auth-core.js'
import { useLocation } from 'react-router-dom'
import styles from './Login.module.css'   // <-- CSS Module

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState(null)
  const { login } = useAuth()
  const location = useLocation()
  const from = location.state?.from?.pathname || '/'

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      await login(username, password)
    } catch (err) {
      setError(err?.response?.data?.message || 'Giriş başarısız')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
  className={styles.page}
  style={{
    position: 'fixed',   // tüm ekranı kaplar
    inset: 0,            // top/right/bottom/left: 0
    display: 'grid',
    placeItems: 'center',
    padding: 24,         // kart nefes alsın
  }}
>
  <div className={styles.card}>
    
        <h1 className={styles.title}>Giriş Yap</h1>
        <p className={styles.subtitle}>
          Devam etmek için bilgilerini gir.
        </p>

        <form onSubmit={handleSubmit} className={styles.form}>
          <label className={styles.label}>
            Kullanıcı adı
            <input
              className={styles.input}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="admin"
              autoComplete="username"
              required
            />
          </label>

          <label className={styles.label}>
            Şifre
            <div className={styles.inputRow}>
              <input
                className={styles.input}
                type={showPass ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••"
                autoComplete="current-password"
                required
              />
              <button
                type="button"
                className={styles.eyeBtn}
                onClick={() => setShowPass(s => !s)}
                aria-label={showPass ? 'Şifreyi gizle' : 'Şifreyi göster'}
              >
                {showPass ? 'gizle' : 'göster'}
              </button>
            </div>
          </label>

          {error && <div className={styles.error}>{error}</div>}

          <button type="submit" className={styles.button} disabled={loading}>
            {loading ? 'Gönderiliyor…' : 'Giriş yap'}
          </button>

          <div className={styles.row}>
            <label>
              <input type="checkbox" /> Beni hatırla
            </label>
            <a className={styles.link} href="#" onClick={(e)=>e.preventDefault()}>
              Şifremi unuttum
            </a>
          </div>

          {from !== '/' && (
            <div style={{ marginTop: 6, fontSize: 12, color: '#6b7280' }}>
              Girişten sonra yönleneceğin sayfa: <code>{from}</code>
            </div>
          )}
        </form>
        return (
  <div style={{minHeight:'100svh', display:'flex', alignItems:'center', justifyContent:'center', padding:24}}>
    <div className={styles.card}>
      {/* form içeriği */}
    </div>
  </div>
)

      </div>
    </div>
  )
  
}
