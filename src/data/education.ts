// AI 教育信息中心 · 首页三模块 + 详情
// 三个模块是并列关系：理念与方法（趋势文章）/ AI 工具 / 课程。
// 首页卡片直接亮关键字段，点进去看全量详情；搜索跨模块过滤。

export type Tone = "ok" | "warn" | "no" | "plain";

export interface Row {
  label: string;
  value: string;
  href?: string;
}

export interface Source {
  label: string;
  href?: string;
}

export interface Evidence {
  tone: Tone;
  kind: string;
  text: string;
  sources?: Source[];
  date?: string;
}

export interface Card {
  slug: string;
  title: string;
  /** 首页卡片上的一句话，40 字以内 */
  summary: string;
  /** 判决/状态标签，如「有条件能用 · 有人盯着才行」 */
  badge?: { tone: Tone; text: string };
  /** 详情页的完整字段表 */
  rows: Row[];
  /** 首页卡片直接亮出的字段（按 rows 里的 label 选取） */
  cardFields: string[];
  /** 首页卡片底部一行小字（来源 / 使用方式） */
  footLine?: string;
  /** 只参与搜索、不展示的关键词（家长会怎么搜） */
  tags?: string[];
  evidence?: Evidence;
  /** 详情页额外的一段说明（可选） */
  note?: { heading: string; body: string; items?: string[] };
}

export interface Module {
  key: string;
  label: string;
  cards: Card[];
}

const TREND: Card[] = [
  {
    slug: "ai-outsourcing-thinking",
    title: "用 AI 替代思考，认知可能先退步",
    summary: "短期分数上去，一周后撤走反而更低；换个不给答案的版本就翻正",
    cardFields: ["核心观点", "对家长意味着"],
    footLine: "来源：PNAS · 一手 · 2025",
    tags: ["作业", "成绩", "思考", "AI 写作业", "成绩下降", "学习方法"],
    rows: [
      {
        label: "核心观点",
        value: "孩子把思考外包给 AI，短期分数可能上去，长期能力可能下来。",
      },
      {
        label: "做了什么",
        value:
          "近千名高中生，用模仿普通 ChatGPT 界面的产品练习：正确率立刻高 48%；一周后撤走，成绩比从没用过 AI 的还低 17%。",
      },
      {
        label: "换个版本呢",
        value: "换成老师设计提示、不给答案的版本：正确率高 127%，撤走后负效应消失。",
      },
      {
        label: "对家长意味着",
        value: "问题不是「用不用」，是「怎么用」——同一批孩子，换个版本结果就翻正。",
      },
    ],
    evidence: {
      tone: "plain",
      kind: "一手",
      text: "另有 319 名知识工作者的调查：对 AI 越有信心，自报的批判性思考越少（相关性，不是因果）。",
      sources: [
        {
          label: "Bastani 等《Generative AI without guardrails can harm learning》，PNAS，2025",
          href: "https://www.pnas.org/doi/10.1073/pnas.2422633122",
        },
      ],
      date: "摘录于 2026-11-04",
    },
  },
  {
    slug: "frameworks-memory-to-judgment",
    title: "能力框架正在从记忆转向判断",
    summary: "UNESCO 把学生 AI 能力拆成四个维度，前两条是判断和伦理",
    cardFields: ["核心观点", "对家长意味着"],
    footLine: "来源：UNESCO · 一手 · 2024",
    tags: ["教育政策", "学校", "考试", "素质教育", "判断"],
    rows: [
      {
        label: "核心观点",
        value: "各国教育框架在把「记住什么」换成「会不会判断、能不能协作」。",
      },
      {
        label: "怎么拆的",
        value:
          "UNESCO 2024 年学生 AI 能力框架，四个维度：以人为本、AI 伦理、技术与应用、系统设计——前两条都是判断和伦理，不是「会用工具」。",
      },
      {
        label: "对家长意味着",
        value:
          "如果学校的评价标准还停在「记得牢、做得快」，那它和这份框架是错位的。你在家里补的应该是判断那一层，不是再刷一遍题。",
      },
    ],
    evidence: {
      tone: "plain",
      kind: "一手",
      text: "补充线索：OECD《Digital Education Outlook 2026》原页访问受限（403），相关数字未核，不下结论。",
      sources: [{ label: "UNESCO《学生 AI 能力框架》，2024", href: "https://www.unesco.org/zh/articles/ai-competency-framework-students" }],
      date: "摘录于 2026-11-06",
    },
  },
  {
    slug: "liberal-arts-return",
    title: "通识教育被重新请回台前",
    summary: "只有二手材料支撑，先记着，别拿它做决定",
    cardFields: ["核心观点", "对家长意味着"],
    footLine: "来源：媒体报道 · 二手待核",
    tags: ["通识", "文科", "博雅教育", "选专业"],
    rows: [
      {
        label: "核心观点",
        value: "越是 AI 能写能算，越有人主张把通识教育放回中心——它练的是提问和取舍，不是产出。",
      },
      {
        label: "对家长意味着",
        value: "先别拿它做决定。它值得记，是因为它和上一条同向（判断比记忆值钱），不是因为有大机构背书。",
      },
    ],
    evidence: {
      tone: "warn",
      kind: "二手待核",
      text: "来源为媒体报道与教育评论，未找到一手论文或机构原文；也未找到反方证据。",
      date: "摘录于 2026-11-06",
    },
  },
];

const TOOLS: Card[] = [
  {
    slug: "chatgpt-study-mode",
    title: "ChatGPT · 学习模式",
    summary: "改一个开关，从「给答案」变成「给提示」",
    badge: { tone: "warn", text: "有条件能用 · 有人盯着才行" },
    cardFields: ["产品定位", "适合谁", "适合年龄", "怎么用才对"],
    footLine: "使用方式：分步引导",
    tags: ["作业", "辅导", "聊天", "写作业", "给答案", "openai", "gpt"],
    rows: [
      { label: "产品定位", value: "分步引导，不直接给答案" },
      { label: "适合谁", value: "已经有「先自己想」习惯、想练思路的学生" },
      { label: "适合年龄", value: "13 岁以上可用，18 岁以下需家长同意", href: "https://openai.com/policies/terms-of-use" },
      { label: "怎么用才对", value: "打开学习模式，再问同一道题，让孩子体会两种回答的差别；卡住时先要提示，不要答案" },
      { label: "不适合做什么", value: "赶作业、抄答案" },
      { label: "做的好", value: "不换工具，改一个开关就拿到「有引导」的那一半效果" },
      { label: "做得不够", value: "官方没公布对照实验，效果还没被独立验证；官方措辞是「可以」引导，不是承诺「绝不直接给答案」" },
      { label: "产品链接", value: "chatgpt.com", href: "https://chatgpt.com/" },
      { label: "使用方式", value: "分步引导" },
    ],
    evidence: {
      tone: "plain",
      kind: "一手 + 独立证据",
      text: "官方帮助中心原话是「学习模式能用提问引导你，而不是马上给答案」。独立证据来自同一批高中生的实验：换成不让给答案的辅导版本，正确率 +127%，撤走后负效应消失。同一产品的普通对话模式是红灯——正确率立刻 +48%，一周后撤走比从没用过的还低 17%。",
      sources: [
        { label: "OpenAI《Introducing study mode in ChatGPT》，2025-07-29", href: "https://openai.com/index/chatgpt-study-mode/" },
        { label: "Bastani 等，PNAS，2025", href: "https://www.pnas.org/doi/10.1073/pnas.2422633122" },
      ],
      date: "摘录于 2026-11-04",
    },
  },
  {
    slug: "khanmigo",
    title: "Khan Academy · Khanmigo",
    summary: "方向对：不给答案只追问，但效应很小",
    badge: { tone: "warn", text: "有条件能用 · 别指望提分" },
    cardFields: ["产品定位", "适合谁", "适合年龄", "怎么用才对"],
    footLine: "使用方式：引导式学习",
    tags: ["辅导", "数学", "追问", "可汗学院", "提分", "家教"],
    rows: [
      { label: "产品定位", value: "引导式，不给答案，只追问" },
      { label: "适合谁", value: "孩子愿意提问、卡在一个具体知识点上" },
      { label: "适合年龄", value: "待查（家长账号可绑最多 10 个孩子）" },
      { label: "怎么用才对", value: "先陪孩子用三次，把「问它」变成习惯；放在「卡住的时候」，不是「写作业的时候」" },
      { label: "不适合做什么", value: "想「报个班就省心」的家长；要刷题提分的" },
      { label: "做的好", value: "方向对——不给答案、靠追问，是目前唯一没测出负效应的设计" },
      { label: "做得不够", value: "效应很小（两学年 0.06–0.08 个标准差）；孩子实际用得很少，再好的设计也白搭" },
      { label: "产品链接", value: "khanmigo.ai", href: "https://www.khanmigo.ai/" },
      { label: "使用方式", value: "引导式学习" },
    ],
    evidence: {
      tone: "plain",
      kind: "一手",
      text: "18 所中学、两个学年、田纳西一个学区的随机对照实验：两学年平均 0.06 个标准差，第二年 0.08；全程留在实验组的孩子 0.14。作者自己写：学生用得很少，原因是求助门槛和界面不主动。",
      sources: [{ label: "Oreopoulos & Low《One Click Away: AI Tutoring with Khanmigo in a Two-Year School Experiment》，NBER 工作论文" }],
      date: "摘录于 2026-11-04",
    },
  },
  {
    slug: "openmaic",
    title: "OpenMAIC",
    summary: "开源备课工具，老师用，不是给娃用",
    badge: { tone: "warn", text: "有条件能用 · 老师用，不是娃用" },
    cardFields: ["产品定位", "适合谁", "适合年龄", "怎么用才对"],
    footLine: "使用方式：开源部署",
    tags: ["老师", "备课", "开源", "课件", "清华"],
    rows: [
      { label: "产品定位", value: "备课与课程规划工具，不是刷题工具" },
      { label: "适合谁", value: "当老师的、教研的、想看清「一节课怎么被拆成结构」的家长" },
      { label: "适合年龄", value: "待查" },
      { label: "怎么用才对", value: "当老师/教研工具：一句话备一节课，再自己改；家长用它看结构，不是给孩子上课" },
      { label: "不适合做什么", value: "想「丢给孩子自己用」的家长；不会装环境、不想折腾的人" },
      { label: "做的好", value: "开源、能改，教学法真正进了产品，不只是套壳" },
      { label: "做得不够", value: "门槛高；「一句话备一节课」的质量还没被独立验证" },
      { label: "产品链接", value: "GitHub · THU-MAIC/OpenMAIC", href: "https://github.com/THU-MAIC/OpenMAIC" },
      { label: "使用方式", value: "开源部署" },
    ],
    evidence: {
      tone: "plain",
      kind: "一手（开源仓库）+ 二手（媒体报道）",
      text: "2026 年 3 月开源，8 月 28 日 v1.0 从课堂工具变成 Agent 工作台（课程级规划、教学法库、PPT 导入）。9 月 UNESCO 数字学习周现场演示。平台自报 58 万创作者、100 万门课、3400 万次交互（未经第三方审计）。",
      date: "摘录于 2026-11-04",
    },
  },
];

const COURSES: Card[] = [
  {
    slug: "ai-for-everyone",
    title: "AI for Everyone（吴恩达）",
    summary: "非技术背景也听得懂，6 小时 40 分，旁听免费",
    badge: { tone: "ok", text: "入门 · 非技术背景可上" },
    cardFields: ["难度", "适合谁", "时长", "费用"],
    footLine: "DeepLearning.AI · 旁听免费",
    tags: ["入门", "吴恩达", "免费", "网课", "家长学", "零基础"],
    rows: [
      { label: "难度", value: "入门。官方明说面向非技术背景，不需要编程或商业基础" },
      { label: "适合谁", value: "想先搞懂 AI 到底怎么回事的家长、老师、管理者。不适合想动手训练模型的人——那门课不教这个" },
      { label: "先决条件", value: "无。官方原话是不需要技术或商业背景" },
      { label: "时长", value: "6 小时 40 分，4 周，每周 2–3 小时" },
      { label: "费用", value: "旁听免费；证书 49 美元，可申请助学金" },
      { label: "课程链接", value: "dev.deeplearning.ai/courses/ai-for-everyone", href: "https://dev.deeplearning.ai/courses/ai-for-everyone" },
    ],
    evidence: {
      tone: "plain",
      kind: "一手",
      text: "推荐理由不是「吴恩达有名」，而是它把「AI 是什么」讲到非技术的人也能判断的程度，又没有滑到「AI 会取代一切」那种话上。",
      date: "课程页已核，摘录于 2026-11-06",
    },
    note: {
      heading: "还在核的两门",
      body: "这两门有印象、但课程页的字段没核全，所以先不开放——开一张全是「待查」的页面，等于没告诉你任何事。",
      items: ["清华大学 · AI 相关通识课：待核难度、先决条件、是否有对外公开的课程页", "项目式学习课（海外方向）：待核具体是哪一门、面向哪个年龄段、是否对外招生"],
    },
  },
];

export const MODULES: Module[] = [
  { key: "ideas", label: "理念与方法", cards: TREND },
  { key: "tools", label: "AI 工具", cards: TOOLS },
  { key: "courses", label: "课程", cards: COURSES },
];

/** 所有卡片拍平，详情页按 slug 取 */
export const ALL_CARDS: { card: Card; module: Module }[] = MODULES.flatMap((m) => m.cards.map((card) => ({ card, module: m })));

export const STANDARDS = {
  heading: "收录标准",
  lead: "三个模块共用同一套闸。过不了闸的内容，宁可空着，不凑数。",
  items: [
    { t: "能点开原文", d: "每个数字、每个判断都要能追到出处页面，追不到的不写。" },
    { t: "一手信源 ≥70%", d: "每条标清一手还是二手；二手就写二手，不冒充机构背书。" },
    { t: "反方并列", d: "有相反证据就并排摆出来；找不到反方，就写明「未找到反方」。" },
    { t: "摘录 ≤2 句 60 字", d: "只写可核实的事实，不用侮辱性词，留一个纠错邮箱。" },
  ],
  notDoing: {
    heading: "不做的事",
    items: ["不排名、不打分——适不适合你，只有你知道你花了多少时间。", "不接付费推荐，不做导流链接。", "不写「AI 会取代一切」这类谁都不用负责的话。"],
  },
};
