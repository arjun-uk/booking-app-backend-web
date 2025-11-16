import { api } from '../../services/httpClient'

export type CreatePaymentPayload = {
  booking_id: number
  amount: number
  method: string
  details?: any
}

export const paymentsRepository = {
  async create(payload: CreatePaymentPayload){
    const res = await api.post('/payments', payload)
    return res
  }
}
