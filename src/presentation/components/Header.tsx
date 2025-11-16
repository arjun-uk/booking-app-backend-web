import React from 'react'
import { Link } from 'react-router-dom'

export default function Header(){
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="logo">Booking<span className="logo-dot">.</span></Link>
        <nav className="main-nav">
          <Link to="/bookings">Bookings</Link>
          <Link to="/book">Book</Link>
          <Link to="/payments">Payments</Link>
        </nav>
      </div>
    </header>
  )
}
