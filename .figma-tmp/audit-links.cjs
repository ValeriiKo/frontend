const fs = require('fs')
const path = require('path')

const ROOT = path.join(__dirname, 'src-files', 'public')
const bad = []
const routes = new Set()
const pageFiles = {}

function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name)
    if (e.isDirectory()) walk(p)
    else if (e.name.endsWith('.html')) {
      const rel = path.relative(ROOT, p).replace(/\\/g, '/')
      let route = '/' + rel
      route = route.replace(/index\.html$/, '')
      routes.add(route)
      pageFiles[route] = p
    }
  }
}
walk(ROOT)

const internalLinks = new Map()
for (const [route, file] of Object.entries(pageFiles)) {
  const html = fs.readFileSync(file, 'utf8')
  const hrefs = [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1])
  for (const href of hrefs) {
    if (/^(https?:|mailto:|tel:|#|data:)/.test(href)) continue
    const clean = href.split('#')[0].split('?')[0]
    if (!clean) continue
    if (!internalLinks.has(clean)) internalLinks.set(clean, [])
    internalLinks.get(clean).push(route)
  }
}

const externalLinks = new Set()
for (const [route, file] of Object.entries(pageFiles)) {
  const html = fs.readFileSync(file, 'utf8')
  for (const m of html.matchAll(/href="(https?:[^"]+)"/g)) externalLinks.add(m[1])
}

console.log('PAGES (routes):', routes.size)
console.log('UNIQUE INTERNAL LINKS:', internalLinks.size)
console.log('\n=== INTERNAL LINKS WITHOUT PAGE ===')
let missingCount = 0
for (const [link, from] of [...internalLinks.entries()].sort()) {
  let ok = routes.has(link.endsWith('/') ? link : link + '/') || routes.has(link)
  if (!ok) {
    // check actual file on disk
    const cand1 = path.join(ROOT, link, 'index.html')
    const cand2 = path.join(ROOT, link)
    ok = fs.existsSync(cand1) || fs.existsSync(cand2)
  }
  if (!ok) {
    missingCount++
    console.log('MISS', link, '| from:', [...new Set(from)].slice(0, 4).join(', '))
  }
}
console.log('MISSING:', missingCount)

console.log('\n=== EXTERNAL LINKS ===')
for (const l of [...externalLinks].sort()) console.log(l)
