import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [react()],
    server: {
        port: process.env.VITE_API_URL,
        proxy: {
            '/api': {
                target: 'https://farmassistapi-wjks.onrender.com',
                changeOrigin: true
            }
        }
    }
})
