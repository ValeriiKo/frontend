const fs = require("fs"), path = require("path");
function webpSize(b){
  if (b.toString("ascii",0,4) !== "RIFF") return null
  const chunk = b.toString("ascii",12,16)
  if (chunk === "VP8X") { return [1 + (b[24]|(b[25]<<8)|(b[26]<<16)), 1 + (b[27]|(b[28]<<8)|(b[29]<<16))] }
  if (chunk === "VP8L") { const n = b.readUInt32LE(21); return [(n & 0x3FFF)+1, ((n>>14)&0x3FFF)+1] }
  if (chunk === "VP8 ") { return [b.readUInt16LE(26)&0x3FFF, b.readUInt16LE(28)&0x3FFF] }
  return null
}
function walk(d, out=[]) { for (const e of fs.readdirSync(d,{withFileTypes:true})) { const p = path.join(d,e.name); if (e.isDirectory()) walk(p,out); else if (e.name.toLowerCase().endsWith(".webp")) out.push(p) } return out }
for (const f of walk(process.argv[2])) { try { const b = fs.readFileSync(f); const s = webpSize(b); if (s && s[1] > s[0] && b.length > 20000) console.log(s[0]+"x"+s[1], b.length, f) } catch {} }
