# 文案槽位清单(content-slots)

**用途**: 本 session(代码)搭视觉框架时,所有未定稿文案用 `[[待定:槽位 ID]]` 占位。另一 session(文案)按本清单的槽位 ID 产出,写到 `wiki/content-drafts/<槽位 ID>.md` 或 `wiki/content-drafts/<页面名>.md` 整合多槽位。

**对齐底线**: 所有文案必须过 `Claude.md` 的"文案风格公理"—— 真实 / 真诚 / 修辞以立诚 / 弱传播,禁用震惊/必看/爆款等高姿态词。

**状态字段**:
- `待定` — 尚未产出
- `draft@<file>` — 另一 session 已产出草稿到指定文件
- `已填` — 本 session 已把草稿替换到页面
- `锁定` — stoneyang review 通过,不再改

---

## 首页 `/` (src/pages/index.astro)

| 槽位 ID | 说明 | 参考 vault 源 | 状态 |
|---|---|---|---|
| `hero-eyebrow` | Hero 顶部小标签(preview 里是 "Solo · AI · Meta Validation") | `000-AgentOS/README.md` 第一段定位 | 待定 |
| `hero-h1-main` | Hero 大标题主句(preview 里是 "超级个体") | `000-AgentOS/00-Kernel_系统内核/` | 待定 |
| `hero-h1-accent` | Hero 大标题渐变重点词(preview 里是 "OS.") | 同上 | 待定 |
| `hero-sub` | Hero 副标(preview 里是 "stone杨 · 零到一验证手记") | 同上 | 待定 |
| `hero-tag` | Hero 标语 2-3 句 | 同上 | 待定 |
| `hero-cta-primary` | 主 CTA 文字(preview 里是 "探索产品") | — | 待定 |
| `hero-cta-secondary` | 次 CTA 文字(preview 里是 "加我微信") | — | 待定 |
| `evidence-eyebrow` | Evidence section 小标签 | — | 待定 |
| `evidence-h2` | Evidence section 大标题(preview 里是 "用产出说话") | — | 待定 |
| `evidence-lead` | Evidence section 引言(2-3 句) | — | 待定 |
| `evidence-card-1-num` | 证据 1 大数字(当前: "14") | `project_14_books_wiki` | 待定 |
| `evidence-card-1-unit` | 单位(当前: "本") | — | 待定 |
| `evidence-card-1-title` | 证据 1 标题(当前: "专业阅读教学论 Wiki") | — | 待定 |
| `evidence-card-1-desc` | 证据 1 描述 | — | 待定 |
| `evidence-card-2-num` | 证据 2 大数字(当前: "40") | — | 待定 |
| `evidence-card-2-unit` | 单位(当前: "课时") | — | 待定 |
| `evidence-card-2-title` | 证据 2 标题(当前: "AI 阅读系列课 · 第一期") | — | 待定 |
| `evidence-card-2-desc` | 证据 2 描述 | `AI阅读课程/` | 待定 |
| `evidence-card-3-num` | 证据 3 大数字(当前: "2.0") | — | 待定 |
| `evidence-card-3-title` | 证据 3 标题(当前: "Agent OS 自用中") | — | 待定 |
| `evidence-card-3-desc` | 证据 3 描述 | `000-AgentOS/README.md` | 待定 |
| `chambers-eyebrow` | Chambers section 小标签 | — | 待定 |
| `chambers-h2` | Chambers section 大标题(preview "一套操作系统,五个舱室") | — | 待定 |
| `chambers-lead` | Chambers section 引言 | `000-AgentOS/README.md` | 待定 |
| `chamber-00` | 00 Kernel 舱室标题+描述 | `000-AgentOS/00-Kernel_系统内核/` | 待定 |
| `chamber-01` | 01 Sensors 舱室标题+描述 | `000-AgentOS/01-Sensors_感知输入舱/` | 待定 |
| `chamber-02` | 02 Brain 舱室标题+描述 | `000-AgentOS/02-Brain_决策中枢/` | 待定 |
| `chamber-03` | 03 Actuators 舱室标题+描述 | `000-AgentOS/03-Actuators_研发引擎/` | 待定 |
| `chamber-04` | 04 Memory 舱室标题+描述 | `000-AgentOS/04-Memory_交付与输出/` | 待定 |
| `products-eyebrow` | Products section 小标签 | — | 待定 |
| `products-h2` | Products section 大标题(preview "两个产品,一套方法论") | — | 待定 |
| `products-lead` | Products section 引言 | — | 待定 |
| `product-agent-os-category` | Agent OS 小标签(当前: "Product · 一人公司 OS") | — | 待定 |
| `product-agent-os-pitch` | Agent OS 大卡一句话 pitch | `000-AgentOS/README.md` | 待定 |
| `product-ai-reading-category` | AI 阅读小标签(当前: "Product · 12+ 岁 AI 阅读课") | — | 待定 |
| `product-ai-reading-pitch` | AI 阅读大卡一句话 pitch | `AI阅读课程/` | 待定 |
| `find-me-eyebrow` | Find Me section 小标签 | — | 待定 |
| `find-me-h2` | Find Me section 大标题(preview "三个平台,同名 stone杨") | — | 待定 |
| `find-me-lead` | Find Me section 引言 | — | 待定 |

## /about

| 槽位 ID | 说明 | 参考 vault 源 | 状态 |
|---|---|---|---|
| `about-hero-h1` | About 大标题 | `000-AgentOS/00-Kernel_系统内核/全局梳理_2026-04-08.md` | 待定 |
| `about-hero-sub` | About 副标 | 同上 | 待定 |
| `about-hat-pm` | 产品经理视角自述 | 全局 CLAUDE.md "三顶帽子" | 待定 |
| `about-hat-dev` | 开发者视角自述 | 同上 | 待定 |
| `about-hat-creator` | 自媒体创作者视角自述 | 同上 | 待定 |
| `about-believe` | "我相信"段 | `000-AgentOS/README.md` | 待定 |
| `about-trap` | "最大陷阱"段(用学习回避输出) | 全局 CLAUDE.md | 待定 |

## /products/agent-os

| 槽位 ID | 说明 | 参考 vault 源 | 状态 |
|---|---|---|---|
| `agent-os-hero-h1` | 详情页大标题 | `000-AgentOS/README.md` | 待定 |
| `agent-os-hero-pitch` | 详情页 hero pitch(2-3 句) | 同上 | 待定 |
| `agent-os-why-h2` | Why section 大标题 | 同上 | 待定 |
| `agent-os-why-body` | 碎片精力诅咒的问题叙述 | 同上 | 待定 |
| `agent-os-chambers-detail` | 5 舱室逐个详解(icon+标题+白话+术语映射) | 5 个舱室 README | 待定 |
| `agent-os-blm` | BLM/IPD/IPMS 三条方法论映射 | 同上 | 待定 |
| `agent-os-status` | 当前状态(自用/已产出/待做) | — | 待定 |
| `agent-os-cta` | CTA 文字 | — | 待定 |

## /products/ai-reading

| 槽位 ID | 说明 | 参考 vault 源 | 状态 |
|---|---|---|---|
| `ai-reading-hero-h1` | 详情页大标题 | `AI阅读课程/` | 待定 |
| `ai-reading-hero-pitch` | 详情页 hero pitch | 同上 | 待定 |
| `ai-reading-lineage` | Adler → Foster → 王荣生 → stone 杨 师承 | 同上 | 待定 |
| `ai-reading-three-layers` | 三层 AI 介入 | 同上 | 待定 |
| `ai-reading-ten-books` | 10 本课程序列 | 同上 | 待定 |
| `ai-reading-evidence` | 真实实践发现 | 同上 | 待定 |
| `ai-reading-self-ref` | 自指证据(蒹葭流程) | 同上 | 待定 |
| `ai-reading-cta` | CTA 文字 | — | 待定 |

## /products (index)

| 槽位 ID | 说明 | 参考 vault 源 | 状态 |
|---|---|---|---|
| `products-index-h1` | 产品矩阵大标题 | — | 待定 |
| `products-index-lead` | 产品矩阵引言(区别 projects 的边界声明) | — | 待定 |

## /projects

| 槽位 ID | 说明 | 参考 vault 源 | 状态 |
|---|---|---|---|
| `projects-h1` | 项目卡片墙大标题 | — | 待定 |
| `projects-lead` | 项目卡片墙引言(区别 products 的边界声明) | — | 待定 |
| `projects-card-14-books` | 14 本书 wiki 一句话定位 + github 外链(已有) | — | 待定 |
| `projects-card-claude-code` | Claude Code playbook 一句话 + 外链 | `project_claude_code_learning` | 待定 |
| `projects-card-exit-workflow` | /exit → Get笔记 workflow 一句话 + 外链 | `project_exit_getnote_workflow` | 待定 |
| `projects-card-feishu-*` | 其他飞书承载的项目(stoneyang 未来陆续加) | — | 待定 |

## /posts

| 槽位 ID | 说明 | 参考 vault 源 | 状态 |
|---|---|---|---|
| `posts-index-h1` | 思考列表页大标题 | — | 待定 |
| `posts-index-lead` | 思考列表页引言 | — | 待定 |
| `posts-book-01-title` | 首本书标题 | stoneyang 选主题 | 待定 |
| `posts-book-01-subtitle` | 首本书副标题 | 同上 | 待定 |
| `posts-book-01-cover` | 首本书封面图(路径或设计说明) | — | 待定 |
| `posts-book-01-body` | 首本书正文(1500 字+) | — | 待定 |

---

## 用法

**另一 session 产出时**:
1. 挑一个或多个相关槽位(比如 hero 的全部 / agent-os 详情全部)
2. 把精炼文案写到 `wiki/content-drafts/<槽位 ID 或页面名>.md`(markdown 格式,槽位 ID 做二级标题)
3. 把这里的"状态"列从 `待定` 改成 `draft@content-drafts/xxx.md`

**本 session(代码)处理时**:
1. 读 `wiki/content-drafts/xxx.md`
2. 把页面里的 `[[待定:槽位 ID]]` 替换成 draft 内容
3. 把本清单的状态改成 `已填`

**stoneyang review 后**:
- 如不需要改 → 状态 `锁定`
- 需要改 → 状态回退 `待定`,另一 session 重做

---

_最后更新: 2026-04-22 由代码 session 首版生成,随着实施陆续补充_
