# stoneyang.top 个人官网项目

## 项目本质

stoneyang 的**超级个体 IP 中枢站**,是所有分发渠道(公众号 / 小红书 / 视频号 / github)回流的唯一 URL。

- 首要访客: 公众号/小红书读者想"了解这个人"
- 首要 CTA: 关注公众号(轻触点) + 加个人微信(重触点, AI 阅读课程咨询)
- v0 不承载支付/会员/订阅,付费全走个人微信私域
- **打点**: 别人一眼知道"我是谁 / 我的产品 / 我的思考 / 我的项目"。内容要求**一针见血 + 高屋建瓴**

## 硬截止与纪律

**硬截止**: 2026-04-25

**反陷阱纪律**(违反任何一条立刻停手):

1. **禁止拖延陷阱**: 任何"我想再研究下 Astro 高级特性 / 要不要换框架"的冲动 = `feedback_tool_procrastination` 陷阱信号,默认拦截
2. **禁止反复换视觉**: 视觉已定 Apple 风(2026-04-22),以 `previews/style-d-apple.html` 为 ground truth,不再回头调配色/字体/布局
3. **60 分就发**: 先跑通再优化,每天必须留一条 log 并可部署
4. **文案合规**: 任何对外页面的文字必须过下方"文案风格公理"这一关

## 当前状态(2026-04-22 更新)

- **视觉方向**: Apple 风(`previews/style-d-apple.html` 为 ground truth),替换 Day 3 Bauhaus 方案
- **IA 四档**: 我是谁 / 产品 / 项目 / 思考(砍 /resources)
- **/projects 承载**: 具体内容走飞书外链,站内只做卡片墙
- **两 session 分工**: 本项目代码 session 搭框架 + 占位文案;另一个 Claude session 谈文案,产出写到 `wiki/content-drafts/`
- **剩余 3 天到截止 4/25**:今天重做视觉底层 + 建对齐机制 → 明天首页+产品详情 → 后天抛光部署

## 产品架构(v0)

四个一级路由 + 2 个产品子路由:

- `/` 首页(Apple 5 section 叙事滚动: hero / evidence / chambers / products / find-me)
- `/about` 我是谁
- `/products` 产品矩阵入口
- `/products/ai-reading` AI 阅读课程
- `/products/agent-os` Agent OS
- `/projects` 项目卡片墙(飞书/github 外链,不做站内展开)
- `/posts` 思考(单篇 = 一本小书的沉浸式阅读,封面 + 章节 + 阅读量)

**三档内容的边界**:

- **产品 /products** = 成熟、可售卖(即使 v0 免费,路径走私域漏斗)
- **项目 /projects** = 创业实践者的开源作品(公开可 fork,外链飞书优先 github 次选)
- **思考 /posts** = 免费深度长文,避开公众号营销腔,走单主题论证

## 技术栈(硬定)

- 框架: Astro + AstroPaper starter
- 部署: Cloudflare Pages(wrangler CLI,不走 git 自动 build)
- 域名: stoneyang.top(待绑定;当前 stoneyang-top.pages.dev)
- 字体: `-apple-system, BlinkMacSystemFont, "Inter", "Noto Sans SC"`(**废弃** Noto Serif SC / Space Grotesk)
- 配色: Apple token — 白 `#fff` / 浅灰 `#f5f5f7` / 深黑 `#000` / accent Apple 蓝 `#0071e3`
- Icons: Lucide UMD CDN
- 阅读量: 不蒜子 busuanzi(v0 够用,v1 可换 Umami)

## 每次开工 / 收工纪律

- **开工**: 先读 `_next_session_bootstrap.md` → `wiki/log.md` 最后一条 → 才动手
- **收工**: 必须追加 log 到 `wiki/log.md` + 更新 `_next_session_bootstrap.md`
- **不装新工具**: 7 天内动了"我想装 X"的念头 = 陷阱信号,默认拦截

## 两 session 协作

- 本 session(代码): 视觉框架 + 页面结构 + 占位实现,**不写死宣传文案**
- 另一 session(文案): 谈定位/产品宣传稿,产出写到 `wiki/content-drafts/*.md`
- 文案槽位清单: `wiki/content-slots.md`(页面 `[[待定:槽位 ID]]` 和清单 ID 一一对应)
- 两 session 共享底线:本文件下方 **权威源头地图** + **文案风格公理** 两段

## 与其他项目的关系

- **Agent OS**(Obsidian vault): `000-AgentOS/` 是 `/products/agent-os` 内容源头(详见"权威源头地图")
- **AI 阅读课程**: `000-AgentOS/03-Actuators_研发引擎/AI阅读课程/` 是 `/products/ai-reading` 源头
- **14 本书 wiki**: 已在 github 公开,`/projects` 做外链,不复制内容
- **公众号文章**: `/posts` 做**选择性**镜像(避开公众号营销腔),以"单篇 = 一本小书"呈现

---

## 权威源头地图(跨项目上下文)

官网项目目录里**不放**产品/项目的原始内容,用到时按需 Read 下面这些权威源(路径已验证 2026-04-22):

- **Agent OS 产品权威定义** → `D:\2.知识体系\Obsidian\笔记库_V1.0\000-AgentOS\README.md`
- **5 大舱室架构明细**:
  - `D:\2.知识体系\Obsidian\笔记库_V1.0\000-AgentOS\00-Kernel_系统内核\`
  - `D:\2.知识体系\Obsidian\笔记库_V1.0\000-AgentOS\01-Sensors_感知输入舱\`
  - `D:\2.知识体系\Obsidian\笔记库_V1.0\000-AgentOS\02-Brain_决策中枢\`
  - `D:\2.知识体系\Obsidian\笔记库_V1.0\000-AgentOS\03-Actuators_研发引擎\`
  - `D:\2.知识体系\Obsidian\笔记库_V1.0\000-AgentOS\04-Memory_交付与输出\`
- **AI 阅读课程**(教案/方法论)→ `D:\2.知识体系\Obsidian\笔记库_V1.0\000-AgentOS\03-Actuators_研发引擎\AI阅读课程\`
- **个人定位 / 账号矩阵 / 技能资产** → `000-AgentOS\00-Kernel_系统内核\` 下 3 个 md(`01-账号矩阵清单.md` / `技能资产目录.md` / `全局梳理_2026-04-08.md`)
- **14 本书 wiki**(无需读 vault)→ github.com/stoneyang0213/karpathy-mit-reading-wiki

**对齐纪律**:

- 读 vault **只读不回写** —— vault 是 stoneyang 的思考空间,官网是对外展示
- vault 原文通常比官网文案啰嗦 / 带私密想法,不能直接贴到页面 → 要经过"精炼 → content-drafts → 页面"的流程
- 两个 Claude session 都以这段地图为真相源

## 文案风格公理(Brand Voice — 不可偏离)

所有对外文案、产品描述、宣传稿、标题,**必须**同时满足:

1. **真实**: 产品、数字、成果、引用都可验证。不说"正在开发"当成绩,不拿"即将上线"撑门面
2. **真诚**: 承认能做到的,也承认没做到的。自用中就说自用中,验证中就说验证中
3. **修辞以立诚**(典出《易经》"修辞立其诚"): 文字服务于把事说清,不服务于说服或煽动
4. **弱传播**(邹振东 2018《弱传播》): 低姿态传播专业。放弃"我是专家"的高位,用"我试了 / 我做了 / 我学到"的平位

**必须避免的措辞**(高姿态 / 营销腔 / 空话):

- 震惊 / 必看 / 爆款 / 秒杀 / 颠覆 / 王炸 / 重磅 / 独家
- 10 倍提升 / 一劳永逸 / 彻底解决(没量化就别说倍数)
- "史上最 X" / "行业首创"(没证据就别写)
- "教你 X 分钟掌握 Y"(反智句式)

**推荐的表达结构**:

- **事实先行**: "14 本书 wiki,7 天完成,三平台已发布" 优于 "惊艳所有人的 14 本书 demo"
- **过程可见**: "用了 X → 拿到 Y → 学到 Z" 优于 "我做成了 X"
- **承认边界**: "这是 v0,还不解决 X 场景" 优于 "全场景覆盖"
- **把专业藏起来**: 华为 BLM / IPD / IPMS 这些术语首次出现一定配一句白话解释,不要当"懂的都懂"的暗号

**标点规范**(网页文案统一执行):

- **H1 / H2 大标题不加句末标点** — Apple 风靠视觉节奏和留白断句,句号会拖垮气势。并列关系用 `·` 代替逗号(例:`AI 做什么 · 人做什么` 优于 `AI 做什么,人做什么。`)。问号 `?` 可保留(问句本身靠标点传达)
- 正文段落(section-lead / p / li)按中文正常标点:句末 `。`,分句 `,`,不用英文 `.` `,`
- 省略号用 `……`,不用 `...` 或 `。。。`
- 破折号用 `——`,不用 `--` 或单个 `-`
- 并列项用 `/` 或 `·`,不用顿号 `、`(Apple 风更常用 `·`,和 Space Grotesk 英文版式和谐)
- 双引号用 `"..."`(半角)或 `"..."`(中文全角),不混用 `'...'`
- 感叹句慎用 `!`(弱传播不煽情)

具体例:
- ✗ `一套操作系统,五个舱室。` → ✓ `一套操作系统 · 五个舱室`(h2,并列关系,无句号)
- ✗ `三个平台。同名 stone杨。` → ✓ `三个平台,同名 stone杨。`(正文双句,用逗号句号)
- ✗ `超级个体 OS.` → ✓ `超级个体 OS`(h1,品牌收尾,不加标点)

这是 stoneyang 的**个人品牌人设 = 实际做事风格**,不是文案包装。两个 session(视觉 + 文案)都以这段公理为底线。
