---
name: article-visuals
description: 面向 stoneyang.top（Astro + Markdown 静态站）的通用图文配图规范与生产流水线；适用于创新教育、文章、周刊等所有栏目，按“四分法”产出 SVG 数据/流程图、结构化对比卡、局部标注截图清单或概念插画。
---

# 通用图文配图工作流（Astro + Markdown）

目标：让长文与深度解读真正做到**图文并茂、视觉统一、版权合规、零文字乱码**，同时保持纯文本/静态资源的高可维护性。

## 一、配图“四分法”决策矩阵（严禁全用 AI 生图）

通读文章草稿，按**每 500–700 字或每个核心概念/步骤 1 个视觉锚点**（单篇建议 2–4 个）规划配图，并强制归入以下四类之一：

| 画面要表达什么 | 必须使用的类型 | 硬边界与合规要求 |
| --- | --- | --- |
| **杂志社论概念插画 / 数据信息图 / 流程对比图** | **① `baoyu-article-illustrator` / `baoyu-infographic` 驱动生成（首选）** | 先按 `Type × Style × Palette` 编写 Prompt 文件存至 `docs/visual-prompts/<slug>/`，再调用图像引擎出图（推荐 `editorial`、`hand-drawn-edu`、`morandi-journal` 风格配合暖米纸底色 `#faf8f2`）。**严禁直接盗用原报告图片**，生成后必须检查文字无错别字、无乱码。 |
| **真实对话 / Prompt 对比 / 餐桌题 / 速览表** | **② 结构化文本卡片（HTML/Markdown，不截图）** | 绝不把大段对话或 Prompt 截成糊图。用统一语义类（如 `.edu-compare`、`.edu-spec-card`）直接渲染，保证手机端字清晰、文字可复制、改错只需改文本。 |
| **点哪里（按钮位置、免费入口、界面操作）** | **③ 局部裁剪截图 + 克制标注** | 遵守合理使用（Fair Use）：只截关键区域，不放无重点全屏图；隐私信息用**纯色块**遮挡（禁马赛克）；标明出处与采集年份。若当前无实机截图，输出明确截图清单供后续补齐。 |
| **仅简单过渡的轻量矢量图（补充）** | **④ 克制手绘/SVG 图** | 仅用于纯文本可维护的极简结构；不要用简陋矩形 SVG 代替本该有视觉美感的概念插画与信息图。 |

## 二、本站统一视觉 Token（绘制 SVG 时必须严格对齐）

与 `stoneyang.top` 现有暖纸编辑风保持一致，拒绝高饱和刺眼配色：

- **画布底色**：`#faf8f2`（暖纸）或 `#ffffff`（卡片内），外框描边 `#e5e2d8`
- **主文字（墨色）**：`#24292f`；次文字：`#555e6a`；弱注释：`#8a8377`
- **语义色**：
  - 强调/正向（静谧绿）：`#3d6a4f`（浅底 `#eef4ef`）
  - 警示/中性对比（暖琥珀）：`#9a6b20`（浅底 `#f8f2e3`）
  - 负向/退步（克制砖红）：`#a83a30`（浅底 `#f9eeec`）
  - 基准/对照灰：`#9aa2ac`（浅底 `#f2efe6`）
- **字体栈**：`-apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", "Noto Sans SC", sans-serif`
- **画布比例**：标准横图 `viewBox="0 0 760 360"`（或按内容高度自适应 `320–440`），确保手机端清晰可读（最小字号不小于 `12px`，主标题 `18–20px` 加粗）。

## 三、落盘与嵌入规范

1. **目录与命名**：
   - 存放路径：`public/uploads/<section>/<slug>/`（例如 `public/uploads/education/oecd-digital-education-outlook-2026/`）。
   - 文件名全小写 `kebab-case` 带序号：`01-teacher-adoption-gap.svg`、`02-fast-vs-slow-ai.svg`。
2. **语义化嵌入（必须带 `<figure>` 与 `<figcaption>`）**：
   ```html
   <figure class="article-figure">
     <img src="/uploads/education/<slug>/01-xxx.svg" alt="客观描述画面内容的简短说明" loading="lazy" />
     <figcaption>图 1：图表结论说明。数据来源：<a href="..." target="_blank" rel="noopener noreferrer">机构名（年份）</a></figcaption>
   </figure>
   ```
3. **`alt` 规范**：直接描述画面内容，不写“图片展示了……”。

## 四、5 步执行检查

1. **Plan**：列出本文 2–4 个视觉锚点及各自归类（①/②/③/④）。
2. **Produce**：先生成所有 ① SVG 文件和 ② 结构化卡片代码；如需 ③ 列出精确截图说明。
3. **Normalize**：检查 SVG 坐标无文字重叠、无截断、配色对齐 Token、文件名合规。
4. **Embed**：嵌入正文对应位置，补齐 `alt` 与 `<figcaption>` 出处。
5. **Verify**：在本地预览确认桌面端与窄屏均清晰无溢出。
