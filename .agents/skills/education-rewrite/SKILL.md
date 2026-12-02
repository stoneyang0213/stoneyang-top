---
name: education-rewrite
description: 将一手创新教育原文（理念/报告、方法、工具、教程）深度转写为 stoneyang.top 给家长看的 1,800–3,000 字“免翻原文深度解读版”；只负责文字与结构，配图交由 article-visuals 配合完成。
---

# 创新教育深度解读（v2）

目标：把全球（含国内）创新教育的一手英文或中文资料，深度转写为**介于“干瘪提纲”与“全文翻译”之间的深度解读版**。家长或学生点进来后，**不用再啃英文原文就能彻底看懂、做出判断并照着上手**。

开始前必读项目底线：`GLOSSARY.md`、`docs/adr/0001-my-note-must-come-from-stoneyang.md`、`docs/adr/0002-deep-rewrite-not-full-copy.md`。

## 一、核心原则与硬闸

1. **深度转写，绝不全文翻译（ADR 0002）**：
   - 只提取原文的思想、事实、实验设计与公开数据，**100% 按中文家长视角重构结构与表达**，不逐段对应原文、不洗稿、不直接引用超过极小比例的短句。
   - 保留一手原文链接与核对日期。
2. **先深读原文再动笔**：
   - 禁止仅凭 2 行摘要扩写。动笔前必须读取或检索一手原文/官方页面，核清核心数据口径、研究样本、适用年龄、价格、地区与最新变化（如免费政策收紧）。
   - 核不到的易变字段明确标“待核”，**绝不猜测编造**。
3. **发布闸：个人观点只来自 stoneyang 原话（ADR 0001）**：
   - **理念类**：采用「顶部置顶开篇观点（`openingOpinion`）+ 深度正文 + 文末关联阅读」结构，**文末不再重复放「我的备注」**。由 `opinion-lead` skill 将 stoneyang 快读后的原话整理成开篇短评；尚无原话时留空并保持 `status: "draft"`。
   - **方法 / 工具 / 教程类**：没有原话时留占位并保持 `status: "draft"`，不得代编观点；有原话时整理进「我的备注」（或开篇观点）并请本人核对后再改 `status: "published"`。
4. **体量与文风**：
   - 推荐篇幅 **1,800–3,000 中文字**（5–8 分钟可读完），每段 2–4 句，拒绝学术文字墙。
   - 结论型小标题（例：`练习时高出 48%，撤走 AI 后反而倒退 17%`，而非 `二、研究发现`）。
   - 首次出现英文术语用括号标出原词，并紧跟一句大白话解释。
   - 遵循全站「弱传播」风格：客观克制、缺点与反方证据并列，不吹捧、不贩卖焦虑。

## 二、四类路由（一条只进一个类目）

先判断家长读完最主要能做什么，再读对应参考模板：

- 回答“为什么这样看”（趋势、研究报告、教育判断）→ 读 [理念模板](references/ideas.md)
- 回答“在家怎么试”（可照着做的练习或讨论方法）→ 读 [方法模板](references/methods.md)
- 回答“用什么完成任务”（AI 产品、软件或学习工具）→ 读 [工具模板](references/tools.md)
- 回答“去哪系统地学”（课程、教材包或在线学校）→ 读 [教程模板](references/tutorials.md)

## 三、输出与配图衔接

1. 输出到 `src/content/education/<ideas|methods|tools|tutorials>/<slug>.md`。
2. Frontmatter 最小字段：`title`、`summary`、`category`、`sourceTitle`、`sourceAuthor`、`sourceUrl`、`sourceDate`、`checkedAt`、`openingOpinion`（可选，由 `opinion-lead` 生成）、`status`（`draft` 或 `published`）。
3. 写完文字解读后，优先调用已安装的 **`baoyu-article-illustrator`**（`editorial` / `hand-drawn-edu` 杂志级插画）或 **`baoyu-infographic`**（`morandi-journal` 信息图），并遵循 **`article-visuals`** 的目录落盘与结构化对比卡规范，规划并嵌入 2–4 个高质感视觉锚点。
4. 交付时列出：① 已核实的一手来源与关键数字；② 仍待人工核实或实测的项；③ 需要 stoneyang 补充原话的切入点。
