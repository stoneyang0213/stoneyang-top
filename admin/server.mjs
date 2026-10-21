// stoneyang.top 后台：账号密码登录，编辑文章 / 周刊 / 站点信息，上传图片，一键发布。
// 只用 Node 内置模块。内容就是仓库里的文件：src/content/{posts,weekly}/*.md、src/data/site.json、public/uploads/。
// 启动：node admin/server.mjs（先用 node admin/set-password.mjs 设账号密码）
import http from "node:http";
import fs from "node:fs/promises";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const ADMIN_DIR = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(ADMIN_DIR, "..");
const POSTS_DIR = path.join(ROOT, "src/content/posts");
const WEEKLY_DIR = path.join(ROOT, "src/content/weekly");
const EDU_DIR = path.join(ROOT, "src/content/education");
const SITE_JSON = path.join(ROOT, "src/data/site.json");
const UPLOAD_DIR = path.join(ROOT, "public/uploads");
const TRASH_DIR = path.join(ADMIN_DIR, "trash");

// ---------- 配置（admin/.env） ----------
function loadEnv() {
  const f = path.join(ADMIN_DIR, ".env");
  if (!existsSync(f)) return {};
  return Object.fromEntries(
    readFileSync(f, "utf8").split(/\r?\n/).filter(l => l && !l.startsWith("#") && l.includes("="))
      .map(l => [l.slice(0, l.indexOf("=")).trim(), l.slice(l.indexOf("=") + 1).trim()]),
  );
}
const env = { ...loadEnv(), ...process.env };
const PORT = Number(env.ADMIN_PORT || 4400);
const HOST = env.ADMIN_HOST || "127.0.0.1";
const ADMIN_USER = env.ADMIN_USER;
const ADMIN_PASS_HASH = env.ADMIN_PASS_HASH; // scrypt$<salt hex>$<hash hex>
const COOKIE_SECURE = env.COOKIE_SECURE === "1";
const PUBLISH_DIR = env.PUBLISH_DIR || ""; // 线上填 /var/www/stoneyang-top；本地留空只构建
if (!ADMIN_USER || !ADMIN_PASS_HASH) {
  console.error("还没设置账号密码：先运行 node admin/set-password.mjs");
  process.exit(1);
}

// ---------- 登录与会话 ----------
const sessions = new Map(); // sid -> 过期时间
const SESSION_MS = 7 * 24 * 3600 * 1000;
const fails = new Map(); // ip -> { n, until }

function verifyPassword(pass) {
  const [algo, saltHex, hashHex] = ADMIN_PASS_HASH.split("$");
  if (algo !== "scrypt" || !saltHex || !hashHex) return false;
  const got = crypto.scryptSync(pass, Buffer.from(saltHex, "hex"), 64);
  const want = Buffer.from(hashHex, "hex");
  return got.length === want.length && crypto.timingSafeEqual(got, want);
}
function safeEqualStr(a, b) {
  const x = Buffer.from(String(a)), y = Buffer.from(String(b));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}
function getSid(req) {
  const m = (req.headers.cookie || "").match(/(?:^|;\s*)sy_admin=([a-f0-9]{64})/);
  if (!m) return null;
  const exp = sessions.get(m[1]);
  if (!exp || exp < Date.now()) { sessions.delete(m[1]); return null; }
  return m[1];
}
function cookie(value, maxAge) {
  return `sy_admin=${value}; Path=/admin; HttpOnly; SameSite=Strict; Max-Age=${maxAge}${COOKIE_SECURE ? "; Secure" : ""}`;
}

// ---------- 小工具 ----------
const SLUG = /^[a-z0-9][a-z0-9-]{0,80}$/;
const send = (res, code, body, headers = {}) => {
  const isStr = typeof body === "string";
  res.writeHead(code, {
    "Content-Type": isStr ? "text/plain; charset=utf-8" : "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    ...headers,
  });
  res.end(isStr ? body : JSON.stringify(body));
};
async function readBody(req, limit = 15 * 1024 * 1024) {
  const chunks = [];
  let size = 0;
  for await (const c of req) {
    size += c.length;
    if (size > limit) throw Object.assign(new Error("内容太大"), { code: 413 });
    chunks.push(c);
  }
  const raw = Buffer.concat(chunks).toString("utf8");
  return raw ? JSON.parse(raw) : {};
}

// frontmatter：只处理我们自己写出来的格式（key: JSON 字符串或数字）
function parseMd(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) return { data: {}, body: text };
  const data = {};
  for (const line of m[1].split(/\r?\n/)) {
    const i = line.indexOf(":");
    if (i < 0) continue;
    const k = line.slice(0, i).trim();
    let v = line.slice(i + 1).trim();
    if (/^".*"$/.test(v)) { try { v = JSON.parse(v); } catch { v = v.slice(1, -1); } }
    else if (/^-?\d+(\.\d+)?$/.test(v)) v = Number(v);
    data[k] = v;
  }
  return { data, body: m[2].replace(/^\r?\n/, "") };
}
function toMd(data, body) {
  const fm = Object.entries(data)
    .filter(([, v]) => v !== undefined && v !== null && v !== "")
    .map(([k, v]) => `${k}: ${typeof v === "number" ? v : JSON.stringify(String(v))}`)
    .join("\n");
  return `---\n${fm}\n---\n\n${String(body || "").replace(/\r\n/g, "\n").trim()}\n`;
}
const str = (v, max = 2000) => String(v ?? "").trim().slice(0, max);
const isDate = v => /^\d{4}-\d{2}-\d{2}$/.test(v);

async function listDir(dir, mapName) {
  if (!existsSync(dir)) return [];
  const files = (await fs.readdir(dir)).filter(f => f.endsWith(".md"));
  const out = [];
  for (const f of files) {
    const { data } = parseMd(await fs.readFile(path.join(dir, f), "utf8"));
    out.push({ ...mapName(f), ...data });
  }
  return out;
}
async function toTrash(file) {
  await fs.mkdir(TRASH_DIR, { recursive: true });
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  await fs.rename(file, path.join(TRASH_DIR, `${stamp}__${path.basename(file)}`));
}

// ---------- 发布 ----------
let publishing = null;
function run(cmd, args, cwd) {
  return new Promise(resolve => {
    const p = spawn(cmd, args, { cwd, shell: process.platform === "win32" });
    let log = "";
    p.stdout.on("data", d => (log += d));
    p.stderr.on("data", d => (log += d));
    p.on("close", code => resolve({ code, log }));
  });
}
async function publish() {
  const started = Date.now();
  const build = await run("npx", ["astro", "build"], ROOT);
  if (build.code !== 0) return { ok: false, step: "构建", log: build.log.slice(-6000) };
  let copied = "本地模式：只构建，没有复制到线上目录（PUBLISH_DIR 未设置）";
  if (PUBLISH_DIR) {
    await fs.cp(path.join(ROOT, "dist"), PUBLISH_DIR, { recursive: true, force: true });
    copied = `已复制到 ${PUBLISH_DIR}`;
  }
  return { ok: true, seconds: Math.round((Date.now() - started) / 1000), copied, log: build.log.slice(-2000) };
}

// ---------- 路由 ----------
const UI = path.join(ADMIN_DIR, "ui.html");

async function handle(req, res) {
  const url = new URL(req.url, "http://x");
  const p = url.pathname.replace(/\/+$/, "") || "/";
  const ip = req.headers["x-real-ip"] || req.socket.remoteAddress;

  if (p === "/admin" && req.method === "GET") {
    return send(res, 200, await fs.readFile(UI, "utf8"), {
      "Content-Type": "text/html; charset=utf-8",
      "Content-Security-Policy": "default-src 'self'; script-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net; style-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net; img-src 'self' data: blob:; font-src https://cdn.jsdelivr.net; connect-src 'self'; frame-ancestors 'none'",
    });
  }
  if (!p.startsWith("/admin/api/")) return send(res, 404, "not found");

  // 防跨站：所有 API 都要求这个头（浏览器跨站表单带不上）
  if (req.headers["x-admin"] !== "1") return send(res, 403, { error: "forbidden" });

  if (p === "/admin/api/login" && req.method === "POST") {
    const f = fails.get(ip);
    if (f && f.until > Date.now() && f.n >= 5) return send(res, 429, { error: "错误次数太多，15 分钟后再试" });
    const { user, pass } = await readBody(req, 4096);
    if (safeEqualStr(user || "", ADMIN_USER) && verifyPassword(String(pass || ""))) {
      fails.delete(ip);
      const sid = crypto.randomBytes(32).toString("hex");
      sessions.set(sid, Date.now() + SESSION_MS);
      return send(res, 200, { ok: true }, { "Set-Cookie": cookie(sid, SESSION_MS / 1000) });
    }
    const n = (f && f.until > Date.now() ? f.n : 0) + 1;
    fails.set(ip, { n, until: Date.now() + 15 * 60 * 1000 });
    return send(res, 401, { error: "账号或密码不对" });
  }

  const sid = getSid(req);
  if (p === "/admin/api/me") return send(res, 200, { loggedIn: !!sid, publishDir: !!PUBLISH_DIR });
  if (!sid) return send(res, 401, { error: "请先登录" });

  if (p === "/admin/api/logout" && req.method === "POST") {
    sessions.delete(sid);
    return send(res, 200, { ok: true }, { "Set-Cookie": cookie("", 0) });
  }

  // 文章
  if (p === "/admin/api/posts" && req.method === "GET") {
    const list = await listDir(POSTS_DIR, f => ({ slug: f.replace(/\.md$/, "") }));
    return send(res, 200, list.sort((a, b) => String(b.date).localeCompare(String(a.date))));
  }
  let m = p.match(/^\/admin\/api\/posts\/([^/]+)$/);
  if (m) {
    const slug = decodeURIComponent(m[1]);
    if (!SLUG.test(slug)) return send(res, 400, { error: "网址名只能用小写字母、数字和横线" });
    const file = path.join(POSTS_DIR, `${slug}.md`);
    if (req.method === "GET") {
      if (!existsSync(file)) return send(res, 404, { error: "没有这篇" });
      const { data, body } = parseMd(await fs.readFile(file, "utf8"));
      return send(res, 200, { slug, ...data, body });
    }
    if (req.method === "PUT") {
      const b = await readBody(req);
      if (!str(b.title)) return send(res, 400, { error: "标题不能为空" });
      if (!isDate(b.date)) return send(res, 400, { error: "日期格式是 2026-10-21" });
      await fs.mkdir(POSTS_DIR, { recursive: true });
      await fs.writeFile(file, toMd({ title: str(b.title, 200), date: b.date, summary: str(b.summary, 600) }, b.body));
      return send(res, 200, { ok: true });
    }
    if (req.method === "DELETE") {
      if (existsSync(file)) await toTrash(file);
      return send(res, 200, { ok: true });
    }
  }

  // 周刊
  if (p === "/admin/api/weekly" && req.method === "GET") {
    const list = await listDir(WEEKLY_DIR, f => ({ file: f }));
    return send(res, 200, list.sort((a, b) => b.no - a.no));
  }
  m = p.match(/^\/admin\/api\/weekly\/(\d{1,5})$/);
  if (m) {
    const no = Number(m[1]);
    const file = path.join(WEEKLY_DIR, `${no}.md`);
    if (req.method === "GET") {
      if (!existsSync(file)) return send(res, 404, { error: "没有这一期" });
      const { data, body } = parseMd(await fs.readFile(file, "utf8"));
      return send(res, 200, { ...data, no, body });
    }
    if (req.method === "PUT") {
      const b = await readBody(req);
      if (!str(b.title)) return send(res, 400, { error: "标题不能为空" });
      if (!isDate(b.date)) return send(res, 400, { error: "日期格式是 2026-10-21" });
      await fs.mkdir(WEEKLY_DIR, { recursive: true });
      await fs.writeFile(file, toMd({ no, title: str(b.title, 60), date: b.date, cover: str(b.cover, 300), caption: str(b.caption, 300), summary: str(b.summary, 300) }, b.body));
      return send(res, 200, { ok: true });
    }
    if (req.method === "DELETE") {
      if (existsSync(file)) await toTrash(file);
      return send(res, 200, { ok: true });
    }
  }

  // 创新教育
  if (p === "/admin/api/education" && req.method === "GET") {
    const list = await listDir(EDU_DIR, f => ({ slug: f.replace(/\.md$/, "") }));
    return send(res, 200, list.sort((a, b) => (a.order || 0) - (b.order || 0)));
  }
  m = p.match(/^\/admin\/api\/education\/([^/]+)$/);
  if (m) {
    const slug = decodeURIComponent(m[1]);
    if (!SLUG.test(slug)) return send(res, 400, { error: "网址名只能用小写字母、数字和横线" });
    const file = path.join(EDU_DIR, `${slug}.md`);
    if (req.method === "GET") {
      if (!existsSync(file)) return send(res, 404, { error: "没有这一栏" });
      const { data, body } = parseMd(await fs.readFile(file, "utf8"));
      return send(res, 200, { slug, ...data, body });
    }
    if (req.method === "PUT") {
      const b = await readBody(req);
      if (!str(b.title)) return send(res, 400, { error: "标题不能为空" });
      const order = Number.isFinite(Number(b.order)) ? Number(b.order) : 99;
      await fs.mkdir(EDU_DIR, { recursive: true });
      await fs.writeFile(file, toMd({ title: str(b.title, 100), note: str(b.note, 300), order }, b.body));
      return send(res, 200, { ok: true });
    }
    if (req.method === "DELETE") {
      if (existsSync(file)) await toTrash(file);
      return send(res, 200, { ok: true });
    }
  }

  // 站点信息
  if (p === "/admin/api/site") {
    if (req.method === "GET") return send(res, 200, JSON.parse(await fs.readFile(SITE_JSON, "utf8")));
    if (req.method === "PUT") {
      const b = await readBody(req, 1024 * 1024);
      for (const k of ["profile", "channels", "products", "ossTools"]) {
        if (!(k in b)) return send(res, 400, { error: `缺少 ${k}` });
      }
      if (!Array.isArray(b.products) || b.products.some(x => !SLUG.test(x.slug || ""))) {
        return send(res, 400, { error: "产品的网址名只能用小写字母、数字和横线" });
      }
      await fs.copyFile(SITE_JSON, path.join(ADMIN_DIR, "site.json.bak"));
      await fs.writeFile(SITE_JSON, JSON.stringify(b, null, 2) + "\n");
      return send(res, 200, { ok: true });
    }
  }

  // 上传图片：浏览器读成 base64 发过来
  if (p === "/admin/api/upload" && req.method === "POST") {
    const { name, data } = await readBody(req, 14 * 1024 * 1024);
    const ext = String(path.extname(String(name || "")).toLowerCase()).replace(".jpeg", ".jpg");
    if (![".png", ".jpg", ".gif", ".webp"].includes(ext)) return send(res, 400, { error: "只支持 png / jpg / gif / webp" });
    const buf = Buffer.from(String(data || ""), "base64");
    if (!buf.length || buf.length > 10 * 1024 * 1024) return send(res, 400, { error: "图片不能超过 10MB" });
    const d = new Date();
    const sub = `${d.getFullYear()}/${String(d.getMonth() + 1).padStart(2, "0")}`;
    await fs.mkdir(path.join(UPLOAD_DIR, sub), { recursive: true });
    const fname = `${crypto.randomBytes(6).toString("hex")}${ext}`;
    await fs.writeFile(path.join(UPLOAD_DIR, sub, fname), buf);
    return send(res, 200, { url: `/uploads/${sub}/${fname}` });
  }

  // 预览图片：站点 public/ 下的文件（含刚上传、还没发布的），编辑器预览用
  if (p.startsWith("/admin/api/static/") && req.method === "GET") {
    const PUB = path.join(ROOT, "public");
    const file = path.join(PUB, decodeURIComponent(p.slice("/admin/api/static/".length)));
    const type = { ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".gif": "image/gif", ".webp": "image/webp", ".svg": "image/svg+xml" }[path.extname(file).toLowerCase()];
    if (!file.startsWith(PUB + path.sep) || !type || !existsSync(file)) return send(res, 404, "not found");
    res.writeHead(200, { "Content-Type": type, "Cache-Control": "private, max-age=3600", "X-Content-Type-Options": "nosniff" });
    return res.end(await fs.readFile(file));
  }

  if (p === "/admin/api/publish" && req.method === "POST") {
    if (!publishing) publishing = publish().finally(() => setTimeout(() => (publishing = null), 0));
    return send(res, 200, await publishing);
  }

  return send(res, 404, { error: "not found" });
}

http
  .createServer((req, res) => {
    // 图片预览是 <img> 发的 GET，带不了自定义头，单独放行（仍需登录）
    if (req.method === "GET" && req.url.startsWith("/admin/api/static/")) req.headers["x-admin"] = "1";
    handle(req, res).catch(err => {
      console.error(err);
      send(res, err.code === 413 ? 413 : 500, { error: err.code === 413 ? err.message : "服务器出错了" });
    });
  })
  .listen(PORT, HOST, () => console.log(`后台已启动：http://${HOST}:${PORT}/admin`));
