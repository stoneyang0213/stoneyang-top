# Spec · stoneyang.top 多产品中枢架构

**关联 proposal**: `proposal.md`(§3.1 已拍 **候选 C · 重定义三层**)
**关联 design**: 待 spec 通过后填 `design.md`

---

## 0. 关键决策记录

### 0.1 三层定义(proposal §3.1 候选 C · 2026-05-13 拍定)

- **Products** — 公开发布给人用的(不论是否变现):AI 阅读 / Career Compass / theme-reading / 未来 AI 产品
- **Projects** — 内部 / 自用 / 学习沉淀(公开可 fork 的副产品):14 books wiki / Claude Code playbook / /exit workflow / team-kanban dogfooding / 派加税务工作台
- **Posts** — 文章(2026-05-13 拍定 **C-2 并回主站 `/posts`**;blog.stoneyang.top qiaomu fork 计划作废)

### 0.2 主站角色定位(2026-05-13 stoneyang 自述拍定)

**stoneyang.top = 宣传入口** —— 用户来"**看**",不来"**做事**"。
- 用户能在主站上"看到":我是谁 / 我做了什么 / 怎么联系我
- 用户**不能**在主站上"做事":测评 / 操作 / 填表 / 实时计算 全都不在主站发生
- 所有用户能"用"的产品 → 不在主站,而在子站 / 外链 / 主站静态介绍页

### 0.3 范式 A · 扁平(playground 对比后 2026-05-13 拍定)

**主站不为每个产品做单独的"介绍页 + 实际产品页"双层**。
- 卡片墙的 CTA **直接跳产品所在地**(子站 / 主站静态产品页 / github 外链),一步到位
- 不写"产品 X 是什么 / 给谁用"双层介绍页 — 这部分内容直接进卡片描述 + 产品本身的首屏
- 例外:主站路由 kind 的 Products(AI 阅读 / Agent OS)产品页 = 静态展示页 + CTA 跳出主站联系(加微信),不算双层

**为什么扁平**:一人公司养不动 N 个产品 × 介绍页;主站轻;卡片信息密度提高;产品页面自己承担"讲故事"职责。

### 当前清单按 C 落格

| 名称 | 层 | 当前部署 |
|---|---|---|
| AI 阅读课程 | Products | 主站 `/products/ai-reading`(占位页,内容待补) |
| Agent OS | Products | 主站 `/products/agent-os`(占位页,内容待补) |
| Career Compass v2 | Products | 独立 `career-compass-v2.stoneyang0213.workers.dev` |
| theme-reading 主题阅读 | Products | 未部署(W3 待开) |
| 14 books wiki | Projects | github `stoneyang0213/karpathy-mit-reading-wiki` |
| Claude Code playbook | Projects | 飞书文档 |
| /exit → Get笔记 workflow | Projects | 个人 hook(github 可公开?) |
| team-kanban dogfooding | Projects | 未部署 |
| 派加税务工作台 | Projects | localhost 本地 |

---

## 1. 路由位置契约(决策树 · 扁平范式)

### 1.0 coming-soon 卡片点击行为(2026-05-13 eng review P0.4 拍定)

**Given** Products 卡片 `status === 'coming-soon'`
**When** 主站 `/products` 矩阵渲染该卡片
**Then**:

- 整张卡片 `pointer-events: none` + `cursor: not-allowed`(整卡 disable,不响应点击)
- 卡片右上角标 "Coming soon" 徽章(浅色 pill,跟 kindBadge 区分)
- 卡片本身 opacity 略降(`0.7-0.8`),视觉上明显是"未上线"状态
- **不弹 toast / 不跳 placeholder 页** — 一人公司不养 toast 全局上下文,placeholder 页是空内容浪费

**Why disable 不弹 toast**:toast 需要全局 ToastContext,占新依赖;disable + 徽章是零依赖纯 CSS,一人公司维护成本最低。



**Given** 一个产品/项目要挂到 stoneyang.top
**When** 判断它的路由位置
**Then** 按以下**单一判断点**决策:

```
关键问题:用户在这个页面上"做事"吗?
(做事 = 填表 / 实时计算 / 生成报告 / 操作交互 / 登录保存)

├── Products(公开给人用)
│   ├── 用户来"做事" → 独立子站 <slug>.stoneyang.top
│   │   - 技术栈自由(Workers / Vue / Next / 任意)
│   │   - 主站静态站装不下后端 / DB / LLM,只能子站
│   │
│   └── 用户来"看" → 主站路由 /products/<slug>
│       - 主站 Astro 静态页,讲产品 + CTA 跳出主站联系
│       - 没有"介绍页 + 产品页"双层,这一页就是产品页
│
└── Projects(公开可 fork 的副产品)
    └── /projects 卡片墙直接外链 github / 飞书 / 第三方
        - 主站不为 Projects 写独立页
        - 例外:Projects 升级为公开产品 → 提级 Products,重走判断
```

**只有一个判断点**:"用户在这页面做事吗"。不要再分"技术栈"或"是否实时" — 这两个都是"做事"的副产物。

### 1.1 现有 9 个产品/项目落格

| 名称 | 落格 | URL | 用户在这做什么 |
|---|---|---|---|
| Career Compass v2 | **子站** | `career-compass.stoneyang.top` | 填测评 + LLM 生成报告(做事) |
| theme-reading 主题阅读 | **子站** | `theme.stoneyang.top` | 交互图谱 + 点亮节点(做事) |
| AI 阅读课程 | **主站路由** | `stoneyang.top/products/ai-reading` | 看介绍 + 加微信(只看) |
| Agent OS | **主站路由** | `stoneyang.top/products/agent-os` | 看介绍 + 加微信(只看) |
| 14 books wiki | **外链** | `github.com/stoneyang0213/karpathy-mit-reading-wiki` | 看 wiki(去 github 看) |
| Claude Code playbook | **外链** | 飞书文档 | 看文档(去飞书看) |
| /exit → Get笔记 workflow | **外链** | github(待公开) | 看 README(去 github 看) |
| team-kanban dogfooding | **外链**(自用阶段) | github 私 / 不展示 | 自用,不公开 |
| 派加税务工作台 | **不挂主站** | localhost 本地 | 自用,不公开 |

**统计**:2 子站 / 2 主站路由 / 3 公开外链 / 2 不展示。子站不是默认,反而少数。

---

## 2. 命名契约

**Given** 一个新产品/项目挂上来
**When** 给它命名
**Then**:

- **不预设语义维度** — "书房 / 之路 / 星图 / 通识 / 心智"这层不强约束,允许产品按自身气质选(比如 Career Compass = 工具名 / theme-reading = TBD)
- **跨产品调性统一**:真实 + 真诚 + 弱传播,禁用震惊/必看/爆款/10x/史上最(参考 memory `feedback_brand_voice`)
- **slug 全小写英文 + 短横线**,跟域名一致(`career-compass` / `theme-reading` / `ai-reading`)
- **中文产品名优先**(用户看的)+ **英文 slug**(URL 用),两者可不直译
- **命名归属判断必须先给候选让 stoneyang 拍**,Claude 不预设(memory `feedback_naming_needs_review`)

---

## 3. 卡片元数据契约(Astro content collections schema)

**Given** 主站要展示产品/项目矩阵
**When** content collection 定义 schema
**Then** 字段如下:

### 共同字段

```typescript
{
  title: string,           // 中文展示名
  slug: string,            // 英文 URL slug
  kind: 'products' | 'projects',
  status: 'live' | 'coming-soon' | 'sunset',
  desc: string,            // 一句话描述(≤ 60 字)
  coverImage?: string,     // 卡片封面(可选)
  orderIndex: number,      // 排序权重
  publishedAt: string,     // ISO date,上线时间
}
```

### Products 特有

```typescript
{
  productPage: SafeUrl,    // 必填:子站 URL(https://...) 或主站路由(/products/<slug>)
  primaryCta: {            // 主 CTA:试用 / 注册 / 加微信(卡片底部直接显示)
    label: string,
    href: SafeUrl,          // 扁平范式下:直接 = productPage 或更具体的入口 URL
  },
}

// SafeUrl 校验(防 open redirect / javascript: 注入)— design.md §2.1 实现
type SafeUrl = string // 必须 startsWith('/') 或 startsWith('https://')
```

**P0 安全约束**(2026-05-13 eng review P0.1 修补):productPage / primaryCta.href / repoUrl / docsUrl 全部 schema 层 refine 限定 protocol 为 `https://` 或 `/` 开头,**不允许** `http://` / `javascript:` / `data:` / `file:`。

**扁平范式下卡片墙渲染逻辑**:卡片底部的 CTA 文字 + 链接,直接指向 `primaryCta.href`(等于 `productPage`)。卡片墙点击 → 跳产品所在地,**不经过中间介绍页**。

**移除字段**(扁平不需要):
- ~~`secondaryCta`~~ — 双层范式的介绍页用,扁平不存在介绍页
- ~~独立介绍页内容字段~~(features / hero / lead 等)— 这些内容直接进卡片 desc(简版)+ 产品本身首屏(详版)

### Projects 特有

```typescript
{
  repoUrl?: string,        // github / gitlab
  docsUrl?: string,        // 飞书 / notion / readme
  // repoUrl 和 docsUrl 至少一个必填
}
```

### Posts 特有(C-2 拍定后)

```typescript
{
  title: string,
  slug: string,
  kind: 'posts',
  publishedAt: string,     // ISO date
  updatedAt?: string,
  tags: string[],          // ["AI 阅读", "一人公司", "创业实践"]
  excerpt: string,         // 摘要,列表页用
  coverImage?: string,
  draft: boolean,          // 草稿不渲染上线
}
```

**Posts 渲染**:
- 列表页 `/posts` — Astro content collection 自动生成,按 publishedAt desc 排
- 详情页 `/posts/<slug>` — markdown 渲染
- **不进 /products 矩阵 / 不进 /projects 卡片墙**,Posts 是独立第三类
- 主站导航增加 "文章"(替换原计划"文章 ↗"外链 blog 子站)

**写作工作流**(stoneyang 现有):
- markdown 文件直接放 `src/content/posts/<slug>.md`(或从 Get笔记 / Obsidian / stoneyang-writing skill 导出)
- git commit + push 自动 build
- **不要后台 CMS**(stoneyang 已有 Get笔记 + Obsidian + skill 流,不缺这个)

---

## 4. 视觉一致性契约

**Given** Products 走独立子站
**When** 子站渲染首屏
**Then** 必须满足:

1. **共享 design tokens**:字体栈 / 主色 / 圆角 / spacing scale 跟主站 Apple 风一致(`previews/style-d-apple.html` 为 ground truth)
2. **首屏头部 visible**:子站 logo / 名称 + "← stoneyang.top" 回流 链(见 §5)
3. **不强制照搬主站 Hero** — 子站可以有自己的 Hero,但配色/字体不能跳
4. **暗色模式** — 默认跟主站一致(深色 = 系统跟随)

**技术手段**(待 design.md 细化):
- 候选 a:发布共享 npm package `@stoneyang/design-tokens`,各子站 import
- 候选 b:CSS variables 通过共享 CDN URL 注入
- 候选 c:手动 copy + lint 校验(简单但易漂移)

---

## 5. 跨产品导航契约

**Given** 用户在 Products 子站
**When** 想回到中枢或跳到其他产品
**Then** 子站必须提供:

1. **顶部回流链** — "← stoneyang.top" 文字链或 logo,左上角(强制)
2. **底部 find-me** — 个人微信号 + 公众号二维码 / 链接(强制)
3. **可选顶部导航** — "其他产品"下拉,列同层 Products(非强制,大产品可不放)
4. **页脚版权** — `© stoneyang | 一人公司创业实践者`(强制)

**主站 → 子站方向**:
- `/products` 卡片点击直跳 `productPage`(子站完整 URL),不开新窗
- 卡片右上角标 ↗ 图标暗示外站

---

## 6. 数据共享契约

**Given** 多个 Products 子站
**When** 用户跨产品访问
**Then**:

1. **localStorage 不共享**(跨子域默认隔离,不做技术绕过)
2. **不做 SSO / 跨产品账户**(一人公司不养这个复杂度)
3. **统计可共享**:GA / Umami 跨域读各子站数据 → 主站隐藏管理页聚合(可选,v0 不做)
4. **主站友链区**(/find-me 或 footer)硬编码各 Products URL,不动态拉

---

## 7. Posts 归宿(2026-05-13 拍定 C-2)

**stoneyang 拍 C-2 · 并回主站 `/posts`**。

### 决策含义

- **删除原 2026-04-23 决策**(/posts 删 + 改外链 blog 子站)— 决策反转
- **blog.stoneyang.top qiaomu fork 计划作废** — 18 天没部署即是信号
- 主站 IA 加回 `/posts`(Astro content collection 驱动)
- 主站顶部导航 "文章 ↗" 改为 "文章"(去掉 ↗ 外链标识,变成主站内部跳转)

### 现有 qiaomu fork 处理

- 路径:`D:\projects\qiaomu-blog\`
- 状态:已 clone,未部署,未推 github
- **Claude 不主动删** — 等 stoneyang 确认后手动 `rm -rf` 或保留(他自己决定)
- 关联 memory `project_stoneyang_top_website` 里 blog 子站段落要更新为"作废"

### 为什么 C-2 对(归档决策理由)

1. **18 天没部署 = stoneyang 不积极的硬信号** — 不要假装这个偏好不存在
2. **扁平范式 + 主站做宣传入口** — Posts 并回主站跟整体架构同向
3. **写作工作流已经稳定** — Get笔记 + Obsidian + stoneyang-writing skill 已是 stoneyang 的 writing stack,后台 CMS 解决的"不会写 markdown"问题不存在
4. **一套部署比两套省力** — 一人公司原则
5. **后台 CMS 的真实价值在动态功能**(会员/评论/订阅),目前主站没这层需求,加 blog 子站属于过度准备

---

## 8. ADDED / MODIFIED / REMOVED Requirements

### ADDED
- `src/content/products/` collection(矩阵元数据,**不替代**详细 .astro 产品页)
- `src/content/projects/` collection(替代当前 `projects.astro` 内的硬编码数组)
- `src/content/posts/` collection(新增,§7 C-2 拍定)
- `src/pages/posts/index.astro` + `src/pages/posts/[slug].astro`(文章列表 + 详情)
- 路由位置决策树(§1)进入 `Claude.md` 文案风格公理隔壁,作为产品上新 SOP
- 接入契约 spec 写到 `Claude.md` 引用

### MODIFIED
- `src/pages/products/index.astro` 改为从 content collection 渲染(替代当前 hardcode product-os / product-reading)
- `src/pages/projects.astro` 改为从 collection 渲染(替代当前 hardcode projects 数组)
- 主站顶部导航 "文章 ↗" 改为 "文章"(去掉外链 ↗,变主站内部跳转)
- `_next_session_bootstrap.md` 里 Step 5 qiaomu 子站部署计划移除

### KEPT(2026-05-13 修正,实现期发现)
- `src/pages/products/ai-reading.astro` **保留**(745 行超详细产品页,collection 通过 productPage 字段跳过去)
- `src/pages/products/agent-os.astro` **保留**(独立产品页同理)

### REMOVED
- 当前 `/products/index.astro` 和 `/projects.astro` 内的 hardcode 数组(迁移到 collection)
- **`blog.stoneyang.top` qiaomu fork 部署计划**(§7 C-2 拍定,反转 4/23 决策)
- `D:\projects\qiaomu-blog\` 目录(可保留可手动清理,stoneyang 决定)

---

## 9. 验收标准(v0 done 判定)

按 proposal §4 五件套:

- [x] §0 三层分法对账完成 → ✓ 2026-05-13 拍 C
- [x] §0.3 范式选择 → ✓ 2026-05-13 拍 A · 扁平
- [x] §7 Posts 归宿拍定 → ✓ 2026-05-13 拍 C-2 并回主站
- [ ] §1-§6 接入契约 spec 写完 + stoneyang 通读签收(spec 已写,**待 stoneyang 通读**)
- [ ] §8 IA delta 落到 Astro content collections schema 代码(进 design + tasks)
- [ ] **示范挂载 1**:Career Compass v2 按 §1-§6 挂到 `/products` 矩阵(子站独立,主站卡片接入)— 含 §4 视觉一致性达标
- [ ] **示范挂载 2**:theme-reading 占位卡进 `/products` 矩阵 status=`coming-soon`(W3 启动前先占坑)
- [ ] **新增**:`/posts` collection 通,迁 1 篇示范文章(可后续做)
- [ ] **新增**:主站导航 "文章 ↗" 改 "文章"
