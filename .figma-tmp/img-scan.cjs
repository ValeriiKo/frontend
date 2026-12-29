const fs = require("fs"), path = require("path");
function size(b) {
  if (b[0] === 0x89 && b[1] === 0x50) return [b.readUInt32BE(16), b.readUInt32BE(20)]
  if (b[0] === 0xff && b[1] === 0xd8) {
    let i = 2
    while (i < b.length) {
      if (b[i] !== 0xff) { i++; continue }
      const m = b[i+1]
      if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) return [b.readUInt16BE(i+7), b.readUInt16BE(i+5)]
      const len = b.readUInt16BE(i+2)
      if (!len) break
      i += 2 + len
    }
    return null
  }
  if (b.toString("ascii",0,4) === "RIFF") {
    const chunk = b.toString("ascii",12,16)
    if (chunk === "VP8X") return [1 + (b[24]|(b[25]<<8)|(b[26]<<16)), 1 + (b[27]|(b[28]<<8)|(b[29]<<16))]
    if (chunk === "VP8L") { const n = b.readUInt32LE(21); return [(n & 0x3FFF)+1, ((n>>14)&0x3FFF)+1] }
    if (chunk === "VP8 ") return [b.readUInt16LE(26)&0x3FFF, b.readUInt16LE(28)&0x3FFF]
  }
  return null
}
function walk(d, out=[]) { for (const e of fs.readdirSync(d,{withFileTypes:true})) { const p = path.join(d,e.name); if (e.isDirectory()) walk(p,out); else if (/\.(webp|jpe?g|png)$/i.test(e.name)) out.push(p) } return out }
let n = 0
for (const f of walk(process.argv[2])) {
  try {
    const st = fs.statSync(f); if (st.size < 15000) continue
    const b = fs.readFileSync(f); const s = size(b); if (!s) continue
    const r = s[0] / s[1]
    if (s[1] > s[0] && r > 0.55 && r < 0.78 && s[0] > 600) { n++; console.log(s[0]+"x"+s[1], "ratio="+r.toFixed(3), st.size, f) }
  } catch {}
}
console.log("found", n)
