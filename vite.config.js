import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import garage from './src/garage/server.js'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), garage()],
})
