const { DatabaseSync } = require('node:sqlite')

const DB = 'C:/Users/valer/.local/share/bothub-code/opencode.db'
const ENDPOINT = 'https://mcp.figma.com/mcp'

function getToken() {
  const db = new DatabaseSync(DB, { readOnly: true })
  const row = db
    .prepare("select value from credential where label = 'figma' order by time_updated desc limit 1")
    .get()
  db.close()
  return JSON.parse(row.value).access
}

const headers = {
  Authorization: `Bearer ${getToken()}`,
  'Content-Type': 'application/json',
  Accept: 'application/json, text/event-stream',
  'MCP-Protocol-Version': '2025-06-18',
}

async function post(body) {
  const res = await fetch(ENDPOINT, { method: 'POST', headers, body: JSON.stringify(body) })
  const text = await res.text()
  if ((res.headers.get('content-type') || '').includes('text/event-stream')) {
    return text
      .split('\n')
      .filter((l) => l.startsWith('data:'))
      .map((l) => JSON.parse(l.slice(5).trim()))
  }
  return text.trim() ? [JSON.parse(text)] : []
}

async function init() {
  await post({
    jsonrpc: '2.0',
    id: 1,
    method: 'initialize',
    params: {
      protocolVersion: '2025-06-18',
      capabilities: {},
      clientInfo: { name: 'local-probe', version: '1.0' },
    },
  })
}

async function callTool(name, args) {
  const payloads = await post({ jsonrpc: '2.0', id: 2, method: 'tools/call', params: { name, arguments: args } })
  return payloads[0]
}

async function readResource(uri) {
  const payloads = await post({ jsonrpc: '2.0', id: 3, method: 'resources/read', params: { uri } })
  return payloads[0]
}

module.exports = { init, callTool, readResource }

if (require.main === module) {
  ;(async () => {
    await init()
    const fileKey = process.argv[2] || 'snCwtKubEtJnpQyuPnRGXu'
    const res = await callTool('get_design_context', {
      fileKey,
      nodeId: '0:0',
      clientLanguages: 'html,css,javascript',
      clientFrameworks: 'react',
    })
    for (const c of res?.result?.content || []) {
      if (c.type === 'resource_link') console.log(c.uri, '|', c.mimeType || '')
      else if (c.type === 'text') console.log('[text]', c.text.slice(0, 300))
    }
  })().catch((e) => {
    console.error(e)
    process.exit(1)
  })
}
