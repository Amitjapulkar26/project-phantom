import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: './',
  plugins: [react(), VitePWA({
    registerType: 'autoUpdate',
    includeAssets: ['phantom.svg', 'phantom-192.png', 'phantom-512.png'],
    manifest: {
      name: 'Project Phantom', short_name: 'Phantom', description: 'Your personal life operating system',
      theme_color: '#0b0c0e', background_color: '#0b0c0e', display: 'standalone', start_url: './',
      icons: [{ src: 'phantom-192.png', sizes: '192x192', type: 'image/png' }, { src: 'phantom-512.png', sizes: '512x512', type: 'image/png' }, { src: 'phantom.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any maskable' }]
    }
  })]
})
