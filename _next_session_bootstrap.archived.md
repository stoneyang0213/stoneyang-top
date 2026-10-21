# stoneyang.top 下次开工一键启动

> 每次新 Claude 会话开工**第一件事**: 读这个文件,再读 `Claude.md` 的"权威源头地图"+"文案风格公理"两段,再读 `wiki/log.md` 顶部第一条,再动手。

## 当前状态快照(2026-05-13 更新 · 多产品中枢架构 v0 实现完成)

**项目阶段**:阶段 3 实现 P0a-h 全部完成,**feat/multi-product-hub 分支有 7 commits 待 stoneyang 决定合并时机**。视觉迭代留待"内容固化后再调"(stoneyang 2026-05-13 拍定)。
**所在目录**:`D:\projects\stoneyang-top\`
**worktree**:`D:\projects\stoneyang-top\.worktrees\multi-product-hub`(feat 分支)
**github repo**:https://github.com/stoneyang0213/stoneyang-top (public)
**线上站点**:https://stoneyang-top.pages.dev/(Day 5+ 版本;feat 分支未合并未 deploy)
**自定义域**:`stoneyang.top` 仍待绑(DNS stoneyang 自跑)

## 本次 change 产出(2026-05-13)

完整 4 件套 + playground 在 `changes/2026-05-13-multi-product-hub/`:
- `proposal.md` — 触发 / 真问题 / scope-no / 现状基线 / 五年视角
- `spec.md` — 三层定义 C / 范式 A 扁平 / Posts C-2 并回主站 / 路由决策树 / 接入契约 6 条 / Posts 归宿
- `design.md` — 技术架构(Astro 5.16.6 Content Layer + safeUrl 安全约束) / design tokens 候选 c 拍定 / hotfix 流程 4 场景
- `tasks.md` — P0a-i / P1 / P2 / P3 / P4 阶段,35+ 原子任务
- `playground.html` — 扁平 vs 双层 视觉对比 mock(已用过)
- 已跑 `/gstack-plan-eng-review` 工程评审,P0 5 项修补全完成

## feat/multi-product-hub 分支 commits(2026-05-13)

```
9387d81 chore(nav): 文章导航并回主站 /posts(blog.stoneyang.top 作废)
763882c feat(posts): 新增 /posts 列表 + /posts/[slug] 详情 + 首篇上线笔记
80bb367 refactor(projects): projects.astro 改 collection 驱动 + 自动 detect github/飞书 badge
2c9805f refactor(products): index.astro 改 collection 驱动 + 新增 Career Compass/theme-reading 卡片(含 coming-soon 视觉)
9861704 feat(content): 迁 3 个 Projects 元数据到 collection
b9226a3 feat(content): 迁 4 个 Products 元数据到 collection(详细产品页保留独立 .astro)
7408cd9 feat(content): 立 products/projects/posts collections schema + safeUrl 安全约束
```

## 下次开工怎么继续(stoneyang 视野选)

### 路径 A · 视觉迭代(stoneyang 倾向)
1. cd `.worktrees/multi-product-hub` + `npm run dev`
2. 浏览器开 localhost:4321 看 4 个 Products 卡 + 1 个 coming-soon 卡 + /posts
3. 改 src/pages/products/index.astro 卡片样式(/产品卡片配色 / spacing / Hero 风格 …)
4. 一格一 commit

### 路径 B · 内容补充(stoneyang 拍定后做)
1. 把 stoneyang Inbox_Claude / Obsidian 已有公众号文章迁到 src/content/posts/<slug>.md
2. 替换占位文章 `multi-product-hub-launch.md` 或并存
3. 把 claude-code-playbook / exit-getnote-workflow 的 docsUrl 替换为真实飞书 URL
4. commit + 决定合并 feat → main 时机

### 路径 C · 完成 P0i 测试 gate(eng review 推荐,non-blocking)
1. 写 `scripts/check-links.ts`(tsx + gray-matter)
2. package.json 加 `"validate": "tsx scripts/check-links.ts"` + `"prebuild": "npm run validate"`
3. (可选)Playwright E2E 4 条(`tests/e2e/products.spec.ts`)
4. commit P0i 阶段

### 路径 D · 部署 + 自定义域绑定
1. 决定合并 feat → main(或 stay 在 feat 看视觉再合)
2. `npm run build && npx wrangler pages deploy dist --project-name=stoneyang-top`
3. stoneyang 手动:CF Pages 加 stoneyang.top 自定义域 + DNS 配置
4. Career Compass v2 子站绑 career-compass.stoneyang.top(P2 阶段)

### 路径 E · qiaomu-blog 目录清理(stoneyang 决策)
- C-2 拍定后 `blog.stoneyang.top` qiaomu fork 计划作废
- `D:\projects\qiaomu-blog\` 目录(已 clone 未部署)stoneyang 决定保留 / `rm -rf`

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
