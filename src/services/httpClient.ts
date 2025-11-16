import { auth } from './auth'

type HttpMethod = 'GET'|'POST'|'PUT'|'DELETE'

const API_BASE = import.meta.env.VITE_API_BASE || 'https://api-booking.com/api'

async function request(path: string, method: HttpMethod = 'GET', body?: any){
  const headers: Record<string,string> = { 'Content-Type': 'application/json' }
  const token = auth.getToken()
  if (token) headers['Authorization'] = `Bearer ${token}`

  const res = await fetch(API_BASE + path, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined
  })

  // If the server redirected (common when backend redirects to login page),
  // surface a clear error including the final URL so callers can debug.
  if (res.redirected) {
    const text = await res.text().catch(() => '')
    throw new Error(`Request was redirected to ${res.url}. Response: ${text || res.statusText}`)
  }

  if (res.status === 401) {
    // Unauthorized — surface a typed error so UI can react (e.g., send to login)
    throw new Error('Unauthorized (401)')
  }

  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(text || res.statusText || `HTTP ${res.status}`)
  }

  const contentType = res.headers.get('content-type')
  // If we receive HTML (often a login page after a redirect), raise a clear error
  if (contentType && contentType.includes('text/html')) {
    const text = await res.text().catch(() => '')
    throw new Error(`Unexpected HTML response (likely redirect). URL: ${res.url} Body: ${text.slice(0,200)}`)
  }

  if (contentType && contentType.includes('application/json')) return res.json()
  return res.text()
}

export const api = {
  get: (path: string) => request(path, 'GET'),
  post: (path: string, body: any) => request(path, 'POST', body),
  put: (path: string, body: any) => request(path, 'PUT', body),
  delete: (path: string) => request(path, 'DELETE')
}
