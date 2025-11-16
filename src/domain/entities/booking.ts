export type Booking = {
  id: number
  booking_code?: string
  user_id?: number
  service_provider_id?: number
  service_id?: number
  start_time?: string
  end_time?: string
  status?: string
  notes?: string
  price?: string | number
  created_at?: string
  updated_at?: string
}
