import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [tailwindcss(),react()],
  server: {
    headers: {
      'Content-Security-Policy': [
        "script-src 'self' 'unsafe-inline' 'unsafe-eval';",
        "worker-src 'self' ws: blob:;",
        "connect-src 'self' blob:;"
      ].join('; ')
    }
  }
})
