# 后台

账号密码登录，写文章、写周刊、改站点信息、上传图片，最后点「发布」重新生成整站。

## 第一次用

```bash
npm run admin:password   # 设置账号和密码（密码只存加盐哈希，写进 admin/.env，不进 git）
npm run admin            # 启动，打开 http://127.0.0.1:4400/admin
```

## 离线看样

- `node scripts/build-preview.mjs` → `previews/网站样板/index.html`（带 `src/content-mock/` 的示例内容，只进样板）
- `node scripts/build-admin-demo.mjs` → `previews/后台样板.html`（后台界面 + 页面内模拟数据，随便登录）

## 内容存在哪

| 后台里的 | 文件 |
| --- | --- |
| 文章 | `src/content/posts/<网址名>.md` |
| 周刊 | `src/content/weekly/<期号>.md` |
| 创新教育 | `src/content/education/<网址名>.md` |
| 站点信息（标语、关于我、渠道、产品、开源小工具） | `src/data/site.json` |
| 上传的图片 | `public/uploads/年/月/` |
| 删掉的文章 / 周刊 | `admin/trash/`（可以找回） |

## admin/.env 里可以配的

| 变量 | 作用 |
| --- | --- |
| `ADMIN_USER` / `ADMIN_PASS_HASH` | 账号和密码哈希，用 `npm run admin:password` 生成 |
| `ADMIN_PORT` | 端口，默认 4400 |
| `ADMIN_HOST` | 监听地址，默认 127.0.0.1（只让本机的 nginx 转发进来） |
| `PUBLISH_DIR` | 发布时把 `dist/` 复制到哪；线上填网站目录，本地不填就只构建 |
| `COOKIE_SECURE` | 线上走 https 时填 `1` |

## 安全设计

- 密码用 scrypt 加盐哈希，比较用定长比较；连错 5 次锁 15 分钟。
- 登录凭证是随机 cookie，HttpOnly + SameSite=Strict，7 天过期；重启后台全部失效。
- 所有接口要求自定义请求头，挡跨站提交；网址名、日期、图片类型和大小都有校验，图片预览不能越界读文件。
- 删除不是真删，移进 `admin/trash/`；改站点信息前自动备份到 `admin/site.json.bak`。
