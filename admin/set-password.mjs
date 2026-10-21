// 设置后台账号密码：交互输入，密码不回显，只把加盐哈希写进 admin/.env（.env 不进 git）。
// 用法：node admin/set-password.mjs
import readline from "node:readline";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const envFile = path.join(path.dirname(fileURLToPath(import.meta.url)), ".env");

function ask(q, hidden = false) {
  return new Promise(resolve => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    if (hidden) {
      rl._writeToOutput = s => {
        if (s.includes(q)) rl.output.write(q);
        else if (s === "\r\n" || s === "\n") rl.output.write(s);
        else rl.output.write("*");
      };
    }
    rl.question(q, a => { rl.close(); if (hidden) process.stdout.write("\n"); resolve(a); });
  });
}

const user = (await ask("后台账号名：")).trim();
const pass = await ask("密码（至少 10 位）：", true);
const again = await ask("再输一遍：", true);
if (!user) { console.error("账号名不能为空"); process.exit(1); }
if (pass.length < 10) { console.error("密码至少 10 位"); process.exit(1); }
if (pass !== again) { console.error("两次输入不一样"); process.exit(1); }

const salt = crypto.randomBytes(16);
const hash = crypto.scryptSync(pass, salt, 64);
const line = { ADMIN_USER: user, ADMIN_PASS_HASH: `scrypt$${salt.toString("hex")}$${hash.toString("hex")}` };

const keep = fs.existsSync(envFile)
  ? fs.readFileSync(envFile, "utf8").split(/\r?\n/).filter(l => l && !/^(ADMIN_USER|ADMIN_PASS_HASH)=/.test(l))
  : [];
fs.writeFileSync(envFile, [...keep, `ADMIN_USER=${line.ADMIN_USER}`, `ADMIN_PASS_HASH=${line.ADMIN_PASS_HASH}`].join("\n") + "\n", { mode: 0o600 });
console.log(`已保存到 ${envFile}，重启后台生效。`);
