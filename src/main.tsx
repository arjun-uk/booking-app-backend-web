import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './presentation/App2'
import './styles/index.css'
import ErrorBoundary from './presentation/ErrorBoundary'

// Global error handlers to help debugging in dev
if (typeof window !== 'undefined') {
  window.addEventListener('error', (e) => {
    // show in console; ErrorBoundary will also catch React render errors
    // eslint-disable-next-line no-console
    console.error('Global error', e.error || e.message)
  })
  window.addEventListener('unhandledrejection', (e) => {
    // eslint-disable-next-line no-console
    console.error('Unhandled promise rejection', e.reason)
  })
}

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ErrorBoundary>
  </React.StrictMode>
)
