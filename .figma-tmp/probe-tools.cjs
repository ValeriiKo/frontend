const { init, callTool } = require('./figma-res.cjs')

;(async () => {
  await init()
  // initialize again isn't needed for tools/list
  const toolsPayload = await callTool('list_tools_probe', {})
  console.log(JSON.stringify(toolsPayload).slice(0, 200))
})()
