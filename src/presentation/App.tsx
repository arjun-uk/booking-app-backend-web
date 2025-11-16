import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import HomePage from './pages/HomePage'
import BookingsPage from './pages/BookingsPage'
import BookingFormPage from './pages/BookingFormPage'

export default function App() {
  return (
    <div className="app-root">
      <header className="site-header">
        <div className="container">
          <Link to="/" className="logo">Booking</Link>
          <nav>
            <Link to="/bookings">Bookings</Link>
            <Link to="/book">Book</Link>
          </nav>
        </div>
      </header>

      <main className="container main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/bookings" element={<BookingsPage />} />
          <Route path="/book" element={<BookingFormPage />} />
        </Routes>
      </main>

      <footer className="site-footer">
        <div className="container">© {new Date().getFullYear()} Booking Inc.</div>
      </footer>
    </div>
  )
}
