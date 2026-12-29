const { init, callTool, readResource } = require('./figma-res.cjs')

;(async () => {
  await init()
  const res = await callTool('get_design_context', {
    fileKey: 'snCwtKubEtJnpQyuPnRGXu',
    nodeId: '0:0',
    clientLanguages: 'html,css,javascript',
    clientFrameworks: 'react',
  })
  const imgs = (res?.result?.content || []).filter(
    (c) => c.type === 'resource_link' && c.mimeType && c.mimeType.startsWith('image/'),
  )
  console.log('IMAGE LINKS:', imgs.length)
  for (const c of imgs) console.log(c.uri, '|', c.name, '|', c.mimeType)
  const first = imgs[0]
  if (first) {
    const r = await readResource(first.uri)
    const c = r?.result?.contents?.[0] || {}
    console.log('\nREAD first =>', Object.keys(c).join(','), 'mime:', c.mimeType, 'blob len:', (c.blob || '').length, 'text len:', (c.text || '').length)
  }
})()
