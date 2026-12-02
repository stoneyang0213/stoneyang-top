---
title: "ChatGPT 学习模式（Study Mode）：打开一个开关变成引导辅导，但防君子不防小人"
summary: "OpenAI 推出的免费「分步引导」模式，能看懂作业照片和 PDF 并靠追问启发思考；但个人账号随时可一键关闭，依然离不开家长陪着用几道题立规矩。"
category: "tools"
sourceTitle: "Introducing study mode in ChatGPT"
sourceAuthor: "OpenAI"
sourceUrl: "https://openai.com/index/chatgpt-study-mode/"
sourceDate: "2025-07-29"
checkedAt: "2026-12-01"
openingOpinion: "这是目前普通家庭零额外花钱、就能体验「慢 AI 引导思路」最顺手的入口——不用另找小众软件，就在常用的聊天框里拨一下开关。但它的局限也非常直白：它靠系统提示词管住 AI 不吐答案，却管不住孩子随手把开关关掉。工具能把引导机制给你摆到桌面上，真正帮孩子顶住「想立刻抄答案」冲动的，还是大人最初陪着一起试的那几道题。"
status: "published"
---

<div class="edu-spec-card">
  <div class="edu-spec-title">工具速览卡（2026-12-01 核对）</div>
  <ul>
    <li><strong>一句话定位</strong>：OpenAI 于 2025 年 7 月推出的专门学习模式，用自定义教学指令让 ChatGPT 不直接给最终答案，而是拆步追问。</li>
    <li><strong>真实费用与覆盖</strong>：向已登录的 <strong>Free（免费）、Plus、Pro、Team 及 Edu</strong> 账户开放，<strong>Web 网页与 iOS / Android 移动端均可使用</strong>。</li>
    <li><strong>适用年龄条款（OpenAI ToS）</strong>：个人使用须年满 <strong>13 岁</strong>；<strong>18 岁以下未成年人必须征得家长或法定监护人同意</strong>，13 岁以下不可独立注册。</li>
    <li><strong>核心限制</strong>：在个人账号下随时可点关闭切回普通模式；不支持在 Custom GPTs 或 Projects 中开启（仅在部分学校 Edu 工作区支持管理员强制锁定）。</li>
  </ul>
</div>

## 先看结论

很多家长苦于普通 ChatGPT “拍张作业照片就秒给完整答案”，其实只要在输入栏里切进 **Study Mode（学习与研究模式）**，同一个对话框就会立刻换一副面孔——先问你试到了哪一步、给了提示再让你自己往下算。

但它本质上是一个**“防君子不防小人”的系统级提示词开关**：孩子只要真心想学，它是极好的免费陪练；可一旦孩子急着赶作业，手指点一下就能把开关退回普通模式，甚至换个问法也能诱导出答案。

<figure class="article-figure">
  <img src="/uploads/education/chatgpt-study-mode/01-study-mode-boundary.jpg" alt="ChatGPT Study Mode 开启后的分步引导机制与随时可关闭的真实边界对比图" loading="lazy" />
  <figcaption>图 1：开启时它能充当耐心的引导陪练，但它靠系统提示词约束，个人账号下可随时一键退回直接拿答案。来源：<a href="https://openai.com/index/chatgpt-study-mode/" target="_blank" rel="noopener noreferrer">OpenAI（2025-07-29）</a></figcaption>
</figure>

## 同一道题，普通模式和「学习模式」差在哪？

<div class="edu-compare">
  <div class="edu-compare-col is-bad">
    <div class="edu-compare-head">普通 ChatGPT（默认模式）</div>
    <p><strong>输入</strong>：上传一道力学或方程作业题照片，写“帮我做一下”。</p>
    <p><strong>回复方式</strong>：1 秒直接列出完整已知条件、公式推导和最终数值答案。</p>
    <p class="edu-compare-note">后果：孩子甚至没看懂第二行怎么变过来的，抄完直接去下一题。</p>
  </div>
  <div class="edu-compare-col is-good">
    <div class="edu-compare-head">Study Mode（开启学习模式）</div>
    <p><strong>输入</strong>：上传同一张照片或 PDF 讲义，开启输入栏中的 Study 开关。</p>
    <p><strong>回复方式</strong>：先反问“你现在卡在哪个条件里？要不要先一起把受力方向画出来？”并根据你的回答给一步提示或小测验。</p>
    <p class="edu-compare-note">收获：孩子必须先输出自己的想法，卡在哪一步家长和孩子一眼就能看见。</p>
  </div>
</div>

## 家长陪孩子上手的 3 步打开方式

1. **怎么找到入口**：登录 ChatGPT 网页或手机 App，新建一个常规对话（或临时对话），在输入框工具菜单里选择 **Study（学习与研究）** 即可开启；不用时点掉输入框上的 Study 标签（`×`）就能退回。
2. **用一道“已经卡住的题”当试金石**：别拿孩子完全不会的新课，挑一道他已经算了一半卡住的题，**让孩子先打字说出自己试过的步骤**，再拍图发给 Study Mode 要提示。
3. **合上屏幕做一次“无工具复述”**：问完并解出来之后，立刻把屏幕扣上，让孩子用自己的话从头讲一遍“刚才是怎么想到这一步的”。

## 缺点、局限与证据边界

- **依赖提示词约束，偶有跑偏**：OpenAI 官方与技术社区均指出，该模式底层仍靠自定义系统指令驱动，在长对话、复杂上传格式或诱导性追问下，有时仍可能出现跳过引导直接吐答案或产生事实幻觉的情况。
- **不能替代教师或正式学习评估**：OpenAI 官方说明已明确提示它只是交互辅助工具；**目前尚未见针对 Study Mode 本身的公开独立随机对照实验数据**，不能拿其他科研实验里的提分数字直接套在它身上。
- **使用范围受限**：目前在 Custom GPTs 与 Projects 文件夹内不可用。

## 适合谁 / 不适合谁

- **适合**：家里已经有 ChatGPT 账号、孩子有基本自律意愿（或由家长陪同使用）、想在写作业卡壳时获取分步提示的中高年级学生。
- **不适合**：想用它当作“强制锁死防抄作业神器”的家长（个人账号可随时关掉开关），或 13 岁以下无成人陪护的儿童。

## 关联阅读

- **一手官方发布页**：[OpenAI：Introducing study mode in ChatGPT](https://openai.com/index/chatgpt-study-mode/)（2025-07-29 发布，2026-12-01 核对）
- **「不直接给答案」的另一面实证**：[Khanmigo（可汗学院 AI 导师）](/education/khanmigo/) — 当系统强制不给答案、彻底关掉切回开关后，两年实验却发现很多孩子直接不再打开——这两篇对照着看，能彻底明白为什么“引导意愿”比“开关本身”更重要。
- **13 岁年龄条款背后的国际依据**：[UNESCO《生成式 AI 教育与研究指南》](/education/unesco-guidance-genai-education/) — OpenAI 写进条款里的 13 岁门槛与监护人同意要求，正与联合国教科文组织的建议对齐。
