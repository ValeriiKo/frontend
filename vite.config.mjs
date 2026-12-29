import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'

export default defineConfig({
  appType: 'mpa',
  plugins: [
    react(),
    {
      name: 'figma-make-static-routes',
      enforce: 'pre',
      apply: 'serve',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
            if (!req.url) return next()

            const url = new URL(req.url, 'http://localhost')
            const pathname = decodeURIComponent(url.pathname)
            if (pathname === '/' || /\.[a-z0-9]+$/i.test(pathname)) return next()

            const route = pathname.endsWith('/') ? pathname : `${pathname}/`
            const file = path.resolve(server.config.publicDir, `.${route}index.html`)
            if (!fs.existsSync(file)) return next()

            res.statusCode = 200
            res.setHeader('Content-Type', 'text/html; charset=utf-8')
            res.end(fs.readFileSync(file))
        })
      },
    },
  ],
})

