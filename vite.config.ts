import { defineConfig } from 'vite'

export default defineConfig(async () => {
  // Load ESM-only plugins via dynamic import to avoid CJS/ESM interop issues
  const react = (await import('@vitejs/plugin-react')).default

  return {
    plugins: [react()],
    server: { port: 5173 }
  }
})
