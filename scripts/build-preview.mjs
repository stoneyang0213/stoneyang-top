// 生成离线看样的网站：previews/网站样板/index.html 双击就能打开，页面之间用相对路径跳转，不依赖脚本。
// 带上 src/content-mock/ 的示例内容（只进样板，不进正式站）。
// 用法：node scripts/build-preview.mjs
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, "$1")), "..");
const OUT = path.join(ROOT, "previews", "网站样板");
const TMP = path.join(ROOT, "previews", "_build");

fs.rmSync(TMP, { recursive: true, force: true });
execSync(`npx astro build --outDir "${TMP}"`, { cwd: ROOT, stdio: "inherit", env: { ...process.env, SITE_MOCK: "1" } });
fs.cpSync(path.join(ROOT, "mock-assets"), path.join(TMP, "_mock"), { recursive: true });

const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));

for (const file of walk(TMP).filter(f => f.endsWith(".html"))) {
  const depth = path.relative(TMP, path.dirname(file)).split(path.sep).filter(Boolean).length;
  const up = depth ? "../".repeat(depth) : "./";
  let html = fs.readFileSync(file, "utf8");
  html = html.replace(/(href|src)="\/(?!\/)([^"#?]*)([^"]*)"/g, (_, attr, p, rest) => {
    let target = p;
    if (target === "" || target.endsWith("/")) target += "index.html";
    else if (!path.extname(target)) target += "/index.html";
    return `${attr}="${up}${target}${rest}"`;
  });
  fs.writeFileSync(file, html);
}

fs.rmSync(OUT, { recursive: true, force: true });
fs.renameSync(TMP, OUT);
for (const junk of ["pagefind", "index.md", "llms.txt", "rss.xml", "sitemap-0.xml", "sitemap-index.xml", "robots.txt"]) fs.rmSync(path.join(OUT, junk), { recursive: true, force: true });
console.log(`样板已生成：${path.join(OUT, "index.html")}`);
