const { init, readResource } = require('./figma-res.cjs')
const { DatabaseSync } = require('node:sqlite')

const DB = 'C:/Users/valer/.local/share/bothub-code/opencode.db'
const ENDPOINT = 'https://mcp.figma.com/mcp'

function token() {
  const db = new DatabaseSync(DB, { readOnly: true })
  const row = db.prepare("select value from credential where label = 'figma' order by time_updated desc limit 1").get()
  db.close()
  return JSON.parse(row.value).access
}

const headers = {
  Authorization: `Bearer ${token()}`,
  'Content-Type': 'application/json',
  Accept: 'application/json, text/event-stream',
  'MCP-Protocol-Version': '2025-06-18',
}

async function call(name, args) {
  const body = { jsonrpc: '2.0', id: 9, method: 'tools/call', params: { name, arguments: args } }
  const res = await fetch(ENDPOINT, { method: 'POST', headers, body: JSON.stringify(body) })
  const text = await res.text()
  const payloads = (res.headers.get('content-type') || '').includes('text/event-stream')
    ? text.split('\n').filter((l) => l.startsWith('data:')).map((l) => JSON.parse(l.slice(5).trim()))
    : text.trim() ? [JSON.parse(text)] : []
  return payloads[0]
}

;(async () => {
  const toolsPayload = await fetch(ENDPOINT, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      jsonrpc: '2.0',
      id: 1,
      method: 'initialize',
      params: { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'p', version: '1' } },
    }),
  }).then((r) => r.text())
  const toolsRes = await fetch(ENDPOINT, {
    method: 'POST',
    headers,
    body: JSON.stringify({ jsonrpc: '2.0', id: 2, method: 'tools/list', params: {} }),
  }).then((r) => r.text())
  const parsed = toolsRes
    .split('\n')
    .filter((l) => l.startsWith('data:'))
    .map((l) => JSON.parse(l.slice(5).trim()))
  const tools =
    parsed[0]?.result?.tools ||
    (toolsRes.trim().startsWith('{') ? JSON.parse(toolsRes).result.tools : [])
  const t = tools.find((x) => x.name === 'download_assets')
  console.log('download_assets schema:')
  console.log(JSON.stringify(t?.inputSchema || {}, null, 1).slice(0, 4000))
})().catch((e) => {
  console.error(e)
  process.exit(1)
})
