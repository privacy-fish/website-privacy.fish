import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile, readdir, lstat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const site = path.join(root, "site");
const manifest = JSON.parse(await readFile(path.join(root, "asset-manifest.json"), "utf8"));
const actual = [];

// Fail if new data, backend code, symlinks or modified assets enter publication.
async function walk(directory) {
  for (const entry of await readdir(directory)) {
    const full = path.join(directory, entry);
    const stat = await lstat(full);
    assert(!stat.isSymbolicLink(), `Symlink cannot be published: ${full}`);
    if (stat.isDirectory()) await walk(full);
    else {
      assert(stat.isFile(), `Non-regular file cannot be published: ${full}`);
      const relative = path.relative(site, full).split(path.sep).join("/");
      assert(!/(^|\/)(?:\.git|\.env(?:\..*)?|node_modules|cmd|internal|deploy|pending|used\.bin(?:\.overlay)?|pfish-signup)(?:\/|$)/.test(relative), `Backend/private file: ${relative}`);
      assert(manifest[relative], `Unreviewed asset: ${relative}`);
      const bytes = await readFile(full);
      assert.equal(bytes.length, manifest[relative].size, `Size changed: ${relative}`);
      assert.equal(createHash("sha256").update(bytes).digest("hex"), manifest[relative].sha256, `Hash changed: ${relative}`);
      actual.push(relative);
    }
  }
}
await walk(site);
assert.deepEqual(actual.sort(), Object.keys(manifest).sort(), "Missing publication files");
for (const required of ["signup/index.html", "de/signup/index.html", "documentation/payment-and-account-creation/index.html", "de/documentation/payment-and-account-creation/index.html", "js/signup.js", "js/cap-config.js"]) {
  assert(manifest[required], `Archived account page/asset missing: ${required}`);
}
const routes = (await readFile(path.join(site, "_redirects"), "utf8")).split("\n").filter(line => line && !line.startsWith("#"));
for (const line of routes) {
  const [from, to, code] = line.split(/\s+/);
  assert(from.startsWith("/") && !from.includes("*"), `No catch-all rewrites: ${line}`);
  assert(["200", "308"].includes(code), `Unexpected route status: ${line}`);
  if (code === "200") assert(manifest[to.slice(1)], `Rewrite target missing: ${line}`);
}
console.log(`Verified ${actual.length} publication files, archived account pages and ${routes.length} exact routes.`);
