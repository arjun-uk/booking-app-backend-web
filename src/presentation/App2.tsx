import React, { useEffect, useState } from 'react'
import { Routes, Route, Link, useNavigate } from 'react-router-dom'
import HomePage from './pages/HomePage'
import BookingsPage from './pages/BookingsPage'
import BookingFormPage from './pages/BookingFormPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import { auth } from '../services/auth'
import Header from './components/Header'
import Footer from './components/Footer'
import ToastProvider from './components/ToastProvider'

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
    <ToastProvider>
      <div className="app-root">
        <Header />

        <main className="container main">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/bookings" element={<BookingsPage />} />
            <Route path="/book" element={<BookingFormPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </ToastProvider>
  )
}
