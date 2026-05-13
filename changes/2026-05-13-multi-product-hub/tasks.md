# Tasks · stoneyang.top 多产品中枢架构

**关联 design**: 全部签收(§1-7,§3 拍定 c · 手动 copy + lint)
**纪律**: 一条 ≤ 5 分钟 · 一格一 commit(可合并相邻强相关的) · commit 格式 `type(scope): 描述`(中文)
**worktree**: `git worktree add .worktrees/multi-product-hub -b feat/multi-product-hub`

---

## P0 · 主站 collections 化(本 change 核心,本次会话可启动)

### P0a · Schema 立项(15 min, 1 commit)

- [ ] **T0a.1** `mkdir src/content/products src/content/projects src/content/posts`(1 min)
- [ ] **T0a.2** 新建 `src/content.config.ts`,写 `safeUrl` refine helper(P0.1 安全约束)+ baseSchema + products schema(按 design.md §2.1)(5 min)
- [ ] **T0a.3** 追加 projects schema(用 safeUrl + `.refine` 校验 repoUrl/docsUrl 至少一个)(3 min)
- [ ] **T0a.4** 追加 posts schema + `export const collections`(3 min)
- [ ] **T0a.5** 运行 `npm run sync`(astro sync)验证 schema 编译过 + 类型生成(3 min)
- [ ] **commit**: `feat(content): 立 products/projects/posts collections schema`

### P0b · 迁 Products 数据(15 min, 1 commit)

- [ ] **T0b.1** `src/content/products/ai-reading.md` frontmatter — `routing: route, hero.lead + features`(5 min)
- [ ] **T0b.2** `src/content/products/agent-os.md` 同上(5 min)
- [ ] **T0b.3** `src/content/products/career-compass.md` — `routing: sub, productPage: https://career-compass.stoneyang.top`(占 URL 名,DNS 还没绑)(3 min)
- [ ] **T0b.4** `src/content/products/theme-reading.md` — `routing: sub, status: coming-soon, productPage: https://theme.stoneyang.top`(3 min)
- [ ] **commit**: `feat(content): 迁 4 个 Products 到 content collection`

### P0c · 迁 Projects 数据(10 min, 1 commit)

- [ ] **T0c.1** `src/content/projects/14-books-wiki.md` — `repoUrl: github.com/stoneyang0213/karpathy-mit-reading-wiki`(3 min)
- [ ] **T0c.2** `src/content/projects/claude-code-playbook.md` — `docsUrl: <飞书文档 URL>`(stoneyang 提供 URL)(3 min)
- [ ] **T0c.3** `src/content/projects/exit-getnote-workflow.md` — `repoUrl 或 docsUrl`(3 min)
- [ ] **commit**: `feat(content): 迁 3 个 Projects 到 collection`

### P0d · 改 /products 卡片墙(20 min, 1 commit)

- [ ] **T0d.1** Read 现有 `src/pages/products/index.astro` 看现状(3 min)
- [ ] **T0d.2** import `getCollection`,加 `const products = await getCollection('products')`(3 min)
- [ ] **T0d.3** 按 `orderIndex` 排序 + 过滤 `status !== 'sunset'`(3 min)
- [ ] **T0d.4** 卡片渲染 — title / desc / kindBadge(routing) / primaryCta.label + href(5 min)
- [ ] **T0d.5** `status === 'coming-soon'` 时禁用卡片点击 + 加 "coming soon" 角标(3 min)
- [ ] **T0d.6** 本地 dev 跑 / 浏览器看 /products 渲染正确(3 min)
- [ ] **commit**: `refactor(products): index.astro 改 collection 驱动`

### ~~P0e · 新增 [slug].astro 动态路由~~ — **CANCELLED 2026-05-13**

**理由**:Read 现有 `ai-reading.astro` (745 行) + `agent-os.astro` 后,这俩是**超详细自定义产品页**(7-8 段独特 section + 大量自定义 CSS),不适合塞 collection markdown body 或 hero.features。改为**保留两个独立 .astro 不动**,collection 只做矩阵元数据 + 卡片跳转。详见 design.md §1.3 修正段。

工作量节省 ~25 min / 1 commit。

### P0f · 改 /projects 外链卡片墙(10 min, 1 commit)

- [ ] **T0f.1** Read 现有 `src/pages/projects.astro`(2 min)
- [ ] **T0f.2** import `getCollection('projects')` + 排序(3 min)
- [ ] **T0f.3** 卡片渲染 — title / desc / `<a href={repoUrl || docsUrl} target="_blank" rel="noopener">`(3 min)
- [ ] **T0f.4** 卡片 ↗ 图标暗示外链(2 min)
- [ ] **T0f.5** 本地 dev 验证 /projects 跳转正确(2 min)
- [ ] **commit**: `refactor(projects): 改 collection 驱动`

### P0g · 新增 Posts 路由(20 min, 1 commit)

- [ ] **T0g.1** 新建 `src/pages/posts/index.astro` — `getCollection('posts')` + 过滤 `!draft` + 按 publishedAt desc(5 min)
- [ ] **T0g.2** 列表渲染 — title / excerpt / publishedAt / tags(5 min)
- [ ] **T0g.3** 新建 `src/pages/posts/[slug].astro` — `getStaticPaths` 从 posts collection(3 min)
- [ ] **T0g.4** 详情渲染 — title / publishedAt / `<Content />` markdown body(5 min)
- [ ] **T0g.5** 从 Inbox_Claude 或 stoneyang-writing 已有产出选 1 篇放 `src/content/posts/<slug>.md`(5 min)
- [ ] **commit**: `feat(posts): 新增 Posts collection + 列表/详情路由`

### P0h · 导航 + build 通(10 min, 1 commit)

- [ ] **T0h.1** Grep `文章 ↗` 找到导航定义文件(可能在 Layout 或 Header 组件)(2 min)
- [ ] **T0h.2** 改"文章 ↗"为"文章",href 从外链改 `/posts`(2 min)
- [ ] **T0h.3** `npm run build` 通过(若 astro check 报错就修)(5 min)
- [ ] **T0h.4** 本地 preview 跑 `npm run preview`,手测 /, /about, /products, /products/ai-reading, /projects, /posts, /posts/<slug>(5 min)
- [ ] **commit**: `chore(nav): 文章导航并回主站 + 全链路 build 通`

### P0i · 测试 + 安全 gate(P0.2 eng review 新加,30 min, 2 commits)

#### P0i-1 · Schema + 内容校验(15 min, 1 commit)

- [ ] **T0i.1** 写 `scripts/validate-content.ts` — 跑 `getCollection('products') + getCollection('projects') + getCollection('posts')` 全量加载,任何 schema 校验失败 → exit 1(5 min)
- [ ] **T0i.2** 写 link checker — 对所有 productPage / primaryCta.href / repoUrl / docsUrl 跑 `fetch(url, {method: 'HEAD'})`,非 2xx/3xx 警告(主站路由 `/...` 跳过)(5 min)
- [ ] **T0i.3** package.json scripts 加 `"validate": "tsx scripts/validate-content.ts"` + `"prebuild": "npm run validate"`(让 validate 自动跑在 build 前)(2 min)
- [ ] **T0i.4** 本地跑一次 `npm run validate` 通过(3 min)
- [ ] **commit**: `feat(ci): content schema 校验 + link checker(P0.1 + P0.2)`

#### P0i-2 · Playwright E2E 4 条(15 min, 1 commit)— 可选,若觉得过度可降到 P1

- [ ] **T0i.5** `npm i -D @playwright/test`(3 min)
- [ ] **T0i.6** `npx playwright install chromium`(可能 100+ MB,弱网时跳)(若跳走则改 P1)(5 min)
- [ ] **T0i.7** 写 `tests/e2e/products.spec.ts` — 4 条:卡片数 == live products / `/products/ai-reading` 200 / `/products/career-compass` 404(routing=sub) / `coming-soon` 卡片 pointer-events=none(5 min)
- [ ] **T0i.8** 本地 `npx playwright test` 通过(3 min)
- [ ] **commit**: `test(e2e): products 矩阵 + coming-soon 行为 + 动态路由 4 条`

**降级路径**(P0i-2 觉得过度):跳过 Playwright,改成 `npm run preview` 后用 curl 手测 — 但 T0i.7 的 4 个 assertion 至少要走一遍,写进 `wiki/qa-checklist.md` 当下次 deploy 前的人工 gate。


---

## P1 · Design tokens + 主站部署(下一会话或本会话 stoneyang 自评)

### P1a · Design tokens(20 min, 1 commit)

- [ ] **T1a.1** Read `previews/style-d-apple.html`,提取实际 token 值(字体栈 / 颜色 / 圆角 / spacing)(5 min)
- [ ] **T1a.2** 新建 `src/styles/design-tokens.css`,写完整 `:root` variables(5 min)
- [ ] **T1a.3** 主站 Layout 顶部 import design-tokens.css(2 min)
- [ ] **T1a.4** 新建 `wiki/design-tokens-sync.md` — 列出"子站清单 + 同步检查项"(给候选 c 的 lint 用)(5 min)
- [ ] **T1a.5** `npm run build` 通(3 min)
- [ ] **commit**: `feat(design): design tokens source of truth + 子站同步清单`

### P1b · 主站部署(stoneyang 自跑)

- [ ] **T1b.1** `npm run build` + `npx wrangler pages deploy dist --project-name=stoneyang-top`
- [ ] **T1b.2** 线上手测 stoneyang-top.pages.dev 全链路
- [ ] **T1b.3** [stoneyang DNS 操作] 在 DNS provider 加 stoneyang.top A/CNAME 记录指 CF Pages
- [ ] **T1b.4** [stoneyang CF 操作] CF Pages 项目加 stoneyang.top 自定义域
- [ ] **T1b.5** 等 DNS 生效后访问 https://stoneyang.top 验证(可能 5min - 24h)

---

## P2 · Career Compass 接入(下次开工或独立 sprint)

### P2a · 子域绑定(stoneyang 自跑)

- [ ] **T2a.1** [stoneyang DNS] 加 `career-compass.stoneyang.top` CNAME → CF Workers
- [ ] **T2a.2** [stoneyang CF] career-compass-v2 worker 加 custom domain

### P2b · Design tokens 同步到子站(10 min, 1 commit @ career-compass-v2 repo)

- [ ] **T2b.1** `cp stoneyang-top/src/styles/design-tokens.css → career-compass-v2/<合适路径>`(2 min)
- [ ] **T2b.2** career-compass-v2 全局 import design-tokens.css(进 Astro 或 Vite 入口)(5 min)
- [ ] **T2b.3** 视觉过渡 QA:主站 /products 点 Career Compass 卡片 → 子站,字体/配色/圆角一致(3 min)
- [ ] **commit (career-compass-v2 repo)**: `feat(design): 接入主站 design tokens`

### P2c · 主站 URL 切自定义域(2 min, 1 commit)

- [ ] **T2c.1** 改 `src/content/products/career-compass.md` 的 `productPage` + `primaryCta.href` 从 `career-compass-v2.stoneyang0213.workers.dev` 切到 `career-compass.stoneyang.top`(1 min)
- [ ] **T2c.2** 主站重新 build + deploy(3 min)
- [ ] **commit**: `chore(content): career-compass URL 切自定义域`

---

## P3 · 清理 + 收尾(各 5 min)

- [ ] **T3.1** stoneyang 决定 `D:/projects/qiaomu-blog/` 留删(本人决策)
- [ ] **T3.2** 更新 `Claude.md` 加"产品上新 SOP"段(引用决策树 spec §1)(5 min)
- [ ] **T3.3** 更新 `_next_session_bootstrap.md`(新 IA / collections / milestones)(5 min)
- [ ] **T3.4** 写本 change 完工记录进 `wiki/log.md`(5 min)
- [ ] **commit**: `docs(change): 多产品中枢架构 v0 完工 log`

---

## P4 · 未来占坑(本 change 不做)

- [ ] theme-reading 子站做完(W3+) → 绑 theme.stoneyang.top + 接 design tokens(走 P2 同样流程)
- [ ] 新增 Products 时按"产品上新 SOP"走决策树
- [ ] 子站 ≥ 3 + 发生过 design tokens 漂移事故 → 升级到候选 b(CDN URL)

---

## 工作量估算

| 阶段 | 总时长 | commits 数 | 是否依赖 stoneyang |
|---|---|---|---|
| P0a-h (collections 化) | ~**100 min** ≈ 1.7h | **7 个**(P0e 取消) | 只在 T0c.2 需要飞书文档 URL |
| **P0i (测试 + 安全 gate)** | **~30 min** | **2 个** | **不需要(Claude 可跑)** |
| P1a (design tokens) | ~20 min | 1 个 | 不需要 |
| P1b (主站部署) | ~30 min | — | DNS 操作必须 stoneyang |
| P2a (子域绑定) | ~10 min | — | DNS + CF 必须 stoneyang |
| P2b/c (子站接入) | ~15 min | 2 个 | 不需要(Claude 可跑) |
| P3 (清理) | ~20 min | 1 个 | T3.1 stoneyang 决策 |

**P0 全部一晚搞定可行**(~2.5h / 10 commits / 一个 PR)。
**P1-P3** 视 stoneyang 节奏分散下次会话或独立 sprint。
