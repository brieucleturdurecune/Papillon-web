const { spawnSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");

const root = process.cwd();
const dist = path.join(root, "dist");
const preview = path.join(root, "web-preview");

console.log("Building the full Papillon web app...");
const result = spawnSync("npx", ["expo", "export", "--platform", "web"], {
  cwd: root,
  stdio: "inherit",
  shell: process.platform === "win32",
});

if (result.status === 0) {
  console.log("Full Papillon web export succeeded.");
  process.exit(0);
}

console.warn("Full web export failed. Publishing the lightweight interface preview instead.");
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });
fs.cpSync(preview, dist, { recursive: true });
console.log("Preview published to dist. The full app still needs web compatibility fixes.");
