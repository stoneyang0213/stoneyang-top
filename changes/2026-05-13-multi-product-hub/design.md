# Design · stoneyang.top 多产品中枢架构

**关联 spec**: 全部签收(§0/1/3/7/8/9)
**关联 proposal**: §4 v0 五件套
**Astro 版本**: 5.16.6(实测,memory 之前写"6"作废)
**Tailwind 版本**: 4.1.18

---

## 1. 技术架构总览

### 1.1 数据流

```
内容来源(stoneyang 写)
  ↓
src/content/
  ├── products/<slug>.md      ← 9 个产品/项目的元数据 + 简介(frontmatter + body)
  ├── projects/<slug>.md
  └── posts/<slug>.md         ← 文章(C-2 拍定)
  ↓
src/content.config.ts          ← zod schema 校验 + glob loader
  ↓
Astro Content Collections API  ← getCollection() / getEntry()
  ↓
src/pages/                     ← 页面渲染
  ├── products/
  │   ├── index.astro          ← 卡片墙(扁平:点卡片直跳 productPage)
  │   └── [slug].astro         ← 主站路由 kind 的静态产品页(ai-reading / agent-os)
  ├── projects.astro            ← 外链卡片墙
  ├── posts/
  │   ├── index.astro          ← 文章列表
  │   └── [slug].astro         ← 文章详情(markdown 渲染)
  └── ... (index / about / search 不动)
  ↓
build(astro build)
  ↓
dist/(静态 HTML)
  ↓
CF Pages 部署 → stoneyang-top.pages.dev
                  + stoneyang.top(自定义域待绑)
```

### 1.2 主站只读子站,不耦合

各 Products 子站(Career Compass / theme-reading)是**完全独立的项目**:
- 各自 repo / 各自 CF Pages 项目 / 各自部署
- 主站只在 `productPage` 字段里存 URL,**不调用子站 API,不嵌入子站内容**
- 视觉一致性靠 §3 design tokens 单向同步(主站 → 子站),不靠运行时通信

### 1.3 目录结构(新增)

**2026-05-13 修正(实现期发现)**:Read 现有 `ai-reading.astro` (745 行) + `agent-os.astro` 后,**这两个是超详细自定义产品页**(7-8 段独特 section + 大量自定义 CSS),不适合塞 markdown body 或 hero.features 数组。**保留为独立 .astro,collection 只做矩阵元数据**。

```
D:/projects/stoneyang-top/
├── src/
│   ├── content.config.ts     ← 新增:collection schema 入口
│   ├── content/              ← 新增:数据目录
│   │   ├── products/         ← 4 个 Products 元数据
│   │   │   ├── ai-reading.md       (productPage: /products/ai-reading → ai-reading.astro)
│   │   │   ├── agent-os.md         (productPage: /products/agent-os → agent-os.astro)
│   │   │   ├── career-compass.md   (productPage: 子站 URL)
│   │   │   └── theme-reading.md    (productPage: 子站 URL, status: coming-soon)
│   │   ├── projects/         ← 3 个公开 Projects
│   │   │   ├── 14-books-wiki.md
│   │   │   ├── claude-code-playbook.md
│   │   │   └── exit-getnote-workflow.md
│   │   └── posts/            ← 首批 1-2 篇示范文章
│   │       └── <first-post>.md
│   ├── pages/
│   │   ├── products/
│   │   │   ├── index.astro       ← 改:collection 驱动(替代 hardcode 数组)
│   │   │   ├── ai-reading.astro  ← 保留(745 行独立产品页)
│   │   │   └── agent-os.astro    ← 保留(独立产品页)
│   │   ├── projects.astro        ← 改:collection 驱动
│   │   └── posts/                ← 新增
│   │       ├── index.astro
│   │       └── [slug].astro
│   └── styles/
│       └── design-tokens.css      ← §3 拍定方案 c 时新增(P1a 阶段)
```

### 1.4 旧文件清理

- `src/pages/products/ai-reading.astro` → **保留**(超详细独立产品页,collection 通过 productPage 字段跳过去)
- `src/pages/products/agent-os.astro` → **保留**(同上)
- 顶部导航 `文章 ↗` → 改为 `文章`(去掉 ↗,跳主站 `/posts`)

---

## 2. Content Collections Schema

### 2.1 `src/content.config.ts`

```typescript
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// === P0.1 安全约束(eng review)===
// 防 open redirect / javascript: / data: / file: 注入
const safeUrl = z.string().refine(
  s => s.startsWith('/') || s.startsWith('https://'),
  { message: 'URL 只允许 https:// 或相对路径(/...)' }
);

// 共同字段
const baseSchema = z.object({
  title: z.string(),                    // 中文展示名
  slug: z.string().optional(),          // 默认从文件名取
  status: z.enum(['live', 'coming-soon', 'sunset']).default('live'),
  desc: z.string().max(80),             // 一句话描述,卡片显示
  coverImage: safeUrl.optional(),
  orderIndex: z.number().default(100),  // 排序权重(小在前)
  publishedAt: z.coerce.date(),
});

const products = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/products' }),
  schema: baseSchema.extend({
    kind: z.literal('products').default('products'),
    routing: z.enum(['sub', 'route']),   // 子站 或 主站路由
    productPage: safeUrl,                // 子站 URL(https://...) 或主站路由(/products/<slug>)— P0.1 protocol 限定
    primaryCta: z.object({
      label: z.string(),
      href: safeUrl,                     // P0.1 protocol 限定
    }),
    // route kind 独有:产品页详情字段(主站静态页用)
    hero: z.object({
      lead: z.string(),                  // 产品页头部一段话
      features: z.array(z.object({
        h: z.string(),
        p: z.string(),
      })).optional(),
    }).optional(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: baseSchema.extend({
    kind: z.literal('projects').default('projects'),
    repoUrl: safeUrl.optional(),         // P0.1 protocol 限定
    docsUrl: safeUrl.optional(),         // P0.1 protocol 限定
  }).refine(data => data.repoUrl || data.docsUrl, {
    message: 'projects 必须有 repoUrl 或 docsUrl 至少一个',
  }),
});

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: baseSchema.extend({
    kind: z.literal('posts').default('posts'),
    // P0.3 tags:暂不约束(2026-05-13 eng review)。积累 5+ 篇后升级为 z.enum([...TAGS])
    // TODO: 满 5 篇 Posts 后建立 src/content/tags.ts 作 source of truth,改这里为 z.array(z.enum([...TAGS]))
    tags: z.array(z.string()).default([]),
    excerpt: z.string().max(200),
    updatedAt: z.coerce.date().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { products, projects, posts };
```

### 2.2 frontmatter 示例

#### Products(子站)
```markdown
---
title: 职业测评 · Career Compass
desc: Holland + MBTI + 工作价值观三极测评,AI 生成职业规划报告
routing: sub
productPage: https://career-compass.stoneyang.top
primaryCta:
  label: 立即测评
  href: https://career-compass.stoneyang.top
publishedAt: 2026-05-12
orderIndex: 10
status: live
---

(body 可选,扁平范式下不渲染独立介绍页,body 留空或写迁移备注)
```

#### Products(主站路由 kind)
```markdown
---
title: AI 阅读课程
desc: 面向普罗大众的 AI 时代深度阅读方法课,4 课时
routing: route
productPage: /products/ai-reading
primaryCta:
  label: 加微信咨询
  href: weixin://...  # 或加微信弹层 trigger
publishedAt: 2026-04-15
orderIndex: 20
status: live
hero:
  lead: "用《杀死一只知更鸟》带你走完 4 课时,从泛读到深度阅读"
  features:
    - h: 4 课时教案
      p: 经典文本为案例,从泛读到深读
    - h: AI 工具配套
      p: Claude / GPT 阅读工作流模板
    - h: B2B2C 授权
      p: OPC 从业者可授权使用
---

(body 是产品页正文 markdown,渲染在 [slug].astro 里)
```

#### Projects
```markdown
---
title: 14 books wiki
desc: Karpathy 推荐的 14 本书 LLM-aided 阅读 wiki,32 张笔记
repoUrl: https://github.com/stoneyang0213/karpathy-mit-reading-wiki
publishedAt: 2026-04-13
orderIndex: 10
status: live
---
```

#### Posts
```markdown
---
title: 文章标题
desc: 一句话副标题
excerpt: 文章摘要 80-200 字,列表页用
tags: [AI 阅读, 一人公司]
publishedAt: 2026-05-13
draft: false
---

文章正文 markdown ...
```

---

## 3. 跨子站视觉一致性(stoneyang 拍 a/b/c)

### 共同的 design tokens 内容

```css
:root {
  /* 字体 */
  --font-ui: -apple-system, BlinkMacSystemFont, "Inter", "Noto Sans SC", system-ui, sans-serif;
  --font-mono: "SF Mono", "JetBrains Mono", Consolas, monospace;

  /* 配色(Apple 风) */
  --color-bg: #ffffff;
  --color-bg-dark: #0a0a0a;
  --color-fg: #1d1d1f;
  --color-fg-dark: #f0f0f0;
  --color-accent: #0a84ff;

  /* 圆角 / spacing / shadow */
  --radius: 16px;
  --radius-sm: 10px;
  --spacing-unit: 4px;
}
```

(实际值以主站 `previews/style-d-apple.html` 为 ground truth,迁移时从那提取)

### 三选一(2026-05-13 拍定 **c · 手动 copy + lint**)

#### 候选 a · npm package `@stoneyang/design-tokens`
- 主站 + 子站各 `npm install @stoneyang/design-tokens`
- 改动:发 npm 流程 / version bump / 各子站升级
- **优点**:版本可控、可 typed export
- **缺点**:重 / 一人公司不该养 npm 仓 / 改一个值要发新版本
- **何时升级到 a**:子站 ≥ 5 个时

#### 候选 b · CDN URL CSS variables
- 把 `design-tokens.css` 部署到一个公开 URL(比如 `https://stoneyang.top/design-tokens.css` 或独立 CF Pages)
- 子站在 `<head>` 写 `<link rel="stylesheet" href="https://...design-tokens.css">`
- **优点**:中等重 / 改一个值所有子站自动生效 / 不需要 npm
- **缺点**:CDN 故障时子站样式裸奔 / 缓存控制复杂 / 跨域要 CORS
- **何时升级到 b**:子站 3-5 个时

#### 候选 c · 手动 copy + lint(推荐)
- 主站维护 `src/styles/design-tokens.css` 为 source of truth
- 子站新建时手动 copy 一份到子站 repo
- 改动主站 tokens 时,通过 git grep 列出所有子站清单,手动同步各 repo
- **优点**:最轻 / 零运维 / 子站完全独立 / git 历史清晰
- **缺点**:易漂移(改了主站忘了同步子站)
- **缓解**:加 git hook 或 CI 检查 tokens 文件 hash;每次主站改 tokens 后写 log 提醒人工同步
- **何时升级**:子站 ≥ 3 个 + 实际发生过漂移事故,再升 b

### 我的判断(给 stoneyang 参考,不替你拍)

倾向 **c · 手动 copy**:
- 当前子站数 = 2(Career Compass + theme-reading 占位)
- 未来 1 年估计 ≤ 5 个
- 一人公司不要养 npm publish 流程
- 漂移问题靠"改 tokens 时 grep 一次"的 5 分钟操作 cover

但你拍。**a / b / c 拍完我才能写 tasks.md §视觉一致性部分**。

---

## 4. 部署节奏(spec §9 验收对齐)

按依赖关系排序:

```
阶段 P0 · 主站 collections 化(本 change 核心,本周完成)
├── T0.1  新建 src/content/ + content.config.ts(schema)
├── T0.2  迁 9 个产品/项目到 .md(写 frontmatter)
├── T0.3  改 /products/index.astro 从 collection 渲染
├── T0.4  新增 /products/[slug].astro(动态路由,替换 ai-reading.astro + agent-os.astro)
├── T0.5  改 /projects.astro 从 collection 渲染
├── T0.6  新增 /posts/index.astro + [slug].astro
├── T0.7  改顶部导航 "文章 ↗" → "文章"
└── T0.8  本地 build 通过 + 手测 4 个矩阵入口能跳

阶段 P1 · 写文章 / design tokens / 部署(下周或视拍板)
├── T1.1  按 §3 拍定方案落 design tokens(c 方案是 copy 一份)
├── T1.2  写第 1 篇 Posts(从 Inbox_Claude 或 stoneyang-writing 已有产出导一篇)
├── T1.3  主站 wrangler pages deploy 推 stoneyang-top.pages.dev
└── T1.4  绑自定义域 stoneyang.top(stoneyang 操作 DNS)

阶段 P2 · 子站接入验证(本 change 验收必做)
├── T2.1  Career Compass 子站绑 career-compass.stoneyang.top(stoneyang 操作 DNS + CF Workers custom domain)
├── T2.2  Career Compass 子站接 §3 design tokens(c 方案 copy CSS)
└── T2.3  主站 → Career Compass 跳转链路通(从 /products 卡片点过去,UI 视觉过渡平滑)

阶段 P3 · 清理(收尾)
├── T3.1  删 src/pages/products/ai-reading.astro + agent-os.astro
├── T3.2  stoneyang 决定 D:/projects/qiaomu-blog/ 留删
└── T3.3  更新主站 Claude.md / _next_session_bootstrap.md / wiki/log.md

阶段 P4 · 未来(本 change 不做,占坑)
└── theme-reading 子站做完(W3+) → 绑 theme.stoneyang.top + 接 design tokens
```

---

## 5. 风险与回滚

| 风险 | 防御 | 回滚 |
|---|---|---|
| **A. Astro 5 Content Layer API 迁移踩坑** | 用稳定 glob loader,不用实验性 loader | 单 commit 单文件,有问题 git revert |
| **B. 9 个产品 frontmatter 写错 schema 不过** | zod schema 报错明确,build time 抓 | 修 .md frontmatter,不影响代码 |
| **C. /products/[slug].astro 替换 ai-reading.astro 时丢内容** | 迁移前 git mv 保留 history;先 copy 再删 | git revert |
| **D. design tokens 漂移** | 见 §3 候选 c 缓解 | n/a |
| **E. Career Compass 绑子域失败 / DNS 没生效** | 走 CF Workers custom domain UI,有完整 docs | 子域不通,主站 productPage 暂指原 worker URL,等 DNS 通了再换 |
| **F. blog.stoneyang.top 已有外链(公众号文章 / 推文里写过)突然 404** | C-2 决策反转的隐性代价。grep 一遍 stoneyang 历史推文/文章/账号矩阵看有没有引用 | 短期保留 qiaomu-blog 目录,长期 301 redirect blog.stoneyang.top → stoneyang.top/posts |

**风险 F · 2026-05-13 stoneyang 自查:没对外宣传过 blog.stoneyang.top,死链问题不存在。F 无风险。**

---

## 5.1 运行时回滚 hotfix 流程(2026-05-13 eng review P0.5 修补)

git revert 是"代码层"回滚,但**主站静态站 + 子站独立部署**架构下有几种"运行时"问题需要更细颗粒的 hotfix:

### 场景 A · Posts 内容写错了(typo / 信息错误 / 隐私泄露)

**严重度**:中(已对外可见)

```
1. 立即:改对应 src/content/posts/<slug>.md → 把 draft 设为 true(或修正错处)
2. `npm run build && npx wrangler pages deploy dist`(~3-5 min 上线)
3. 严重的(隐私 / 法律风险):CF Pages 后台手动 rollback 到上一次 deploy(秒级生效)
4. 记一笔进 wiki/log.md
```

**预防**:Posts publish 前过 stoneyang-writing skill 的 fingerprint gate;敏感信息 Read 一遍。

### 场景 B · Career Compass 子站 502 / 自定义域 DNS 出问题

**严重度**:高(用户跳过去白屏)

```
1. 主站 /products 卡片暂时跳不通,用户体验差
2. 改 src/content/products/career-compass.md 的 primaryCta.href
   从 https://career-compass.stoneyang.top
   切回 https://career-compass-v2.stoneyang0213.workers.dev/(原 worker URL,不依赖自定义域)
3. 主站 rebuild + redeploy(~3-5 min)
4. 子站修好后再切回自定义域
```

**预防**:绑自定义域前留 worker URL 备用;子站监控加 health check(P1)。

### 场景 C · 主站 collection schema 改动导致 build fail

**严重度**:中(没法发新版,但生产线上版本不受影响)

```
1. CF Pages 上次成功 deploy 还在线,不受影响
2. 本地 revert schema 改动 → 修 .md frontmatter → 重新 build
3. 不要"先改 schema 再迁 .md" — 应该"先迁 .md 适应新 schema 再切"
```

**预防**:tasks.md P0i 测试阶段加 `astro check + astro sync` CI gate(P0.2)。

### 场景 D · CF Pages 自身故障 / 账号被封

**严重度**:高(整站挂)

```
1. 短期:无能为力(等 CF 恢复)
2. 中期:备用 worker 部署到 Vercel / Netlify(repo 是公开 github,5-10 min 重部署)
3. DNS 切换到备用站(TTL 短 = 切得快)
```

**预防**:DNS TTL 设短(300s = 5 min);github repo 保持可一键部署到第二平台。

### 通用 hotfix checklist

```
[ ] 确认问题严重度(用户能否使用? 安全/隐私? 法律?)
[ ] 决定是 "回滚现版本"(CF rollback) vs "前向修复"(改代码 redeploy)
[ ] 如果改代码:小范围 git diff,不打包额外改动
[ ] 部署后立即手测受影响路径
[ ] 写进 wiki/log.md(包括根因 + 修复 + 预防项)
[ ] 真正紧急时:不走 "完美修复" 流程,先止血再优化
```

---

## 6. 五年视角

- **子站数量演进**:今 2 → 1 年内 ≤ 5 → 3 年 ≤ 10
- **design tokens 升级路径**:c 手动 → b CDN(子站 ≥ 3 + 实际漂移过) → a npm(子站 ≥ 10 或有协作者)
- **Posts 工作流演进**:markdown + git → 如有团队协作,可加 PR 流程 → 不上后台 CMS
- **collection schema 兼容性**:zod 字段加新加非破坏性,加 optional 即可;改字段语义要走新 change

**过度设计止损线**:本 change 出现 "ProductMountStrategy" / "AbstractRouter" 这种词立刻停手回到具体代码(proposal §6 风险 1)。当前 design.md 全程对着具体 .astro / .md 文件,没有抽象漂移。

---

## 7. 下一步

stoneyang 拍 §3 design tokens 三选一(a / b / c) → Claude 写 `tasks.md`(5 分钟原子任务 30+ 条) → 进阶段 3 实现。
