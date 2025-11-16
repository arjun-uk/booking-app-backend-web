import React, { createContext, useCallback, useContext, useState } from 'react'

type Toast = { id: number, message: string, type?: 'info'|'success'|'error' }
type ToastContextValue = { push: (t: Omit<Toast,'id'>) => void }

const ToastContext = createContext<ToastContextValue | null>(null)

export function useToast(){
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used inside ToastProvider')
  return ctx
}

export default function ToastProvider({ children }: React.PropsWithChildren){
  const [toasts, setToasts] = useState<Toast[]>([])
  const push = useCallback((t: Omit<Toast,'id'>) => {
    const id = Date.now() + Math.floor(Math.random()*1000)
    setToasts(s => [...s, { id, ...t }])
    setTimeout(() => setToasts(s => s.filter(x => x.id !== id)), 5000)
  }, [])

  return (
    <ToastContext.Provider value={{ push }}>
      {children}
      <div className="toast-root">
        {toasts.map(t => (
          <div key={t.id} className={`toast ${t.type||'info'}`}>{t.message}</div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}
