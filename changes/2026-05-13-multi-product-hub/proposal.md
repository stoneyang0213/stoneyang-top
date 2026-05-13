# Proposal · stoneyang.top 多产品中枢架构

**日期**: 2026-05-13
**作者**: stoneyang(对话产出,Claude 整理)
**Scope 模式**: 精挑扩展(IP 中枢定位不变,只在"如何承载多产品矩阵"这条线上做大)
**关联 memory**: `project_stoneyang_top_website` / `project_theme_reading` / `project_career_compass`
**关联现状日志**: `wiki/log.md` 2026-04-25 Day 6 条

---

## 1. 为什么做(why)

### 触发事件

2026-05-13 stoneyang 想把"主题阅读"挂到 stoneyang.top,问"独立子站 vs 路由"时迟疑 — 因为这不是一个产品的局部决策,而是 **未来 N 个产品都要面对的同一个问题**:

- Career Compass v2 已上线生产(独立 worker URL),怎么挂?
- 主题阅读 v1 待开 W3,怎么挂?
- 未来 AI 产品 / 项目 / 文章,怎么挂?

每个产品单独拍一次"独立子站 vs 路由"是浪费;而且不一致会让 IP 中枢叙事散掉。

### 真问题

**stoneyang.top 升级为"个人产品矩阵中枢"**(IP 中枢定位不变,但承载机制需要架构化):

- 主站负责:身份叙事 + 产品/项目矩阵入口 + 流量回流(到公众号 / 个人微信号)
- 各产品/项目:仍**独立部署**(技术栈自由),但**接入约定**统一
- 一次拍清"接入契约",未来 N 个产品按契约挂载,不再每次重拍

### 不做(scope-no)

- **不重想"stoneyang 是谁 / 该做什么产品"** — 一人公司创业实践者主干不动
- **不重做主站 Day 5+ 视觉** — Apple 风已定,`previews/style-d-apple.html` 为 ground truth
- **不把所有产品合并进主站 repo** — 各产品保持独立部署,主站只做矩阵入口

---

## 2. 现状基线(2026-05-13 实测)

### 主站(stoneyang-top)

- 代码: `D:\projects\stoneyang-top\`
- 部署: ✓ https://stoneyang-top.pages.dev(Day 5+ 已推)
- **自定义域**: ✗ stoneyang.top 还没绑(DNS 待 stoneyang 操作)
- 当前 IA:
  ```
  /                            首页(Hero + Evidence + Chambers + Products + Find-me)
  /about                       我是谁
  /products/                   产品矩阵入口
  /products/ai-reading         AI 阅读课程(占位页)
  /products/agent-os           Agent OS(占位页)
  /projects                    开源作品卡片墙
  /search                      Pagefind 搜索
  ```
- 子站 `blog.stoneyang.top`: ✗ 还没部署(qiaomu fork)

### 已存在的产品/项目(待对账)

| 名称 | 当前部署 | 性质 | memory 归类 | stoneyang 这次怎么说 |
|---|---|---|---|---|
| AI 阅读课程 | 主站 `/products/ai-reading` 占位 | Products | Products | 未提 |
| Agent OS | 主站 `/products/agent-os` 占位 | Products | Products | 未提 |
| Career Compass v2 | 独立 worker URL,已上线 | 测评 web app | 未明确 | "职业测评是产品" |
| 主题阅读 theme-reading | 未部署,W1+W2 完成 | 阅读产品 | Projects(4/24 pivot 为整线免费开源) | "主题阅读是产品" |
| 14 books wiki | github 公开 repo | 三平台已发 | Projects | 未提 |
| Claude Code playbook | 飞书文档 | 学习产出 | Projects | 未提 |
| /exit → Get笔记 workflow | 个人 hook | 工具 | Projects | 未提 |
| team-kanban | 未部署,80% 自用 | dogfooding | 未明确 | 未提 |
| 派加税务工作台 | 本地 localhost | 自用 | 未明确 | 未提 |
| 文章 | 计划走 blog.stoneyang.top | 内容 | 独立子站 | "文章等等也是" |

---

## 3. 待对账问题(必须先拍,不然 spec 写不下去)

### 3.1 三层分法是否稳

memory `project_stoneyang_top_website` 之前分法:
- **Products** = 能变现的(AI 阅读 / Agent OS)
- **Projects** = 创业实践者的证据,公开可 fork(14 books / Claude Code playbook / /exit)
- **文章** = 独立子站(blog.stoneyang.top)

stoneyang 2026-05-13 表述"职业测评、主题阅读都是我做的产品和项目,**包括文章等等都是**" — 三层混说,**层级判断可能不稳**。

#### 候选 A · 守住旧分法(Products / Projects / 文章三层)
- Career Compass → Projects(没收钱,创业实践者证据)
- theme-reading → Projects(整线免费开源)
- AI 阅读课程 → 保持 Products(目标变现)
- 优点:旧 IA 不动,改动最小
- 缺点:跟 stoneyang 这次"职业测评是产品"的直觉矛盾

#### 候选 B · 改为两层(Products / Projects)+ 文章并回主站
- Products 扩容:AI 阅读 + Career Compass + theme-reading + 未来 AI 产品
- Projects 收缩:只保留纯工具/工作流(14 books / Claude Code / /exit / team-kanban / tax-agent)
- 文章并回主站 `/posts`(blog.stoneyang.top fork 不再用)
- 优点:跟"我做的产品"直觉对齐
- 缺点:跟"Products = 能变现"的旧定义冲突;blog fork 沉没

#### 候选 C · 改为三层但重定义
- **Products** = 公开发布给人用的(无论是否变现):AI 阅读 / Career Compass / theme-reading
- **Projects** = 内部工具 / 自用 / 学习沉淀:14 books / Claude Code playbook / /exit / team-kanban / tax-agent
- **Posts** = 文章(blog.stoneyang.top 独立子站 不动 或 并回主站)
- 优点:跟"职业测评是产品"对齐,且保留三层结构
- 缺点:旧 Products 定义"能变现"被推翻

#### 候选 D · 不分 Products/Projects,统一叫 "Works"
- 主站 IA 改为 `/works/<slug>`,不区分性质
- 用 tag 区分:`#product` `#tool` `#sandbox`
- 优点:层级判断永远不会变得不稳
- 缺点:Products vs Projects 是个有用的对外信号(产品=邀请你用,项目=分享我做的);全砍掉损失叙事

**stoneyang 拍 A / B / C / D。**

### 3.2 接入契约(三层分法拍完再写)

每个产品挂上来要满足什么约定 — 命名 / 卡片字段 / 部署位置(主站路由 vs 子站) / 视觉一致性 / 跨产品导航 / 跨子域 localStorage 共享 …

(等 3.1 拍完后展开)

### 3.3 主题阅读这一个产品的派生决策

- 命名(之前讨论"书房不合适"已经在跑)
- 交互形式(之前 D3 图谱 + 点亮机制不满意)
- 4/24 pivot W1+W2 已沉淀 37 节点 + 21 edges 如何继承

(本 change 不解决这层,留到 `D:\projects\theme-reading\changes\<date>-接入新架构\`)

---

## 4. 最小 v0(scope-no 后剩什么)

**v0 交付物**:

1. 三层分法对账完成(3.1 拍定 A/B/C/D)
2. 接入契约 spec 写出来(3.2 GWT 描述每个产品挂上来要满足什么)
3. 主站 IA delta(`/products/` `/projects` 的 collection schema 调整)
4. 一个**示范产品挂载**(Career Compass v2 作为第一个按新契约挂上来的产品,验证契约可用)
5. 主题阅读按新契约挂上来(作为第二个验证)

**v0 不做**:
- 不重做主站视觉
- 不解决主题阅读命名 / 交互(那是 theme-reading 项目内的事)
- 不部署 blog 子站(独立 sprint)
- 不绑 stoneyang.top 自定义域(独立 sprint,但建议早做)

---

## 5. 五年视角

5 年后 stoneyang 可能上 10-20 个产品/项目/文章。**架构决策今天拍清,未来每次新增成本是 5 分钟挂卡片;架构决策今天不拍,未来每次都迟疑半天**。

这事 5 年后还重要吗?重要 — IP 中枢 + 产品矩阵的形态本身是创业者长期资产。

---

## 6. 风险

1. **过度设计风险**:本来一个 theme-reading 怎么挂的问题,可能膨胀成"理论上 N 个产品的架构"。**止损线** = 写 spec 时如果开始抽象 "ProductMountStrategy" 这类词,立刻停手回到具体 2 个产品(Career Compass + theme-reading)的实际接入
2. **学习陷阱风险**(CLAUDE.md 第一条):用"架构讨论"回避"主题阅读 W3 fork dyp-kb 实际跑"的执行。**止损线** = 本 change 1 周内必须落到第一个产品按新契约真挂上来,否则 archive
3. **认知不稳风险**:三层分法可能两个月后又想推翻。**止损线** = 拍完别再讨论,半年后实测不对再 delta spec

---

## 7. 下一步(等 stoneyang 拍 3.1)

stoneyang 拍 A / B / C / D 之一 → Claude 写 `spec.md`(GWT 接入契约) → 跑 `/gstack-plan-ceo-review` 校验 → 进 `design.md`(技术架构)→ `tasks.md`(5 分钟原子任务) → 实现示范挂载
