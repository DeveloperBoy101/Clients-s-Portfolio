import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  server: {
    fs: {
      allow: [
        // project root
        path.resolve(__dirname),
        // slick fonts ka folder
        path.resolve(__dirname, 'node_modules/slick-carousel/slick/fonts')
      ]
    }
  },
})
