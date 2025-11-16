import React, { useEffect, useState } from 'react'
import { bookingRepository } from '../../data/repositories/bookingRepository'
import { useToast } from '../components/ToastProvider'
import { servicesRepository } from '../../data/repositories/servicesRepository'
import { Service } from '../../domain/entities/service'

function formatForApi(dtLocal: string) {
  // input from <input type="datetime-local" /> is like '2025-12-20T14:00'
  // API expects 'YYYY-MM-DD HH:MM:SS'
  if (!dtLocal) return ''
  const s = dtLocal.replace('T', ' ')
  // ensure seconds
  return s.length === 16 ? `${s}:00` : s
}

export default function BookingFormPage(){
  // debug mount
  console.log('BookingFormPage mounted')
  const [services, setServices] = useState<Service[]>([])
  const [serviceId, setServiceId] = useState<number | null>(null)
  const [providerId, setProviderId] = useState<number | null>(null)
  const [startTime, setStartTime] = useState('')
  const [endTime, setEndTime] = useState('')
  const [notes, setNotes] = useState('')
  const [price, setPrice] = useState<number | ''>('')
  const [status, setStatus] = useState<string | null>(null)
  const [errorDetail, setErrorDetail] = useState<string | null>(null)

  useEffect(() => {
    let mounted = true
    servicesRepository.getAll()
      .then(list => { if (mounted) setServices(list) })
      .catch(err => console.error('Failed loading services', err))
    return () => { mounted = false }
  }, [])

  useEffect(() => {
    // when service changes, set provider if available
    if (!serviceId) return
    const s = services.find(x => x.id === serviceId)
    if (s && s.provider_id) setProviderId(s.provider_id)
  }, [serviceId, services])

  const toast = useToast()

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus(null)
    setErrorDetail(null)

    if (!serviceId || !providerId || !startTime || !endTime || price === '') {
      setStatus('Please fill required fields')
      return
    }

    const payload = {
      provider_id: providerId,
      service_id: serviceId,
      start_time: formatForApi(startTime),
      end_time: formatForApi(endTime),
      notes: notes || undefined,
      price: Number(price)
    }

    try {
      await bookingRepository.create(payload)
      setStatus('Booking created')
      toast.push({ type: 'success', message: 'Booking created successfully' })
      // reset
      setServiceId(null)
      setProviderId(null)
      setStartTime('')
      setEndTime('')
      setNotes('')
      setPrice('')
    } catch (err: any) {
      const message = err?.message || String(err)
      setStatus('Error creating booking')
      setErrorDetail(message)
      toast.push({ type: 'error', message: message })
      console.error('Create booking error:', err)
    }
  }

  return (
    <section>
      <h2>Create Booking</h2>
      <form onSubmit={submit} className="form">
        <label>
          Service
          <select value={serviceId ?? ''} onChange={e => setServiceId(Number(e.target.value) || null)} required>
            <option value="">Select a service</option>
            {(Array.isArray(services) ? services : []).map(s => (
              <option key={s.id} value={s.id}>{s.name}{s.price ? ` — $${s.price}` : ''}</option>
            ))}
          </select>
        </label>

        <label>
          Provider ID (auto-set from service when available)
          <input value={providerId ?? ''} onChange={e => setProviderId(Number(e.target.value) || null)} />
        </label>

        <label>
          Start time
          <input type="datetime-local" value={startTime} onChange={e => setStartTime(e.target.value)} required />
        </label>

        <label>
          End time
          <input type="datetime-local" value={endTime} onChange={e => setEndTime(e.target.value)} required />
        </label>

        <label>
          Notes
          <input value={notes} onChange={e => setNotes(e.target.value)} />
        </label>

        <label>
          Price
          <input type="number" value={price as any} onChange={e => setPrice(e.target.value === '' ? '' : Number(e.target.value))} required />
        </label>

        <div>
          <button type="submit">Create</button>
          {status && <span className="status">{status}</span>}
        </div>
        {errorDetail && (
          <pre style={{whiteSpace:'pre-wrap',marginTop:12,color:'#b91c1c'}}>{errorDetail}</pre>
        )}
      </form>
    </section>
  )
}
