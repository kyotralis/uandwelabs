import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { fileURLToPath, URL } from 'node:url'

const TTS_ALLOWED_LANGS = {
  en: 'en-IN',
  hi: 'hi',
  ta: 'ta',
  kn: 'kn',
  te: 'te',
  ml: 'ml',
}

function localTtsDevPlugin() {
  return {
    name: 'local-tts-dev-plugin',
    configureServer(server) {
      server.middlewares.use('/api/tts', async (req, res) => {
        try {
          const urlObj = new URL(req.url || '/', 'http://localhost')
          const rawLang = (urlObj.searchParams.get('lang') || 'en').toLowerCase().split('-')[0]
          const tl = TTS_ALLOWED_LANGS[rawLang]
          const text = (urlObj.searchParams.get('text') || '').trim()

          if (!tl || !text || text.length > 350) {
            res.statusCode = 400
            res.end('Invalid TTS request')
            return
          }

          const urls = [
            `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${encodeURIComponent(tl)}&q=${encodeURIComponent(text)}`,
            `https://translate.googleapis.com/translate_tts?ie=UTF-8&client=gtx&tl=${encodeURIComponent(tl)}&q=${encodeURIComponent(text)}`,
          ]

          for (const ttsUrl of urls) {
            try {
              const upstream = await fetch(ttsUrl, {
                headers: {
                  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
                  Accept: 'audio/mpeg, audio/*;q=0.9, */*;q=0.8',
                  Referer: 'https://translate.google.com/',
                },
              })
              if (upstream.ok) {
                const buf = Buffer.from(await upstream.arrayBuffer())
                if (buf.byteLength > 256) {
                  res.statusCode = 200
                  res.setHeader('Content-Type', 'audio/mpeg')
                  res.setHeader('Cache-Control', 'public, max-age=86400')
                  res.end(buf)
                  return
                }
              }
            } catch {
              // try next upstream endpoint
            }
          }

          res.statusCode = 502
          res.end('TTS unavailable')
        } catch {
          res.statusCode = 500
          res.end('TTS error')
        }
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    tailwindcss(),
    react(),
    localTtsDevPlugin(),
  ],  
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    port: 5174,
    strictPort: true,
    headers: {
      'Cross-Origin-Opener-Policy': 'unsafe-none',
    },
    proxy: {
      '/api': {
        target: 'http://localhost:5001',
        changeOrigin: true,
      },
    },
  },
  build: {
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('three')) {
              return 'vendor-three'
            }
            if (id.includes('framer-motion')) {
              return 'vendor-framer'
            }
            if (id.includes('lucide-react')) {
              return 'vendor-icons'
            }
            if (id.includes('react') || id.includes('react-dom') || id.includes('scheduler')) {
              return 'vendor-react'
            }
          }
        },
      },
    },
  },
})

