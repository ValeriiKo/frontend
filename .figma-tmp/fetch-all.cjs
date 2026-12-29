const { init, callTool, readResource } = require('./figma-res.cjs')
const fs = require('fs')
const path = require('path')

const FILE_KEY = 'snCwtKubEtJnpQyuPnRGXu'
const PREFIX = `file://figma/make/source/${FILE_KEY}/veronamed-figma-make-source/`
const OUT = path.join(__dirname, 'src-files')

async function getSourceList() {
  const res = await callTool('get_design_context', {
    fileKey: FILE_KEY,
    nodeId: '0:0',
    clientLanguages: 'html,css,javascript',
    clientFrameworks: 'react',
  })
  const links = []
  for (const c of res?.result?.content || []) {
    if (c.type === 'resource_link' && c.uri.startsWith(PREFIX)) {
      links.push(c.uri.slice(PREFIX.length))
    }
  }
  return links
}

async function main() {
  await init()
  const files = await getSourceList()
  console.log('TOTAL LINKS:', files.length)

  const textFiles = files.filter(
    (f) =>
      !/node_modules|^\.astro\/|^dist\/|^static\/assets\/.*\.(png|jpg|jpeg|webp|woff2|ttf)$/i.test(f) &&
      /\.(html|css|js|json|md|mjs|txt|ts|astro)$/i.test(f),
  )
  console.log('TEXT FILES:', textFiles.length)

  fs.mkdirSync(OUT, { recursive: true })
  let ok = 0
  let failed = 0
  for (const f of textFiles) {
    try {
      const r = await readResource(PREFIX + f)
      const c = r?.result?.contents?.[0]
      if (!c || r?.result?._meta?.figmaComResourceRequestError || (c.mimeType === 'text/plain' && /not found/i.test(c.text || ''))) {
        failed++
        continue
      }
      const out = path.join(OUT, f)
      fs.mkdirSync(path.dirname(out), { recursive: true })
      fs.writeFileSync(out, c.text || '', 'utf8')
      ok++
    } catch (e) {
      failed++
    }
  }
  console.log('WRITTEN:', ok, 'FAILED:', failed)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
