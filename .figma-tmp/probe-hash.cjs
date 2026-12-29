const { init, callTool } = require('./figma-res.cjs')

;(async () => {
  await init()
  const res = await callTool('get_design_context', {
    fileKey: 'snCwtKubEtJnpQyuPnRGXu',
    nodeId: '0:0',
    clientLanguages: 'html,css,javascript',
    clientFrameworks: 'react',
  })
  for (const c of res?.result?.content || []) {
    if (c.type === 'text') {
      console.log('TEXT:', c.text)
      const hashes = c.text.match(/[a-f0-9]{16,}/g) || []
      console.log('HASHES:', hashes.slice(0, 20))
    }
    if (c.type === 'resource_link' && /image/.test(c.uri)) console.log('IMG LINK:', c.uri, c.mimeType)
  }
})()
