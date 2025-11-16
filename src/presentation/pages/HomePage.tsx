import React from 'react'

export default function HomePage() {
  return (
    <section>
      <h1>Welcome to Booking</h1>
      <p>Responsive booking web app built with Clean Architecture.</p>
      <div className="hero-cards">
        <div className="card">Find & book services</div>
        <div className="card">Manage bookings</div>
        <div className="card">Mobile-friendly UI</div>
      </div>
    </section>
  )
}
