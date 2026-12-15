/**
 * LinguaVela — Automated Project Health Check (scripts/check.js)
 * Run with: bun scripts/check.js
 *
 * Verifies:
 *  1. JS syntax across all .js files
 *  2. Zero broken local href/src links in all .html files
 *  3. Zero duplicate element IDs, missing alt attributes, or unsafe target="_blank"
 *  4. Cache-busting ?v= consistency for styles.css and main.js
 *  5. 100% ES/EN i18n parity & HTML data-i18n coverage in js/main.js
 *  6. Consistent top navigation across all HTML pages
 */

const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");

function walk(dir) {
  let out = [];
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ent.name === ".git" || ent.name === "node_modules") continue;
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) out = out.concat(walk(full));
    else out.push(full);
  }
  return out;
}

const files = walk(ROOT);
const rel = (f) => path.relative(ROOT, f).replace(/\\/g, "/");
const jsFiles = files.filter((f) => f.endsWith(".js"));
const htmlFiles = files.filter((f) => f.endsWith(".html"));

let failures = 0;
function fail(msg) {
  console.error("  [FAIL]", msg);
  failures++;
}
function pass(msg) {
  console.log("  [OK]  ", msg);
}

console.log(`LinguaVela Health Check — ${htmlFiles.length} HTML, ${jsFiles.length} JS files\n`);

// 1. JS Syntax Check
let syntaxErrs = 0;
for (const f of jsFiles) {
  try {
    new Function(fs.readFileSync(f, "utf8"));
  } catch (e) {
    fail(`JS syntax error in ${rel(f)}: ${e.message}`);
    syntaxErrs++;
  }
}
if (syntaxErrs === 0) pass(`All ${jsFiles.length} JavaScript files parsed cleanly.`);

// 2. HTML Links, Accessibility, Duplicate IDs, Cache-Busting, Nav Consistency
let brokenLinks = 0;
let dupIds = 0;
let missingAlts = 0;
let unsafeTargets = 0;
const htmlI18nKeys = new Set();
const versionTags = new Map();
const navSignatures = new Set();

for (const f of htmlFiles) {
  const html = fs.readFileSync(f, "utf8");
  const dir = path.dirname(f);
  const r = rel(f);

  for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const raw = m[1];
    if (/^(https?:|mailto:|tel:|#|javascript:|data:)/.test(raw)) continue;
    const [clean, query] = raw.split("?");
    const noHash = clean.split("#")[0];
    if (!noHash) continue;
    const resolved = path.resolve(dir, decodeURIComponent(noHash));
    if (!fs.existsSync(resolved)) {
      fail(`Broken local link in ${r}: ${raw}`);
      brokenLinks++;
    }
    if (query && (noHash.endsWith("styles.css") || noHash.endsWith("main.js"))) {
      const base = path.basename(noHash);
      if (!versionTags.has(base)) versionTags.set(base, new Set());
      versionTags.get(base).add(query);
    }
  }

  for (const m of html.matchAll(/data-i18n="([^"]+)"/g)) {
    htmlI18nKeys.add(m[1]);
  }

  const ids = {};
  for (const m of html.matchAll(/\sid="([^"]+)"/g)) {
    ids[m[1]] = (ids[m[1]] || 0) + 1;
  }
  for (const [id, count] of Object.entries(ids)) {
    if (count > 1) {
      fail(`Duplicate id="#${id}" (${count}x) in ${r}`);
      dupIds++;
    }
  }

  for (const m of html.matchAll(/<img\b[^>]*>/gi)) {
    if (!/\balt="/i.test(m[0])) {
      fail(`<img> missing alt in ${r}`);
      missingAlts++;
    }
  }

  for (const m of html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/gi)) {
    if (!/rel="[^"]*noopener/i.test(m[0])) {
      fail(`target="_blank" missing rel="noopener" in ${r}`);
      unsafeTargets++;
    }
  }

  const navMatch = html.match(/<nav class="main-nav"[\s\S]*?<\/nav>/);
  if (navMatch) {
    const links = [...navMatch[0].matchAll(/href="([^"]+)"/g)].map((m) => path.basename(m[1].split("?")[0]));
    navSignatures.add(links.join(","));
  }
}

if (brokenLinks === 0) pass("0 broken local href/src links across all HTML pages.");
if (dupIds === 0 && missingAlts === 0 && unsafeTargets === 0) {
  pass("Accessibility & link safety checks passed (0 duplicate IDs, 0 missing alt, 0 unsafe _blank).");
}
if (navSignatures.size === 1) {
  pass(`Top navigation is 100% consistent across all ${htmlFiles.length} HTML pages.`);
} else {
  fail(`Top navigation drift detected (${navSignatures.size} distinct nav structures).`);
}

let versionDrift = 0;
for (const [base, set] of versionTags.entries()) {
  if (set.size > 1) {
    fail(`Cache-busting version drift on ${base}: ${[...set].join(", ")}`);
    versionDrift++;
  }
}
if (versionDrift === 0) pass("Cache-busting query versions are synced across all pages.");

// 3. i18n Parity & Coverage in js/main.js
const mainJs = fs.readFileSync(path.join(ROOT, "js/main.js"), "utf8");
const uiMatch = mainJs.match(/const\s+UI_TEXT\s*=\s*\{([\s\S]*?)\n\};\s*\n/);
if (!uiMatch) {
  fail("Could not locate UI_TEXT dictionary in js/main.js.");
} else {
  const dict = new Function("return {" + uiMatch[1] + "\n};")();
  const esKeys = new Set(Object.keys(dict.es || {}));
  const enKeys = new Set(Object.keys(dict.en || {}));
  const onlyEs = [...esKeys].filter((k) => !enKeys.has(k));
  const onlyEn = [...enKeys].filter((k) => !esKeys.has(k));
  if (onlyEs.length || onlyEn.length) {
    fail(`i18n parity mismatch — only ES: [${onlyEs.join(", ")}] | only EN: [${onlyEn.join(", ")}]`);
  } else {
    pass(`i18n ES/EN parity verified (${esKeys.size} keys each).`);
  }

  const missingHtmlKeys = [...htmlI18nKeys].filter((k) => !esKeys.has(k) || !enKeys.has(k));
  if (missingHtmlKeys.length) {
    fail(`HTML data-i18n keys missing in UI_TEXT: ${missingHtmlKeys.join(", ")}`);
  } else {
    pass(`All ${htmlI18nKeys.size} HTML data-i18n keys exist in both ES and EN.`);
  }
}

console.log("");
if (failures > 0) {
  console.error(`Health check finished with ${failures} issue(s).`);
  process.exit(1);
} else {
  console.log("All LinguaVela health checks passed!");
}
