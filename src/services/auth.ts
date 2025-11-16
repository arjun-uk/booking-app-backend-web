// Lightweight auth helper: stores access token and provides helpers
const TOKEN_KEY = 'access_token'

type Listener = (isAuth: boolean) => void
const listeners = new Set<Listener>()

export const auth = {
  setToken(token: string) {
    try { localStorage.setItem(TOKEN_KEY, token) } catch {}
    this.notify()
  },
  getToken(): string | null {
    try { return localStorage.getItem(TOKEN_KEY) } catch { return null }
  },
  clearToken() {
    try { localStorage.removeItem(TOKEN_KEY) } catch {}
    this.notify()
  },
  isAuthenticated(): boolean {
    return !!this.getToken()
  },
  subscribe(fn: Listener) {
    listeners.add(fn)
    return () => { listeners.delete(fn); }
  },
  notify() {
    const val = this.isAuthenticated()
    listeners.forEach(fn => {
      try { fn(val) } catch {}
    })
  }
}

export default auth
