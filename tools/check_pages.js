// Checks every page's wiring: local script and stylesheet paths must exist on disk, and a page that loads
// the family sync (js/family-sync.js) must load the database settings (js/config.js) first.
// A page without the config gives "no database settings" at sign-in (found 2026-12-14).
// Run: node tools/check_pages.js   (exit 1 on any problem)
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const SKIP = /(^|\/)(archive|\.claude|node_modules|\.git)\//;

function htmlFiles(dir, out) {
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    const rel = path.relative(root, full).split(path.sep).join("/");
    if (SKIP.test(rel + "/")) continue;
    const st = fs.statSync(full);
    if (st.isDirectory()) htmlFiles(full, out);
    else if (name.endsWith(".html")) out.push(rel);
  }
  return out;
}

const problems = [];
const pages = htmlFiles(root, []);

for (const page of pages) {
  const text = fs.readFileSync(path.join(root, page), "utf8");
  const pageDir = path.dirname(page);
  // Local script and stylesheet references, in document order.
  const refs = [];
  const re = /<(script|link)\b[^>]*?\b(?:src|href)="([^"]+)"[^>]*>/g;
  let m;
  while ((m = re.exec(text))) {
    const url = m[2];
    if (/^(https?:|\/\/|data:|mailto:|#)/.test(url)) continue;
    if (m[1] === "link" && !/rel="stylesheet"/.test(m[0])) continue;
    const clean = url.split("#")[0].split("?")[0];
    if (!clean) continue;
    refs.push(clean);
  }
  for (const r of refs) {
    const target = path.normalize(path.join(root, pageDir, r));
    if (!fs.existsSync(target)) problems.push(`${page}: missing file ${r}`);
  }
  const idxSync = refs.findIndex(r => /(^|\/)js\/family-sync\.js$/.test(r));
  if (idxSync !== -1) {
    const idxConfig = refs.findIndex(r => /(^|\/)js\/config\.js$/.test(r));
    if (idxConfig === -1 || idxConfig > idxSync) problems.push(`${page}: js/config.js must load before js/family-sync.js`);
  }
}

if (problems.length) {
  console.log(`❌ page wiring: ${problems.length} problem(s)`);
  problems.forEach(p => console.log("  " + p));
  process.exit(1);
}
console.log(`✅ page wiring: ${pages.length} pages, script and style paths exist, database settings load first`);
