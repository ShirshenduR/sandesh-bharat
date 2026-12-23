// Post-build step for `output: "export"` on Next.js 16 (vercel/next.js#85374).
// The exporter writes RSC segment payloads into nested folders such as
//   out/contact/__next.<buildId>/contact/__PAGE__.txt
// while the client router requests the dot-joined name
//   /contact/__next.<buildId>.contact.__PAGE__.txt
// Copy each nested payload next to its flat name so prefetching works everywhere.
import fs from "node:fs";
import path from "node:path";

const outDir = path.join(process.cwd(), "out");
if (!fs.existsSync(outDir)) {
  console.error("out/ not found — run `next build` first.");
  process.exit(1);
}

let copied = 0;

function flatten(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const full = path.join(dir, entry.name);
    if (entry.name.startsWith("__next.")) {
      const stack = [{ rel: "", current: full }];
      while (stack.length) {
        const { rel, current } = stack.pop();
        for (const child of fs.readdirSync(current, { withFileTypes: true })) {
          const childRel = rel ? `${rel}.${child.name}` : child.name;
          const childPath = path.join(current, child.name);
          if (child.isDirectory()) {
            stack.push({ rel: childRel, current: childPath });
          } else {
            const target = path.join(dir, `${entry.name}.${childRel}`);
            if (!fs.existsSync(target)) {
              fs.copyFileSync(childPath, target);
              copied++;
            }
          }
        }
      }
    } else {
      flatten(full);
    }
  }
}

flatten(outDir);
console.log(`fix-rsc-paths: ${copied} flat RSC prefetch payloads added to out/`);
