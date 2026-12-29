const { init, readResource } = require('./figma-res.cjs')

const PREFIX = 'file://figma/make/source/snCwtKubEtJnpQyuPnRGXu/veronamed-figma-make-source/'

;(async () => {
  await init()
  for (const f of ['public/assets/veronamed-logo.png', 'public/assets/doctor-avdeeva.webp']) {
    const r = await readResource(PREFIX + f)
    console.log('=====', f, '=====')
    const c = r?.result?.contents?.[0] || {}
    console.log('keys:', Object.keys(c).join(','))
    console.log('mime:', c.mimeType, 'textLen:', (c.text || '').length, 'blobLen:', (c.blob || '').length)
    console.log('meta:', JSON.stringify(r?.result?._meta || null))
    console.log('preview:', (c.text || '').slice(0, 200))
  }
})().catch((e) => {
  console.error(e)
  process.exit(1)
})
