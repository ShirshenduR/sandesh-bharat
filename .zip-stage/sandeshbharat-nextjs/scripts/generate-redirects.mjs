// Post-build step for `output: "export"`.
// 1. Writes static HTML redirect pages for the old extensionless ASP.NET URLs
//    (e.g. /Development → /services/software-development/) so any static host keeps them working.
// 2. Writes out/web.config with IIS rewrite rules for the old *.aspx addresses.
import fs from "node:fs";
import path from "node:path";
import { moved, sameName, siteOrigin } from "./legacy-redirects.mjs";

const outDir = path.join(process.cwd(), "out");
if (!fs.existsSync(outDir)) {
  console.error("out/ not found — run `next build` first.");
  process.exit(1);
}

const withSlash = (dest) => (dest.endsWith("/") ? dest : `${dest}/`);

function redirectHtml(destination) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Redirecting…</title>
<link rel="canonical" href="${siteOrigin}${destination}">
<meta name="robots" content="noindex">
<meta http-equiv="refresh" content="0; url=${destination}">
<script>location.replace(${JSON.stringify(destination)} + location.search + location.hash);</script>
</head>
<body><p>This page has moved to <a href="${destination}">${destination}</a>.</p></body>
</html>
`;
}

let pages = 0;
for (const [from, to] of Object.entries(moved)) {
  const destination = withSlash(to);
  for (const name of new Set([from, from.toLowerCase()])) {
    const dir = path.join(outDir, name);
    if (fs.existsSync(dir)) continue;
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "index.html"), redirectHtml(destination));
    pages++;
  }
}

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const rules = [];
const rule = (name, pattern, destination) =>
  rules.push(
    `        <rule name="${name}" stopProcessing="true">\n          <match url="${pattern}" ignoreCase="true" />\n          <action type="Redirect" url="${destination}" redirectType="Permanent" />\n        </rule>`,
  );

for (const [from, to] of Object.entries(moved)) {
  const destination = withSlash(to);
  const escaped = escapeRegex(from);
  rule(`Legacy ${from}.aspx`, `^${escaped}\\.aspx$`, destination);
  rule(`Legacy ${from}`, `^${escaped}/?$`, destination);
}
for (const [from, to] of Object.entries(sameName)) {
  rule(`Legacy ${from}.aspx`, `^${escapeRegex(from)}\\.aspx$`, withSlash(to));
}

const webConfig = `<?xml version="1.0" encoding="UTF-8"?>
<configuration>
  <system.webServer>
    <rewrite>
      <rules>
${rules.join("\n")}
      </rules>
    </rewrite>
  </system.webServer>
</configuration>
`;
fs.writeFileSync(path.join(outDir, "web.config"), webConfig);

console.log(`generate-redirects: ${pages} redirect pages + web.config (${rules.length} IIS rules) written to out/`);
