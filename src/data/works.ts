// 作品清单 SSOT：首页、关于页、/index.md、/llms.txt、JSON-LD 都从这里读。
// 只写做过、能对账的事实；没有公开链接的作品 link 留空，不编。

export type WorkStatus = "服务中" | "开源" | "自用中";

export interface Work {
  slug: string;
  name: string;
  year: string;
  status: WorkStatus;
  /** 一句话：解决谁的什么问题（首页用） */
  summary: string;
  /** 首页展开的那段话：怎么做的、为什么这么做 */
  detail: string;
  /** 关于页 / agent 表格用 */
  problem: string;
  alternatives: string;
  differs: string;
  price: string;
  link?: string;
  linkLabel?: string;
}

export const WORKS: Work[] = [
  {
    slug: "geo-visibility",
    name: "AI 能见度体检",
    year: "2026",
    status: "服务中",
    summary: "客户去问 AI「推荐个靠谱的律所」，你家有没有被提到、排第几、AI 引的是谁的说法。",
    detail:
      "同一组行业问题，去 DeepSeek、豆包、元宝、通义、Kimi、文心六家的网页端各问一遍，把回答收回来逐条标注，出一份体检报告：提及率、推荐位、口碑分维度、AI 引用的信源。个人和机构分开算——律师本人和他所在的律所，在 AI 眼里常常是两回事。已在真实客户项目上交付。",
    problem: "中小企业不知道自己在国产 AI 回答里有没有被提到、被怎么说",
    alternatives: "各类 GEO 监测 SaaS、能见度报告",
    differs: "六家引擎网页端的真实回答，不只调 API；个人与机构双主体分开统计",
    price: "按项目报价",
    link: "/about#contact",
    linkLabel: "联系我",
  },
  {
    slug: "human-knowledge-map",
    name: "人类知识地图",
    year: "2026",
    status: "自用中",
    summary: "不统计你读了多少，标出这本书在人类知识里站在哪。",
    detail:
      "13 个领域、200 多本经典，按流派和分歧排好。微信读书书架同步进来，读过的书自动挂到地图上；在每个分歧下记下自己的表态，地图会把它们汇总起来。跑在 Obsidian 里，我每天在用，公开版在做。",
    problem: "读了很多书，却说不清它们之间的关系，也说不清自己站在哪",
    alternatives: "微信读书、豆瓣读书、Obsidian 自建笔记库",
    differs: "以领域、流派、分歧为骨架，而不是以书单和阅读时长为骨架",
    price: "自用，公开版在做",
  },
  {
    slug: "claude-code-map",
    name: "Claude Code 能力地图",
    year: "2026",
    status: "自用中",
    summary: "Claude Code 功能多、名字像、还一直在变，用一张地图把「这事找谁」理清。",
    detail:
      "9 站交互页，每站的站名是一句判断，配误解卡和情景小测。脚本隔周比对一次官方文档，有变化才改页面，改完发飞书通知。",
    problem: "官方文档散、功能名字相近，越用越分不清",
    alternatives: "官方文档、各类教程合集",
    differs: "按「这事找谁」组织，并且隔周自动对着官方文档更新",
    price: "自用",
  },
  {
    slug: "kaimai",
    name: "开麦",
    year: "2026",
    status: "自用中",
    summary: "口播练习：把想法问出来，而不是让 AI 替你写一篇稿。",
    detail:
      "先选结构，再按结构的空缺追问；AI 只把你的原话摆好盘，不代写。练完发语音，转写后判卷，下一遍只改一件事。属于我的内容系统「耕读」。",
    problem: "拿着 AI 写的稿子念，念出来不像自己，也练不出脱稿",
    alternatives: "AI 写口播稿、提词器",
    differs: "AI 只追问和摆盘，稿子里每句话都来自你自己说过的",
    price: "自用",
  },
  {
    slug: "demo-video-maker",
    name: "demo-video-maker",
    year: "2026",
    status: "开源",
    summary: "一份 config.json，出一条带旁白、背景乐和音效的产品演示视频。",
    detail: "基于 Remotion，十种幕型、三套主题，渲染完自带质检。适合要快速出一条产品介绍片的人。",
    problem: "做一条像样的产品演示视频，要剪辑、配音、配乐，成本高",
    alternatives: "剪映、After Effects、各类在线视频模板",
    differs: "配置驱动、可脚本化，适合让 AI 直接生成",
    price: "免费开源",
    link: "https://github.com/stoneyang0213/demo-video-maker",
    linkLabel: "GitHub",
  },
  {
    slug: "survey-to-report",
    name: "survey-to-report",
    year: "2026",
    status: "开源",
    summary: "一次企业内部调研做完整：出题、发表单、收回来，出一份能下钻到原话的报告。",
    detail: "采信息 → 出题 → 飞书表单 → 单文件交互式 HTML 报告。报告里每个结论都能点开，看到是哪几位受访者的哪几句原话。",
    problem: "调研报告只剩百分比，看不到人到底说了什么",
    alternatives: "问卷星、飞书表单自带统计",
    differs: "结论可下钻到受访者原话，数字由脚本统计不靠心算",
    price: "免费开源",
    link: "https://github.com/stoneyang0213/survey-to-report",
    linkLabel: "GitHub",
  },
  {
    slug: "repo-publish-guard",
    name: "repo-publish-guard",
    year: "2026",
    status: "开源",
    summary: "把项目开源之前，先查有没有把密钥和个人信息一起交出去。",
    detail: "工作区、暂存区、git 全部历史三层扫描。删了文件，删不掉历史——所以要在公开之前查。",
    problem: "开源时密钥或个人信息藏在 git 历史里，一公开就收不回",
    alternatives: "gitleaks、trufflehog",
    differs: "做成 AI 编程助手的 skill，把扫描、写 README、推送串成一个流程",
    price: "免费开源",
    link: "https://github.com/stoneyang0213/repo-publish-guard",
    linkLabel: "GitHub",
  },
  {
    slug: "career-compass",
    name: "Career Compass",
    year: "2026",
    status: "开源",
    summary: "AI 时代的职业罗盘，一个职业测评的 MVP。",
    detail: "前后端代码已开源，小程序版还没上架。",
    problem: "AI 改变了很多岗位，个人不清楚自己的能力该往哪挪",
    alternatives: "传统职业测评",
    differs: "从 AI 冲击的角度重新组织测评维度",
    price: "免费开源",
    link: "https://github.com/stoneyang0213/career-compass-v3",
    linkLabel: "GitHub",
  },
  {
    slug: "reading-wiki",
    name: "14 本书的阅读 wiki",
    year: "2026",
    status: "开源",
    summary: "非专业读者加一条 AI 流水线，7 天把 14 本讲阅读方法的书读成一张 wiki。",
    detail: "把 MIT 的「48 小时搞懂一个领域」和 Karpathy 的 LLM Wiki 合在一起：一个教你问什么，一个教你答案存在哪。32 张 wiki 页、全过程日志公开。",
    problem: "读了很多讲阅读方法的书，方法之间互相打架",
    alternatives: "读书笔记、思维导图",
    differs: "先用框架提问，再让 AI 维护一张会自我校对的 wiki",
    price: "免费开源",
    link: "https://github.com/stoneyang0213/karpathy-mit-reading-wiki",
    linkLabel: "GitHub",
  },
];

export const WRITINGS = [
  {
    title: "接过阿德勒 50 年前的叹息：AI 时代的阅读答案",
    date: "2026-04-16",
    summary: "7 天、14 本书、一条 AI 阅读流水线，回头看阿德勒那本《如何阅读一本书》。",
    link: "https://mp.weixin.qq.com/s/recEDI1YO3pjjmInT5iE_w",
  },
];

export const PROFILE = {
  name: "stoneyang",
  tagline: "宁可做错，不要空想。",
  oneLiner:
    "一人公司创业者。用 AI 把以前一个人做不成的事做成，做成的东西都放在这里。关心 AI、阅读和结构化思维。",
  github: "https://github.com/stoneyang0213",
  company: "东莞派加科技有限公司",
  icp: "粤ICP备2026059126号",
  site: "https://stoneyang.top",
};
