import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],
  build: {
    outDir: '../video_processing/camera_backend/dist',
    emptyOutDir: true,
  },
  server: {
    host: '127.0.0.1',
    proxy: {
      // ── Python face-recognition server (direct) ───────────────────────────
      '/data':      'http://127.0.0.1:5001',
      '/health':    'http://127.0.0.1:5001',
      '/face_crop': 'http://127.0.0.1:5001',
      // /live in the frontend maps to /video_feed on the Python server
      '/live': {
        target:  'http://127.0.0.1:5001',
        rewrite: () => '/video_feed'
      },

      // ── Node Express server (port 8080) ───────────────────────────────────
      // Face database CRUD + Gemini AI analysis + single-frame snapshot
      '/face_db':        'http://127.0.0.1:8080',
      '/snapshot':       'http://127.0.0.1:8080',
      '/gemini':         'http://127.0.0.1:8080',
      '/suspicious-activities': 'http://127.0.0.1:8080',
      '/activity-summary': 'http://127.0.0.1:8080',
    }
  }
})
