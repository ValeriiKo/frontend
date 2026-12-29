const { init, callTool } = require('./figma-res.cjs')

;(async () => {
  await init()
  const res = await callTool('get_design_context', {
    fileKey: 'snCwtKubEtJnpQyuPnRGXu',
    nodeId: '0:0',
    clientLanguages: 'html,css,javascript',
    clientFrameworks: 'react',
  })
  const content = res?.result?.content || []
  const binary = content.filter((c) => c.type === 'resource_link' && /veronamed-logo|doctor-avdeeva/.test(c.uri))
  console.log(JSON.stringify(binary, null, 1))
  console.log('\n--- distinct link keys ---')
  const keys = new Set()
  for (const c of content) if (c.type === 'resource_link') keys.add(Object.keys(c).join(','))
  console.log([...keys].join('\n'))
})()
