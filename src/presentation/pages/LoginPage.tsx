import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { authRepository } from '../../data/repositories/authRepository'
import { auth } from '../../services/auth'

export default function LoginPage(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [status, setStatus] = useState<string | null>(null)
  const navigate = useNavigate()

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus(null)
    try {
      const res: any = await authRepository.login({ email, password })
      // handle common token shapes, including nested `data.access_token`
      const token = res?.accessToken || res?.token || res?.access_token || res?.data?.accessToken || res?.data?.access_token
      if (!token) {
        setStatus('Login succeeded but no token returned')
        return
      }
      auth.setToken(token)
      setStatus('Logged in')
      navigate('/bookings')
    } catch (err: any) {
      setStatus(String(err?.message || err))
    }
  }

  return (
    <section>
      <h2>Login</h2>
      <form onSubmit={submit} className="form">
        <label>
          Email
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} required />
        </label>
        <label>
          Password
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} required />
        </label>
        <div>
          <button type="submit">Login</button>
          {status && <span className="status">{status}</span>}
        </div>
      </form>
    </section>
  )
}
