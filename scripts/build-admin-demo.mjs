// 生成后台的离线演示：previews/后台样板.html，双击打开，随便输账号密码就能进。
// 用的是真实后台界面（admin/ui.html），只是把「服务器」换成页面里的模拟数据：
// 改动存在本机浏览器里，不会写文件、不会上线。先跑 build-preview.mjs，演示里的图片引用网站样板目录。
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, "$1")), "..");
const read = p => fs.readFileSync(path.join(ROOT, p), "utf8");

function parseMd(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  const data = {};
  for (const line of m[1].split(/\r?\n/)) {
    const i = line.indexOf(":");
    if (i < 0) continue;
    let v = line.slice(i + 1).trim();
    if (/^".*"$/.test(v)) v = JSON.parse(v);
    else if (/^-?\d+$/.test(v)) v = Number(v);
    data[line.slice(0, i).trim()] = v;
  }
  return { ...data, body: m[2].replace(/^\r?\n/, "") };
}
const collect = (dirs, key) => {
  const out = new Map();
  for (const d of dirs) {
    const abs = path.join(ROOT, d);
    if (!fs.existsSync(abs)) continue;
    for (const f of fs.readdirSync(abs).filter(f => f.endsWith(".md"))) {
      const item = { slug: f.replace(/\.md$/, ""), ...parseMd(fs.readFileSync(path.join(abs, f), "utf8")) };
      out.set(item[key], item);
    }
  }
  return [...out.values()];
};

const seed = {
  posts: collect(["src/content/posts"], "slug"),
  weekly: collect(["src/content/weekly", "src/content-mock/weekly"], "no"),
  education: collect(["src/content/education", "src/content-mock/education"], "slug"),
  site: JSON.parse(read("src/data/site.json")),
};

const mock = `<script>
// ===== 演示版：用页面里的模拟数据代替服务器 =====
(() => {
  const SEED = ${JSON.stringify(seed).replace(/</g, "\\u003c")};
  const KEY = "stoneyang-admin-demo-v1";
  let db;
  try { db = JSON.parse(localStorage.getItem(KEY)) || null; } catch { db = null; }
  db = db || structuredClone(SEED);
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch {} };
  let loggedIn = false;
  try { loggedIn = sessionStorage.getItem(KEY + "-in") === "1"; } catch {}
  const reply = (status, body) => new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });
  const pick = (o, keys) => Object.fromEntries(keys.filter(k => o[k] !== undefined).map(k => [k, o[k]]));
  const realFetch = window.fetch.bind(window);
  window.__resetDemo = () => { try { localStorage.removeItem(KEY); } catch {} location.reload(); };
  window.fetch = async (url, opts = {}) => {
    if (!String(url).startsWith("/admin/api/")) return realFetch(url, opts);
    await new Promise(r => setTimeout(r, 120));
    const p = String(url).slice("/admin/api/".length);
    const method = opts.method || "GET";
    const body = opts.body ? JSON.parse(opts.body) : {};
    if (p === "login") {
      if (!body.user || !body.pass) return reply(401, { error: "演示版：账号密码随便填，但不能空着" });
      loggedIn = true; try { sessionStorage.setItem(KEY + "-in", "1"); } catch {}
      return reply(200, { ok: true });
    }
    if (p === "me") return reply(200, { loggedIn, publishDir: false });
    if (!loggedIn) return reply(401, { error: "请先登录" });
    if (p === "logout") { loggedIn = false; try { sessionStorage.removeItem(KEY + "-in"); } catch {} return reply(200, { ok: true }); }
    if (p === "upload") return reply(200, { url: "data:image/" + (body.name.split(".").pop() || "png").replace("jpg", "jpeg") + ";base64," + body.data });
    if (p === "publish") { await new Promise(r => setTimeout(r, 1200)); return reply(200, { ok: true, seconds: 6, copied: "演示版：这里只是模拟，真实后台会把整站重新生成并上线。" }); }
    if (p === "site") { if (method === "PUT") { db.site = body; save(); } return reply(200, db.site); }
    const coll = { posts: ["posts", "slug", ["title", "date", "summary"]], weekly: ["weekly", "no", ["title", "date", "cover", "caption", "summary"]], education: ["education", "slug", ["title", "note", "order"]] };
    const [name, id] = p.split("/");
    if (!coll[name]) return reply(404, { error: "not found" });
    const [k, key, fields] = coll[name];
    const list = db[k];
    if (id === undefined) {
      const sorted = [...list];
      if (k === "posts") sorted.sort((a, b) => String(b.date).localeCompare(String(a.date)));
      if (k === "weekly") sorted.sort((a, b) => b.no - a.no);
      if (k === "education") sorted.sort((a, b) => a.order - b.order);
      return reply(200, sorted);
    }
    const idv = key === "no" ? Number(id) : decodeURIComponent(id);
    const i = list.findIndex(x => x[key] === idv);
    if (method === "GET") return i < 0 ? reply(404, { error: "没有这一条" }) : reply(200, list[i]);
    if (method === "DELETE") { if (i >= 0) list.splice(i, 1); save(); return reply(200, { ok: true }); }
    if (method === "PUT") {
      if (!String(body.title || "").trim()) return reply(400, { error: "标题不能为空" });
      if (key === "slug" && !/^[a-z0-9][a-z0-9-]{0,80}$/.test(idv)) return reply(400, { error: "网址名只能用小写字母、数字和横线" });
      const item = { [key]: idv, ...pick(body, fields), body: body.body || "" };
      if (k === "education") item.order = Number(item.order) || 9;
      if (i >= 0) list[i] = item; else list.push(item);
      save();
      return reply(200, { ok: true });
    }
    return reply(404, { error: "not found" });
  };
})();
</script>`;

const banner = `<div style="background:#26201a;color:#f3ebdb;font-size:13px;padding:8px 20px;text-align:center">演示版：账号密码随便填。改动只存在这台电脑的浏览器里，不会写进网站、不会上线。<a href="#" onclick="__resetDemo();return false" style="color:#f3ebdb;margin-left:12px">恢复初始数据</a></div>`;

let html = read("admin/ui.html");
html = html.replace("<body>", () => "<body>\n" + banner);
// ui.html 可能是 CRLF 换行；用函数替换，内容里的 $ 不会被当成替换符
html = html.replace(/<script>\r?\nconst \$ =/, m => mock + "\n" + m);
// 图片预览改成指向离线网站样板目录
html = html.replaceAll('"$1/admin/api/static/"', '"$1网站样板/"').replaceAll('"/admin/api/static/"', '"网站样板/"');
if (!html.includes("const SEED") || !html.includes("网站样板/")) throw new Error("注入失败：ui.html 结构变了，检查替换点");
fs.writeFileSync(path.join(ROOT, "previews", "后台样板.html"), html);
console.log("后台样板已生成：" + path.join(ROOT, "previews", "后台样板.html"));
