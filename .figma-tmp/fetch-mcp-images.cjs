const { init, readResource } = require('./figma-res.cjs')
const fs = require('fs')

const hashes = [
  '12513cd04b268ddd40f262934922939f1612d2ab',
  '4703137f730ef8010aaf470685779ce3d6563209',
  'ae37962fed0f83a37f39e261861be0626fbb0ce2',
  'eebea5e714622b272e165fa4c2a24abe90e22664',
]

;(async () => {
  await init()
  fs.mkdirSync('mcp-images', { recursive: true })
  for (const h of hashes) {
    const r = await readResource(`file://figma/make/image/snCwtKubEtJnpQyuPnRGXu/${h}.png`)
    const c = r?.result?.contents?.[0] || {}
    if (c.blob) {
      fs.writeFileSync(`mcp-images/${h}.png`, Buffer.from(c.blob, 'base64'))
      console.log('saved', h, c.blob.length)
    } else console.log('no blob for', h)
  }
})()
