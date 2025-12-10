import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'https://tripapi.cphbusinessapps.dk', // Målet vi vil ramme
        changeOrigin: true,                            // Snyd med afsender-adressen
        secure: false,                                 // Accepter sikkerhedscertifikater
      }
    }
  }
})