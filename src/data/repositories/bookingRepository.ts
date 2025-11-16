import { Booking } from '../../domain/entities/booking'
import { api } from '../../services/httpClient'

export type CreateBookingPayload = {
  provider_id: number
  service_id: number
  start_time: string
  end_time: string
  notes?: string
  price: number
}

export const bookingRepository = {
  async getAll(): Promise<Booking[]> {
    const res: any = await api.get('/bookings')
    if (Array.isArray(res)) return res as Booking[]
    if (res && Array.isArray(res.data)) return res.data as Booking[]
    return []
  },

  async create(payload: CreateBookingPayload): Promise<any> {
    const res = await api.post('/bookings', payload)
    return res
  }
}
