import React, { useEffect, useState } from 'react'
import { Booking } from '../../domain/entities/booking'
import { bookingRepository } from '../../data/repositories/bookingRepository'

export default function BookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setLoading(true)
    bookingRepository.getAll()
      .then(b => setBookings(b))
      .catch(err => setError(String(err)))
      .finally(() => setLoading(false))
  }, [])

  return (
    <section>
      <h2>Your Bookings</h2>
      {loading && <p>Loading…</p>}
      {error && (
        <div>
          <p className="error">{error}</p>
          <pre style={{whiteSpace:'pre-wrap',color:'#b91c1c'}}>{String(error)}</pre>
        </div>
      )}
      {!loading && bookings.length === 0 && <p>No bookings yet.</p>}
      <ul className="booking-list">
        {(Array.isArray(bookings) ? bookings : []).map(b => (
          <li key={b.id} className="booking-item">
            <div className="booking-title">{b.booking_code || `#${b.id}`}</div>
            <div className="booking-meta">{b.start_time ? new Date(b.start_time).toLocaleString() : ''} • {b.status}</div>
            {b.notes && <div className="booking-notes">{b.notes}</div>}
            {b.price && <div className="booking-price">${b.price}</div>}
          </li>
        ))}
      </ul>
    </section>
  )
}
