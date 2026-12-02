---
title: "OpenMAIC（清华开源互动课堂）：把一份课件变成「有 AI 老师和同学」的教室"
summary: "清华大学团队开源的多智能体课堂工具：导入课件或主题，自动生成 AI 老师白板讲授、AI 同学提问与随堂测验；支持托管免费试和本地开源部署。"
category: "tools"
sourceTitle: "THU-MAIC / OpenMAIC"
sourceAuthor: "清华大学 THU-MAIC 团队"
sourceUrl: "https://github.com/THU-MAIC/OpenMAIC"
sourceDate: "2026"
checkedAt: "2026-12-01"
openingOpinion: "带孩子接触 AI，我觉得可以把八成精力留给正常学习，拿两成时间带他碰真实的新工具。如果学校暂时没有条件开这类课，现在网上开源的好东西已经不少——比如清华开源的 OpenMAIC，能把任何一份学习材料变成带随堂测验的互动课。孩子在里面答错的地方，恰恰就是他理解最脆的地方。下面把怎么零门槛体验、以及自部署的真实成本拆开来看。"
status: "published"
---

<div class="edu-spec-card">
  <div class="edu-spec-title">工具速览卡（2026-12-01 核对）</div>
  <ul>
    <li><strong>一句话定位</strong>：清华大学联合研发并开源（MIT 协议）的多智能体互动课堂——不止一问一答，而是直接生成有老师、同学、白板和测验的完整教室。</li>
    <li><strong>真实费用</strong>：软件本身<strong>免费开源</strong>；官方提供在线托管体验（<code>open.maic.chat</code>）；自部署采用自带 API 密钥（BYOK）模式，使用高性价比模型生成一堂多阶段完整课程通常<strong>低于 $2 美元</strong>，接入本地 Ollama 模型可零 API 成本。</li>
    <li><strong>支持能力</strong>：支持上传 PDF/文档/音视频生成课程，含白板绘图与 LaTeX 公式、实时语音合成（Kokoro / VoxCPM2）、HTML 交互模拟，以及导出可编辑 PPTX、独立 HTML 和 MP4 视频。</li>
    <li><strong>使用边界</strong>：更适合<strong>老师、教研或懂基础操作的家长先跑通备课</strong>，再陪孩子互动，不建议直接丢给低龄孩子自行配置环境。</li>
  </ul>
</div>

## 先看结论

传统的大模型学习方式是“一对一聊框”：孩子问一句，AI 回一段字。这种交互的问题在于**没有课堂节奏，也没有人帮孩子停下来做随堂检验**。

OpenMAIC（清华大学教育学院、计算机系等联合推动的 MAIC 体系开源实现）换了一个思路：它把输入进去的一份 PDF 或一个学习主题，拆成**主讲 AI 老师 + 白板推导 + 会举手抬杠的 AI 同学 + 随堂测验与项目任务**。它最核心的价值不在“替代学校老师”，而在于**把一份死板的阅读材料，低成本变成能互动暴露知识盲区的练兵场**。

<figure class="article-figure">
  <img src="/uploads/education/openmaic/01-classroom-flow.jpg" alt="OpenMAIC 多智能体互动教室工作流图：输入课件进入互动教室再导出可编辑材料" loading="lazy" />
  <figcaption>图 1：把一份静态 PDF 变成可提问、能白板推导并带随堂测验的多智能体教室。整理自：<a href="https://github.com/THU-MAIC/OpenMAIC" target="_blank" rel="noopener noreferrer">THU-MAIC / OpenMAIC</a></figcaption>
</figure>

## 两套上手路径：零部署试水 vs 本地开源部署

很多技术媒体讲开源项目容易直接贴满屏终端命令，普通家长看两行就关掉。用 OpenMAIC 其实可以先分两条路走：

<div class="edu-compare">
  <div class="edu-compare-col is-good">
    <div class="edu-compare-head">路径 A · 普通家长 / 老师（零部署体验）</div>
    <p><strong>入口</strong>：直接访问官方托管体验版 <code>open.maic.chat</code>（部分时段或功能采用访问码模式，以官网当前开放为准）。</p>
    <p><strong>怎么陪孩子用</strong>：挑一份孩子最近在学的科普文章或单元讲义 PDF 丢进去生成课程，**家长坐旁边一起看 AI 老师讲到哪一页、弹出的随堂小测验孩子卡在哪里**。</p>
    <p class="edu-compare-note">优点：不用装 Node.js 和数据库，10 分钟就能看清这种“多智能体课堂”适不适合自家孩子。</p>
  </div>
  <div class="edu-compare-col">
    <div class="edu-compare-head">路径 B · 技术背景家长 / 教研团队（开源自部署）</div>
    <p><strong>代码仓</strong>：GitHub <code>THU-MAIC/OpenMAIC</code>（MIT 开源协议）。</p>
    <p><strong>核心环境要求</strong>：Node.js（≥ 22.19.0）+ Next.js + pnpm（≥ 10.28.0）+ PostgreSQL（支持 Docker 一键拉起），支持云端模型（OpenAI / Gemini / DeepSeek / Qwen / Kimi 等）或本地 Ollama。</p>
    <p class="edu-compare-note">优点：数据可控、支持导出可编辑 <code>.pptx</code> 课件和独立 HTML 互动包，方便反复打磨课前教案。</p>
  </div>
</div>

## 它能做到什么程度？（功能拆解与清华校内实践）

- **真实校内试点底座**：在官方商业化之前，清华 MAIC 平台已经在校内学分课跑过真实试点，代表案例是计算机系刘知远老师主讲的《迈向通用的人工智能》（用 AI 教 AI）以及学习发展中心的《大学如何学》，累计产生数万条学生互动记录，部分课程也已上线国家智慧教育公共服务平台。
- **白板 + 语音 + 交互模拟**：AI 老师不只是干巴巴打字，还会在白板上画图、写 LaTeX 公式并圈重点，配合实时语音（TTS）朗读讲解，甚至能生成独立运行的 HTML 交互演示，让抽象概念“动起来”。
- **可带走二次修改**：很多在线 AI 工具生成完只能锁在网页里，OpenMAIC 允许把生成结果直接导出为**可编辑的 PowerPoint（`.pptx`）**、独立 HTML 或 MP4 视频，方便老师和家长自己删改错误。

## 缺点、局限与使用红线

- **模型幻觉仍然取决于“底模”和“输入材料”**：如果你只丢给它一个宽泛题目而不给权威 PDF，它生成出来的课堂一样可能出现事实错误——**大人必须在课前先过一遍生成的幻灯片和测验题**。
- **AI 同学有时会显啰嗦**：多智能体讨论虽然能模拟课堂氛围，但如果节奏控制不好，连续几个 AI 角色轮流发言反而会拖慢重点，需要手动跳过或调整配置。
- **缺 K-12 独立提分对照实验**：校内高频互动口碑和开源活跃度很扎实，但目前尚未见针对中小学家庭日常提分的独立随机对照实验数据，不能把“课堂生动”直接等同于“考分提升”。

## 适合谁 / 不适合谁

- **适合**：想把零散科普/学科 PDF 变成互动复习课的老师、教研人员，以及愿意提前花 20 分钟备课陪读的家长。
- **不适合**：希望“丢给小学生自己摸索部署环境”、或只想要中高考真题刷题库与自动批改的家庭。

## 关联阅读

- **一手开源与体验入口**：[GitHub：THU-MAIC/OpenMAIC](https://github.com/THU-MAIC/OpenMAIC) · [OpenMAIC 在线体验版](https://open.maic.chat/) · [清华 MAIC 平台](https://www.maic.tsinghua.edu.cn)（2026-12-01 核对）
- **配合着看的免费入门课**：[MIT《Day of AI》：零编程门槛、100% 免费的 K-12 AI 启蒙课与家长工具包](/education/mit-day-of-ai/) — 你可以把 MIT《Day of AI》里喜欢的英文 PDF 教案导进 OpenMAIC，试试变成中文互动复习课的效果。
- **选任何 AI 课前的准入红线**：[OECD-EI「人在回路」原则](/education/oecd-ei-human-in-the-loop/) — 用 OpenMAIC 时，大人先审一遍生成的 PPTX 和测验题、把好关再带孩子看，正是最具体的「人在回路」。
