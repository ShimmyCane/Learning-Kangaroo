// Runs after each file edit (see .claude/settings.json). Picks the checks that cover the file that changed,
// so a mistake shows up at once, not at the commit. Exit 2 sends the failure back to Claude; exit 0 is quiet.
// Reads the hook's JSON on stdin: { tool_input: { file_path } }.
const { execFileSync } = require("child_process");
const path = require("path");

const root = path.join(__dirname, "..");
let file = "";
try {
  const input = JSON.parse(require("fs").readFileSync(0, "utf8") || "{}");
  file = String((input.tool_input && (input.tool_input.file_path || input.tool_input.path)) || "");
} catch (e) { process.exit(0); }
const rel = path.relative(root, path.resolve(root, file)).split(path.sep).join("/");
if (!rel || rel.startsWith("..") || /^(archive|\.claude|\.git)\//.test(rel)) process.exit(0);

const plan = [];
if (/\.html$/.test(rel) || /^js\/(family-sync|settings|app)\.js$/.test(rel)) plan.push("check_pages.js");
if (/^js\/drills\.js$/.test(rel) || /^data\/templates\.js$/.test(rel)) plan.push("check_templates.js");
if (/^(data\/questions[^/]*\.js|js\/drills\.js|js\/kangaroo\.js|data\/hints\.js)$/.test(rel)) plan.push("check_sheets.js", "check_giveaways.js");

let failed = false;
for (const script of plan) {
  try {
    execFileSync(process.execPath, [path.join(root, "tools", script)], { cwd: root, stdio: "pipe" });
  } catch (e) {
    failed = true;
    const out = String(e.stdout || "") + String(e.stderr || "");
    process.stderr.write(`${script} failed after editing ${rel}:\n${out.trim()}\nFix this before going on.\n`);
  }
}
process.exit(failed ? 2 : 0);
