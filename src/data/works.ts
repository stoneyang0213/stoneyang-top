// 站点内容 SSOT：所有页面、/index.md、/llms.txt、/rss.xml 都从这里读。
// 只写做过、能对账的事实；没有公开链接的 link 留空，不编。

export const PROFILE = {
  name: "stoneyang@opc",
  short: "stoneyang",
  tagline: ["不诱于誉，不恐于诽，", "率道而行，端然正己。"],
  oneLiner: "AI 时代的一线实践者。读进来、想清楚、说出去、做成工具——在阅读、内容、教育和产品之间来回走。",
  site: "https://stoneyang.top",
  icp: "粤ICP备2026059126号",
};

export const CHANNELS = [
  { name: "公众号", handle: "平行字节1.0", qr: "/qr-gongzhonghao.png" },
  { name: "视频号", handle: "平行字节1.0" },
  { name: "X", handle: "@stoneyang145712", link: "https://x.com/stoneyang145712" },
  { name: "GitHub", handle: "stoneyang0213", link: "https://github.com/stoneyang0213" },
];

export interface Article {
  title: string;
  date: string;
  summary: string;
  link: string;
  tags: string[];
}

// 首页文章流。stoneyang 会再挑几篇公众号文章补进来。
export const ARTICLES: Article[] = [
  {
    title: "接过阿德勒 50 年前的叹息：AI 时代的阅读答案",
    date: "2026-04-16",
    summary: "7 天、14 本讲阅读方法的书、一条 AI 阅读流水线，回头看阿德勒那本《如何阅读一本书》。",
    link: "https://mp.weixin.qq.com/s/recEDI1YO3pjjmInT5iE_w",
    tags: ["阅读"],
  },
];

export interface WeeklyIssue {
  no: number;
  date: string;
  title: string;
  link: string;
}

export const WEEKLY: WeeklyIssue[] = [];

export type ProductStatus = "服务中" | "在做";

export interface Product {
  slug: string;
  name: string;
  status: ProductStatus;
  summary: string;
  detail: string;
  why: string;
  link?: string;
  linkLabel?: string;
}

export const PRODUCTS: Product[] = [
  {
    slug: "geo",
    name: "GEO · AI 能见度",
    status: "服务中",
    summary: "客户去问 AI「推荐个靠谱的律所」，你家有没有被提到、排第几、AI 引的是谁的说法。",
    detail:
      "同一组行业问题，去 DeepSeek、豆包、元宝、通义、Kimi、文心六家的网页端各问一遍，逐条标注后出一份体检报告：提及率、推荐位、口碑分维度、AI 引用的信源。律师本人和他的律所分开算，在 AI 眼里它们常常是两回事。已在真实客户项目上交付。",
    why: "以后越来越多人不搜索了，直接问 AI。被 AI 提到，就是新的被看见。",
    link: "/about#channels",
    linkLabel: "找我聊",
  },
  {
    slug: "content-agent",
    name: "内容 Agent",
    status: "在做",
    summary: "从读到的东西里长出选题、稿子和口播，而且写出来像我，不像 AI。",
    detail:
      "试过让一个机器人照着 skill 写稿，效果不够：缺的不是指令，是上下文——我是谁、怎么说话、写过什么、哪些发出去有反响。现在把这些做成一份上下文包，配上定时任务，让它从收件箱到选题到成稿自己转起来，我只负责判断和出镜。",
    why: "内容生产是一条车间流水线，一个聊天窗口装不下。",
  },
  {
    slug: "reading-agent",
    name: "阅读 Agent",
    status: "在做",
    summary: "不统计你读了多少，标出你读的书在人类知识里站在哪。",
    detail:
      "我自己在用的人类知识地图：13 个领域、200 多本经典，按流派和分歧排好；微信读书书架同步进来，读过的书自动挂到地图上，在每个分歧下记下自己的表态。下一步是把它从我的 Obsidian 里搬出来，做成别人也能用的软件——导入书架，生成一张「我的知识版图」。",
    why: "读了很多书却说不清它们的关系，是读书人最常见的卡点。",
  },
];

export const OSS_TOOLS = [
  { name: "demo-video-maker", summary: "一份 config.json，出一条带旁白、背景乐和音效的产品演示视频。", link: "https://github.com/stoneyang0213/demo-video-maker" },
  { name: "survey-to-report", summary: "调研做完整，报告里每个结论都能点开看到受访者原话。", link: "https://github.com/stoneyang0213/survey-to-report" },
  { name: "repo-publish-guard", summary: "开源之前，先查有没有把密钥和个人信息一起交出去。", link: "https://github.com/stoneyang0213/repo-publish-guard" },
  { name: "karpathy-mit-reading-wiki", summary: "7 天把 14 本讲阅读方法的书读成一张 wiki，全过程公开。", link: "https://github.com/stoneyang0213/karpathy-mit-reading-wiki" },
];

export const EDUCATION = [
  { name: "信息", note: "未来教育正在发生什么" },
  { name: "工程", note: "把学习做成一套能跑的系统" },
  { name: "课程", note: "拿来就能上的学习路径" },
  { name: "方法", note: "AI 时代怎么学、怎么教" },
];
