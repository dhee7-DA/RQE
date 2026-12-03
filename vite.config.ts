import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'vendor-lucide',
              test: /node_modules[\\/]lucide-react/
            },
            {
              name: 'vendor-react',
              test: /node_modules[\\/](react|react-dom)[\\/]/
            },
            {
              name: 'vendor-motion',
              test: /node_modules[\\/](motion|framer-motion|motion-dom|motion-utils)[\\/]/
            },
            {
              name: 'vendor',
              test: /node_modules/
            }
          ]
        }
      }
    },
    chunkSizeWarningLimit: 1500
  }
})
