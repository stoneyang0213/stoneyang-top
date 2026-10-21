// 把 dist 里所有页面合成一个可双击打开的单文件 HTML，方便离线看样。
import fs from "node:fs";
import path from "node:path";

const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e =>
  e.isDirectory() ? (e.name === "_astro" || e.name === "pagefind" ? [] : walk(path.join(d, e.name))) : [path.join(d, e.name)]);
const files = walk("dist").filter(f => f.endsWith("index.html") && !/search/.test(f));
const route = f => "/" + path.relative("dist", path.dirname(f)).split(path.sep).join("/");
const norm = r => (r === "/." || r === "/" ? "/" : decodeURI(r).replace(/\/$/, ""));

const home = fs.readFileSync("dist/index.html", "utf8");
const cssHref = home.match(/<link rel="stylesheet" href="(\/_astro\/[^"]+\.css)"/);
const css = cssHref ? fs.readFileSync("dist" + cssHref[1], "utf8") : "";
const head = home.match(/<head>([\s\S]*?)<\/head>/)[1].replace(/<link rel="stylesheet" href="\/_astro[^>]*>/, `<style>${css}</style>`);

const sections = files.map(f => {
  const r = norm(route(f));
  const html = fs.readFileSync(f, "utf8");
  const bodyTag = html.match(/<body([^>]*)>/)[1];
  const body = html.match(/<body[^>]*>([\s\S]*?)<\/body>/)[1];
  const cls = (bodyTag.match(/class="([^"]*)"/) || [, ""])[1];
  return `<section data-route="${r}" data-cls="${cls}"${r === "/" ? "" : " hidden"}>${body}</section>`;
}).join("\n");

let out = `<!doctype html><html lang="zh-CN"><head>${head}<style>[hidden]{display:none!important}</style></head><body class="has-banner">${sections}
<script>
function show(r){let hit=false;document.querySelectorAll("section[data-route]").forEach(s=>{const on=s.dataset.route===r;s.hidden=!on;if(on){hit=true;document.body.className=s.dataset.cls;}});if(hit)scrollTo(0,0);return hit;}
document.addEventListener("click",e=>{const a=e.target.closest("a");if(!a)return;const h=a.getAttribute("href")||"";if(!h.startsWith("/"))return;const r=decodeURI(h.replace(/#.*$/,"")).replace(/[/]$/,"")||"/";if(show(r))e.preventDefault();});
</script></body></html>`;
out = out.replace(/src="\/([^"]+\.(png|jpg))"/g, (m, f, ext) => {
  const p = "public/" + f;
  return fs.existsSync(p) ? `src="data:image/${ext === "jpg" ? "jpeg" : "png"};base64,${fs.readFileSync(p).toString("base64")}"` : m;
});
fs.writeFileSync("previews/stoneyang-site-preview.html", out);
console.log("ok", files.length, "pages", (out.length / 1024).toFixed(0) + "KB");
