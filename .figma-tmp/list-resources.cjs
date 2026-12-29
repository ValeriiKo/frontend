const { DatabaseSync } = require('node:sqlite')
const DB = 'C:/Users/valer/.local/share/bothub-code/opencode.db'
const ENDPOINT = 'https://mcp.figma.com/mcp'
function token() {
  const db = new DatabaseSync(DB, { readOnly: true })
  const v = db.prepare("select value from credential where label='figma' order by time_updated desc limit 1").get().value
  db.close()
  return JSON.parse(v).access
}
async function rpc(body) {
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token()}`,
      'Content-Type': 'application/json',
      Accept: 'application/json, text/event-stream',
      'MCP-Protocol-Version': '2025-06-18',
    },
    body: JSON.stringify(body),
  })
  const text = await res.text()
  if ((res.headers.get('content-type') || '').includes('text/event-stream')) {
    return text.split('\n').filter(l => l.startsWith('data:')).map(l => JSON.parse(l.slice(5).trim()))
  }
  return text.trim() ? [JSON.parse(text)] : []
}
;(async () => {
  await rpc({ jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'p', version: '1' } } })
  const r = await rpc({ jsonrpc: '2.0', id: 2, method: 'resources/list', params: {} })
  const list = r[0]?.result?.resources || []
  console.log('TOTAL RESOURCES:', list.length)
  const imgs = list.filter(x => /image|assets/.test(x.uri) || /image\//.test(x.mimeType || ''))
  console.log('IMAGE-LIKE:', imgs.length)
  for (const x of imgs.slice(0, 80)) console.log(x.uri, '|', x.name || '', '|', x.mimeType || '')
  console.log('CURSOR:', r[0]?.result?.nextCursor)
})()
