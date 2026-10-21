// 把 dist 里的五个栏目页合成一个可双击打开的单文件 HTML，方便离线看样。
import fs from "node:fs";

const pages = [
  ["home", "dist/index.html", "/"],
  ["weekly", "dist/weekly/index.html", "/weekly"],
  ["products", "dist/products/index.html", "/products"],
  ["education", "dist/education/index.html", "/education"],
  ["about", "dist/about/index.html", "/about"],
];
const home = fs.readFileSync("dist/index.html", "utf8");
const cssHref = home.match(/<link rel="stylesheet" href="(\/_astro\/[^"]+\.css)"/)[1];
const css = fs.readFileSync("dist" + cssHref, "utf8");
const head = home.match(/<head>([\s\S]*?)<\/head>/)[1]
  .replace(/<link rel="stylesheet" href="\/_astro[^>]*>/, `<style>${css}</style>`);

const sections = pages.map(([key, file]) => {
  const html = fs.readFileSync(file, "utf8");
  const body = html.match(/<body>([\s\S]*?)<\/body>/)[1];
  return `<section data-page="${key}"${key === "home" ? "" : " hidden"}>${body}</section>`;
}).join("\n");

let out = `<!doctype html><html lang="zh-CN"><head>${head}<style>[hidden]{display:none!important}</style></head><body>${sections}
<script>
const map = ${JSON.stringify(Object.fromEntries(pages.map(([k, , href]) => [href, k])))};
function show(key){document.querySelectorAll("section[data-page]").forEach(s=>s.hidden=s.dataset.page!==key);scrollTo(0,0);}
document.addEventListener("click",e=>{const a=e.target.closest("a");if(!a)return;const h=a.getAttribute("href").replace(/#.*$/,"").replace(/\/$/,"")||"/";if(map[h]){e.preventDefault();show(map[h]);}});
</script></body></html>`;
// 本地图片改为内嵌，双击打开也能显示
out = out.replace(/src="\/(qr-[^"]+)"/g, (_, f) => `src="data:image/png;base64,${fs.readFileSync("public/" + f).toString("base64")}"`);
fs.writeFileSync("previews/stoneyang-site-preview.html", out);
console.log("ok", (out.length / 1024).toFixed(0) + "KB");
