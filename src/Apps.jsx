// App.jsx
import { Routes, Route, Navigate, Link, useLocation } from 'react-router-dom'
import Login from './pages/Login.jsx'
import Dashboard from './pages/Dashboard.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import { useAuth } from './services/auth-core.js'

export default function App() {
  const { user, logout } = useAuth()
  const location = useLocation()
  const isLogin = location.pathname === '/login'   // <-- login sayfası mı?

  return (
    <div style={{ fontFamily: 'system-ui', padding: isLogin ? 0 : 16 }}>
      {!isLogin && (                                   // <-- login’de header yok
        <header style={{ display:'flex', justifyContent:'space-between', marginBottom:16 }}>
          <Link to="/" style={{ fontWeight: 700 }}>MyApp</Link>
          <nav>
            {user ? (
              <>
                <span style={{ marginRight: 8 }}>Merhaba, {user.username}</span>
                <button
  onClick={logout}
  className="text-red-600 hover:text-red-700 font-semibold focus:outline-none focus:ring-2 focus:ring-red-400 rounded"
>
  Çıkış
</button>

              </>
            ) : (
              <Link to="/login">Giriş</Link>
            )}
          </nav>
        </header>
      )}

      <Routes>
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}
