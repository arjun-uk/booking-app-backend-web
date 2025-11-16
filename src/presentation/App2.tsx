import React, { useEffect, useState } from 'react'
import { Routes, Route, Link, useNavigate } from 'react-router-dom'
import HomePage from './pages/HomePage'
import BookingsPage from './pages/BookingsPage'
import BookingFormPage from './pages/BookingFormPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import { auth } from '../services/auth'

export default function App() {
  const [isAuth, setIsAuth] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    setIsAuth(auth.isAuthenticated())
    const unsub = auth.subscribe(v => setIsAuth(v))
    return unsub
  }, [])

  const logout = () => {
    auth.clearToken()
    navigate('/login')
  }

  return (
    <div className="app-root">
      <header className="site-header">
        <div className="container">
          <Link to="/" className="logo">Booking</Link>
          <nav>
            {isAuth ? (
              <>
                <Link to="/bookings">Bookings</Link>
                <Link to="/book">Book</Link>
                <button onClick={logout} style={{marginLeft:12}}>Logout</button>
              </>
            ) : (
              <>
                <Link to="/login">Login</Link>
                <Link to="/register">Register</Link>
              </>
            )}
          </nav>
        </div>
      </header>

      <main className="container main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/bookings" element={<BookingsPage />} />
          <Route path="/book" element={<BookingFormPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Routes>
      </main>

      <footer className="site-footer">
        <div className="container">© {new Date().getFullYear()} Booking Inc.</div>
      </footer>
    </div>
  )
}
