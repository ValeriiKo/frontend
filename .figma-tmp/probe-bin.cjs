const { DatabaseSync } = require('node:sqlite')
const DB = 'C:/Users/valer/.local/share/bothub-code/opencode.db'
const ENDPOINT = 'https://mcp.figma.com/mcp'

function token() {
  const db = new DatabaseSync(DB, { readOnly: true })
  const row = db.prepare("select value from credential where label = 'figma' order by time_updated desc limit 1").get()
  db.close()
  return JSON.parse(row.value).access
}

async function rpc(body, accept = 'application/json, text/event-stream') {
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token()}`,
      'Content-Type': 'application/json',
      Accept: accept,
      'MCP-Protocol-Version': '2025-06-18',
    },
    body: JSON.stringify(body),
  })
  const text = await res.text()
  const ct = res.headers.get('content-type') || ''
  if (ct.includes('text/event-stream')) {
    return text.split('\n').filter((l) => l.startsWith('data:')).map((l) => JSON.parse(l.slice(5).trim()))
  }
  return text.trim() ? [JSON.parse(text)] : []
}

const PREFIX = 'file://figma/make/source/snCwtKubEtJnpQyuPnRGXu/veronamed-figma-make-source/'

;(async () => {
  await rpc({
    jsonrpc: '2.0',
    id: 1,
    method: 'initialize',
    params: { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'p', version: '1' } },
  })

  const variants = [
    PREFIX + 'public/assets/veronamed-logo.png',
    PREFIX + 'static/assets/veronamed-logo.png',
    PREFIX + 'public/assets/veronamed-logo.png?raw=1',
  ]
  for (const uri of variants) {
    const r = await rpc({ jsonrpc: '2.0', id: 2, method: 'resources/read', params: { uri } })
    const c = r?.[0]?.result?.contents?.[0] || {}
    console.log(uri.slice(-50), '=> mime:', c.mimeType, 'text:', (c.text || '').length, 'blob:', (c.blob || '').length, 'err:', !!r?.[0]?.result?._meta)
  }

  // list resource templates
  const tmpl = await rpc({ jsonrpc: '2.0', id: 3, method: 'resources/templates/list', params: {} })
  console.log('\nTEMPLATES:')
  console.log(JSON.stringify(tmpl?.[0]?.result?.resourceTemplates || tmpl, null, 1).slice(0, 2000))

  // search for tools that read make files
  const tools = await rpc({ jsonrpc: '2.0', id: 4, method: 'tools/list', params: {} })
  const list = tools?.[0]?.result?.tools || []
  console.log('\nTOOLS mentioning make/file/read:')
  for (const t of list) {
    const d = (t.description || '').toLowerCase()
    if (/make|workspace file|read.*file|file.*read/.test(t.name + ' ' + d)) console.log('-', t.name)
  }
})()
