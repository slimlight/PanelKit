import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // Use '/' for Vercel and most hosts. Relative './' breaks React Router on Vercel.
  base: '/',
  plugins: [react()],
})
