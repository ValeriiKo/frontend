import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'

const figmaHomeModuleId = '\0virtual:figma-home'

export default defineConfig({
  appType: 'mpa',
  plugins: [
    react(),
    {
      name: 'figma-home-content',
      enforce: 'pre',
      resolveId(id) {
        return id === 'virtual:figma-home' ? figmaHomeModuleId : null
      },
      load(id) {
        if (id !== figmaHomeModuleId) return null

        const source = fs.readFileSync(path.resolve('public/index.html'), 'utf8')
        const body = source.match(/<body[^>]*>([\s\S]*?)<\/body>/i)
        if (!body) throw new Error('Figma homepage is missing its body content.')

        return `export default ${JSON.stringify(body[1])}`
      },
      writeBundle(outputOptions, bundle) {
        const html = bundle['index.html']
        if (!html || html.type !== 'asset') return

        const outputDirectory = path.resolve(outputOptions.dir || 'dist')
        const outputFile = path.join(outputDirectory, 'index.html')
        fs.writeFileSync(outputFile, html.source)
      },
    },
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

