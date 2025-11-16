import { Service } from '../../domain/entities/service'
import { api } from '../../services/httpClient'

export const servicesRepository = {
  async getAll(): Promise<Service[]> {
    const res: any = await api.get('/services')
    // normalize common API shapes: array or { data: [...] }
    if (Array.isArray(res)) return res as Service[]
    if (res && Array.isArray(res.data)) return res.data as Service[]
    // fall back to empty list
    return []
  }
}
