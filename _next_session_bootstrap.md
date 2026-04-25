# stoneyang.top 下次开工一键启动

> 每次新 Claude 会话开工**第一件事**: 读这个文件,再读 `Claude.md` 的"权威源头地图"+"文案风格公理"两段,再读 `wiki/log.md` 顶部第一条,再动手。

## 当前状态快照(2026-04-23 更新)

**项目阶段**: Day 5+ 身份重构 + 博客模块外链化完成,主站 content 轴全部对齐"一人公司创业实践者"新身份。Step 5 qiaomu 子站待 stoneyang 手动部署。
**硬截止**: 2026-04-25(还剩 2 天)
**所在目录**: `D:\projects\stoneyang-top\`
**github repo**: https://github.com/stoneyang0213/stoneyang-top (public)
**线上站点**: https://stoneyang-top.pages.dev/(待 wrangler pages deploy 推 Day 5+ 版本 / 待绑 stoneyang.top)

## 身份新词根(全站统一,2026-04-23 锁定)

- **主干**: 一人公司创业实践者
- **产品线子标签**: AI 教育从业者(挂 AI 阅读课程旁)
- **调性形容词**: 极简创业 / 非常专业
- **已下架措辞**(全站 grep 为空):meta 验证玩家 / 零到一验证者 / meta 思维 / 等
- **例外保留**:CLAUDE.md 第 17-19 行"用学习回避输出"反拖延锚 + `feedback_tool_procrastination` memory — 这是跨身份不变量,不管什么身份都拦截

## 最重要的 3 个文件(每个新会话都要读)

1. **`Claude.md`** — 项目本质 + 技术栈 + **权威源头地图** + **文案风格公理 Brand Voice**
2. **`wiki/log.md`** — 顶部第一条(最近一次开工收工记录)
3. **`wiki/content-slots.md`** — 另一 session 文案对齐清单(部分 slot 已随 /posts 删除)

## Day 6 / Day 7 剩余任务

### Step 5:qiaomu 子站部署(stoneyang 手动跑)

**fork 已 clone 到** `D:\projects\qiaomu-blog\`

按以下顺序执行(全部在 `D:/projects/qiaomu-blog/` 目录):

```bash
# 1. 装依赖
cd D:/projects/qiaomu-blog
npm install

# 2. 建本地 env 文件(改 4 个变量)
cp .env.example .env.local
# 然后编辑 .env.local,必填:
#   ADMIN_PASSWORD=<你选一个强密码,后台登录用>
#   ADMIN_TOKEN_SALT=<随机 32 字符,openssl rand -hex 16 生成>
#   AI_CONFIG_ENCRYPTION_SECRET=<另一个随机 32 字符,不能和 SALT 一样>
#   NEXT_PUBLIC_SITE_URL=https://blog.stoneyang.top

# 3. CF 登录(打开浏览器授权)
npx wrangler login

# 4. 自动建 D1 + R2 + 写 wrangler.local.toml
npm run cf:init -- --site-url=https://blog.stoneyang.top

# 5. 把 4 个 secrets 灌到 CF Workers
npx wrangler secret put ADMIN_PASSWORD -c wrangler.local.toml
npx wrangler secret put ADMIN_TOKEN_SALT -c wrangler.local.toml
npx wrangler secret put AI_CONFIG_ENCRYPTION_SECRET -c wrangler.local.toml
npx wrangler secret put AI_API_KEY -c wrangler.local.toml   # 填 OpenAI key 或兼容 endpoint key

# 6. 生成类型 + build + deploy
npm run cf-typegen
npm run build
npm run deploy
```

**部署完后**(一次性手动):

1. 拿到 deploy 输出的 worker URL(类似 `qiaomu-blog-xxx.<你的 CF 用户名>.workers.dev`)
2. CF Dashboard → stoneyang.top 域 → DNS → 加 `blog` CNAME 指向该 worker 域
3. CF Dashboard → Workers & Pages → 该 worker → Settings → Triggers → Custom Domains → 加 `blog.stoneyang.top`
4. 浏览器访问 `https://blog.stoneyang.top/admin`,用 `ADMIN_PASSWORD` 登录
5. 后台挑一套最简约主题,发一篇测试文验证

**卡壳止损**:2h 内不通就停,下次会话继续;不要陷入"深挖 CF config"

### Step 6:主站 deploy + 抛光(本 session 或下次都可)

**必做(下次会话优先级)**:
- [ ] 主站 Day 5+ 版本推上线:`cd D:/projects/stoneyang-top && npm run build && npx wrangler pages deploy dist`
- [ ] 移动端 DevTools 过一遍(首页 5 section + /about + 产品 + /projects)
- [ ] favicon 换 Apple 圆角方 SVG(当前是 AstroPaper 默认)
- [ ] 自定义 OG 分享图(当前 `public/astropaper-og.jpg` 是 Bauhaus)
- [ ] 绑定 `stoneyang.top` 自定义域名(告知 DNS provider)

**可选**:
- [ ] 详情页内层卡片从 Bauhaus 深度 Apple 化(当前"壳 Apple + 内 Bauhaus"混合)
- [ ] dark mode 精修(当前简单反色)

## 纪律提醒(每次会话开场必须遵守)

1. **禁止反复换视觉**:Apple 风已定,`previews/style-d-apple.html` 为 ground truth
2. **禁止拖延陷阱**:"我想研究一下..."的念头 = `feedback_tool_procrastination` 陷阱信号,默认拦截
3. **文案合规**:任何对外页面文字必须过 `Claude.md` 的"文案风格公理" — 禁用震惊/必看/爆款/10x/史上最等词
4. **60 分就发**:先跑通再优化,每天留一条 log 并可部署
5. **身份措辞不变量**:"一人公司创业实践者"主干不可调,任何新文案用这套词根

## 部署命令速查

```bash
# 主站(Astro + CF Pages)
cd D:/projects/stoneyang-top
npm run build
npx wrangler pages deploy dist

# 子站 blog.stoneyang.top (Next + CF Workers) — 见 Step 5 上面
cd D:/projects/qiaomu-blog
npm run deploy
```

## 关键路径

- 主站项目根: `D:\projects\stoneyang-top\`
- 子站 fork: `D:\projects\qiaomu-blog\`(已 clone,未部署)
- 项目 Claude.md: `D:\projects\stoneyang-top\Claude.md` ← **必读**
- 权威源头地图(Obsidian vault):`D:\2.知识体系\Obsidian\笔记库_V1.0\000-AgentOS\`
- 操作日志: `D:\projects\stoneyang-top\wiki\log.md`(倒序)
- 文案槽位清单: `D:\projects\stoneyang-top\wiki\content-slots.md`
- 全局 plan(Day 5+): `C:\Users\33625\.claude\plans\d-projects-stoneyang-top-1-scalable-cookie.md`
