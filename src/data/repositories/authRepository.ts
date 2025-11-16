import { api } from '../../services/httpClient'

export const authRepository = {
  async login(payload: { email: string; password: string }){
    // expects response with token e.g. { accessToken: '...' } or { token: '...' }
    const res = await api.post('/auth/login', payload)
    return res
  },

  async register(payload: { name?: string; email: string; password: string }){
    const res = await api.post('/auth/register', payload)
    return res
  }
}
