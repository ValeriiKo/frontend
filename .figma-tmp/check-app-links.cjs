const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "src-files", "public");
const routes = new Set()
for (const e of fs.readdirSync(ROOT, { withFileTypes: true })) {
  if (e.isDirectory()) {
    const idx = path.join(ROOT, e.name, "index.html")
    if (fs.existsSync(idx)) routes.add("/" + e.name + "/")
  }
}
function walk(dir, prefix = "") {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!e.isDirectory()) continue
    const p = path.join(dir, e.name)
    const idx = path.join(p, "index.html")
    if (fs.existsSync(idx)) routes.add("/" + (prefix + e.name) + "/")
    walk(p, prefix + e.name + "/")
  }
}
walk(ROOT)
const app = fs.readFileSync(path.join(__dirname, "..", "src", "App.jsx"), "utf8")
const hrefs = [...app.matchAll(/href="([^"]+)"/g)].map(m => m[1]).filter(h => h.startsWith("/"))
const missing = [...new Set(hrefs.filter(h => !routes.has(h.split("#")[0])))].sort()
console.log("routes:", routes.size, "hrefs:", new Set(hrefs).size)
console.log("MISSING IN DESIGN:", missing.length)
for (const m of missing) console.log(" ", m)
