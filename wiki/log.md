# stoneyang.top 操作日志

每次开工/收工在顶部追加,倒序。

---

## 2026-12-01（收工）| 创新教育栏目定型 + 4 套 Skills + 13 篇深度图文升级 ✅

### 成果概览
- 云端 Hermes 捞取 41 条教育线索，经 3 路并行调研沉淀图文深度解读与配图规范。
- 改造「创新教育」列表与详情页并经 `1280×900` 与 `390×844` 浏览器视觉验收（清除原对比临时页）。
- 沉淀 4 套项目级 Skills 体系，并将全部 13 篇条目（`ideas` 5 / `methods` 2 / `tools` 4 / `tutorials` 2）升级为免翻原文深度解读，配齐 14 张经人工逐张核对零错字的配图。

### 关键变更文件
- 前端与样式：`src/utils/education.ts`、`src/pages/education.astro`、`src/pages/education/[slug].astro`、`src/styles/education-detail.css`
- 项目级 Skills：`.agents/skills/`（`opinion-lead`、`education-rewrite`、`article-visuals`、`baoyu-article-illustrator`、`baoyu-infographic`）
- 规范与资产：`docs/adr/0001-my-note-must-come-from-stoneyang.md`、`public/uploads/education/`、`docs/visual-prompts/`

### 验证结果
- `npx astro check`：0 errors / 0 warnings。
- `npx astro build`：生成 32 页静态站点通过。

### 踩坑与教训
- Astro 动态路由 `[slug].astro` 内联 `<style is:global>` 易被 Vite HMR 缓存，需抽离为独立样式文件 `import`（`src/styles/education-detail.css`）。
- Windows 沙箱下运行 Astro 构建/检查需设置 `$env:ASTRO_TELEMETRY_DISABLED='1'`。
- VPS 调用 Hermes 运行在 `root` 下，非交互调用须用 `sudo hermes chat --oneshot --yolo`；`lark-cli base` 默认 bot 身份报 `not_configured`。

### 下阶段入口
- 暂不上线，转入「飞书多维表格 → Hermes → 官网发布」自动化工作流设计。
- 下次开工先拍板 4 个边界问题（详见 `_next_session_bootstrap.md`）。

---

## 2026-09-06(收尾)| 真相:那不是"核查通知",是 lawyerzhong.cn 新增备案的**驳回原因** · 已重新提交 ✅

### 关键澄清(我前面理解错了一整轮)
stoneyang 最初转述的那段管局三条要求,**没有来源上下文**,我按"独立的核查整改工单"处理,
花了一轮教他"去腾讯云备案系统找工单回复",还拟了整改回复稿。他截图后真相才出来:

**那是他提交 `lawyerzhong.cn` 新增网站备案后,腾讯云/管局给的驳回原因** ——
"你单位名下已备案的 www.stoneyang.top 打不开,先弄好再说"。腾讯云工作人员说的
"要备案 lawyerzhong 得先把 stoneyang.top 备案上去",指的就是这个前置条件。

→ **不需要发任何回复**,整改做完直接在驳回页面点「提交审核」重新提交即可。整改回复稿作废
(留着备用:第二段列的经营范围对应关系,备案专员来电时能直接念)。

**教训**:收到转述的外部通知/报错,**先要来源截图再设计处理流程**。没有界面上下文时,
"这段文字是什么流程里的哪一步"是猜的,猜错就是整轮返工。

### 状态
- 已点「提交审核」重新提交 lawyerzhong.cn 的新增备案(2026-09-06)
- stoneyang.top 三条驳回要求全部满足:可访问(HTTPS)/ 页脚备案号+工信部链接 / 内容合经营范围
- 律师站备注写得稳:定位派加为技术服务方,明确否认在线法律咨询和收费
  (正是 `case-zhong/备案执行步骤_东莞派加_20260826.md` §4 担心的点)

### 审核期纪律(1~3 周,别手贱)
- **stoneyang.top 必须全程保持可访问** —— 审核期别动服务器、别改 DNS、别停 nginx
- **管局会打网站负责人手机核实**,陌生号码必接(他自己文档 §7 记的坑)
- `zhong.stoneyang.top` **保持下线到备案通过** —— 审核期挂着律师内容风险更大。
  代价:钟律师看不了预览稿,**要跟他打招呼**
- 备案通过后三件事(见 `case-zhong/备案执行步骤` §8):页脚填 lawyerzhong.cn 备案号 /
  公安联网备案(30 日内)/ 提醒钟律师向律所报备(5 个工作日内)

---

## 2026-09-06(第三场)| 站点定位从「个人 IP」PIVOT 成「公司官网」✅

stoneyang 拍板:**以公司形式对外展示**,去掉个人简历、"我亲手造的东西"等个人化内容;
产品收敛为 IP 自媒体产品 / GEO / FDE 三个方向;**页面简洁、少跳转**。

### IA 变更(4 页 → 2 个内容页)
```
/            首页(6 段:HERO / 痛点 / 方法三步 / 业务方向 / 关于我们 / 联系)
/products    三个方向的详细说明(唯一一次跳转)
/search /404 保留
✗ /about     停用(_about.astro)—— 个人简历
✗ /projects  停用(_projects.astro)—— 个人开源作品墙,且有 [[待定]] 占位符没填
```
导航改全锚点:方法 · 业务 · 关于 · 联系(`/#method` `/#services` `/#about-us` `/#contact`)

### 去个人化(逐条替换,不是删了事)
- 第 4 段「先看我**亲手造**的东西」(14本书Wiki / Career Compass / 税务工作台 / 飞书数字员工)
  → **「三个方向,一条主线」**三张卡
- 第 5 段「我是谁 / 凭什么信」「一个把 AI 当手艺练的**创业者**」(浙大创客班 / 三顶帽子 / 一人公司)
  → **「一家把 AI 当手艺做的技术公司」**(公司/团队/做事方式三块)
- Header logo `stoneyang · AI 转型架构` → `派加科技 · AI 落地交付`
- HERO eyebrow `AI 企业转型架构设计师` → `东莞派加科技有限公司`;全文"我"→"我们"
- 联系区「个人微信」→「业务咨询」;公众号 desc 去掉"一人公司"
- `constants.ts` SOCIALS 删掉个人 GitHub(`stoneyang0213`),只留邮件
- `config.ts` author/title/desc 全部公司化
- **验证**:线上扫 8 个个人化关键词(亲手造/我是谁/浙大/一人公司/三顶帽子/创业者/个人微信/stoneyang0213)**全部 0 命中**

### 三个方向的文案(按真实成熟度写,没做到的不写)
| 方向 | 标签 | 依据 |
|---|---|---|
| GEO | 已有客户项目 | `geo-research` 有方法论+行业报告+4 个 case,钟律师那单有合同 |
| IP 自媒体产品 | 打磨中 | vibe-video-factory 三件 PoC 跑通;feishu-video-factory 还卡 Task0 |
| FDE 交付工程 | 交付工程(**无案例**) | KODEC 没成交、观猹是共学营作业不是客户、数字员工是备课库 → **不编案例** |

GEO / FDE 都配了中文人话解释(Generative Engine Optimization / Forward Deployed Engineer)。
`/products` 每个方向加 3 条做法要点 + 一行真实状态。

### 视觉修复(截图才发现,HTML 检查看不出来)
`/products` 是 6/26 warm-editorial 改版**漏掉的页面**,还留着旧 Apple 蓝:
- `.products-h1 .accent` 蓝紫渐变 `#0071e3→#5856d6` → `var(--accent)` 珊瑚
- `.product-os` 卡蓝紫光晕 + `#000` → 珊瑚光晕 + `var(--bg-dark)` 暖墨
- `.product-reading` 橙红渐变 → `var(--surface-card)` 暖卡底
- 首页业务段原本 4 张卡(含"陆续补充"留白卡),3 列布局排成 3+1 → 去掉留白卡,整齐一行

**教训**:改完只 grep HTML 不够,`.reveal-stagger` 默认 `opacity:0`,截图不滚动会全白;
验证布局用 `$B js "document.querySelectorAll('.reveal,.reveal-stagger').forEach(e=>e.classList.add('in-view'))"`
强制显示再截图,比滚动可靠。

### 待 stoneyang 确认的文案事实
- GEO 卡写的「已在真实客户项目中落地」—— 依据是 case-zhong 有合同,他要确认这个说法的分寸
- 关于我们「技术、法律、供应链背景的成员组成交付团队」—— 原文是"律所、顺丰背景",
  我改成不点名第三方公司(拿别家品牌背书有风险),他要确认表述是否属实

---

## 2026-09-06(下半场)| DNS 切换完成 + HTTPS + 内容合规改造 ✅ 只差发整改回复

### DNS 彻底搬回阿里云(Cloudflare 出局)
- stoneyang 拒绝"CF 灰云"折中,拍定 NS 搬回阿里云。发现阿里云侧**早有一套 8 条记录**(此前因 NS 在 CF 而全部不生效)
- **实测发现 `api` / `www` / `@` 三条不在阿里云** —— 直接切 NS 会让 api 站当场挂掉。补齐后才切
- **可复用手艺:切 NS 前的预检**。直接向目标 NS 查询,不用等生效就能验证配置:
  `dig +short @dns23.hichina.com www.stoneyang.top A`(两台 NS 都要查)
- NS `christian/gracie.ns.cloudflare.com` → `dns23/dns24.hichina.com`;注册局同步比官方说的 24-48h 快得多(约 10 分钟)
- HTTPS:`sudo certbot --nginx -d stoneyang.top -d www.stoneyang.top --redirect`,证书至 2026-12-07,自动续期已配

### 营业执照到手 → 内容合规改造(管局第 1 条"内容符合经营范围")
东莞派加科技有限公司 · 91441900MAE6JRRL9H · 经营范围覆盖三个新方向:
- IP 自媒体工具 → 软件开发 / 人工智能应用软件开发
- GEO → 网络技术服务 / 数字技术服务 / 技术推广
- FDE → 信息系统集成服务 / 人工智能行业应用系统集成服务 / 信息技术咨询服务

**唯一风险点是"课程"**:执照里培训类带条件("不含教育培训、职业技能培训等需取得许可的培训"),
而教育在工信部前置审批目录内。改动:
- `products/index.astro` 改为三方向卡片(GEO / FDE 都配中文人话解释),旧的"一人公司方法论产品"叙事作废
- `products/ai-reading.astro` / `agent-os.astro` **改名加 `_` 前缀移出构建**(Astro 忽略 `_` 开头文件,**文件未删,可逆**)
- `about.astro`:"AI 教育从业者:AI 阅读课程是我第一条产品线" → 改为指向三方向;meta description "AI 教育" → "AI 落地"
- `Footer.astro` 补 **东莞派加科技有限公司** —— 管局核查"网站与备案主体对应"的直接证据,原来全站没有这五个字
- **保留**两处含"课程/培训"的否定语境文字(首页"买了一圈 AI 工具和课程…"、about「✗ 不做什么」里的"营销培训者/AI 教育专家(自封的那种)"),删掉反而失真
- 建了风险词扫描习惯:`for w in 课程 培训 招生 学员 试听 教育; do grep -l "$w" dist/**/*.html; done`

### 律师站 zhong.stoneyang.top 核查期下线(stoneyang 拍板)
- 冲突点:`case-zhong/备案执行步骤_东莞派加_20260826.md` §4 早已预判"信息科技公司主体 + 律师执业内容"有驳回风险,
  但那份文档假设 stoneyang.top 平静;**现在它正被核查**,子域挂第三方专业服务内容是额外暴露面
- 处理:`sudo unlink /etc/nginx/sites-enabled/zhong.stoneyang.top`(**配置本体 + `/var/www/lawyerzhong` 都保留**)
- 恢复:`sudo ln -s /etc/nginx/sites-available/zhong.stoneyang.top /etc/nginx/sites-enabled/ && sudo nginx -t && sudo systemctl reload nginx`
- 验证:请求落 nginx default,「钟维国」字样出现 0 次
- ⚠️ **要通知钟律师**:预览站暂时看不了,改稿节奏受影响

### 验证结果(全绿)
主站 4 页 200 / 旧产品页 404 / 律师内容 0 命中 / 页脚三要素齐 / api 站未受影响 / hermes active

### 待办
- **发整改回复**(回复稿已拟好,在会话里;发前 stoneyang 自查每句是否属实)
- 三个 Vercel 子域(show / truelove / lianai)仍暂停中,核查过后再定
- 产品细节 stoneyang 后补,补了再迭代产品页(现在是"最低限度过审"版本)
- 仍未 commit(工作区混着 6/26 B2B 改版未提交改动)

---

## 2026-09-06 | ICP 备案整改 · 部署迁出 Cloudflare Pages → 腾讯云 VPS ⏸ 卡 DNS(待 stoneyang 手动)

管局通知:已备案网站 `www.stoneyang.top` 无法访问,要求 ①开站且内容合经营范围 ②首页底部放备案号并链到 beian.miit.gov.cn ③不用就注销。

### 根因(DNS 实测,不是代码问题)
- `www.stoneyang.top` → NXDOMAIN;根域 `stoneyang.top` → 只有 SOA,无 A 记录
- 自定义域从来没绑成(呼应 2026-04-25 log "自定义域还没绑")
- 域名链路三方分工本次才摸清:**阿里云**=注册商 / **Cloudflare**=解析商(NS 指 `christian`+`gracie.ns.cloudflare.com`,CF Pages 时期留下)/ **腾讯云 VPS 124.220.226.22**=服务器 **且是备案接入商**

### 决策:部署迁出 CF Pages,全量落腾讯云 VPS
- 理由:大陆 ICP 备案 + 境外托管 = 接入信息不符,会招二次整改/注销;且 CF 国内访问不稳,管局审核那一刻打不开概率高
- stoneyang 追问"域名阿里云+服务器腾讯云,为什么还要碰 Cloudflare" → 拒绝"CF 灰云 DNS only"折中方案,拍定 **NS 一并搬回阿里云**,Cloudflare 彻底出局
- **教训**:解释 DNS 必须先分清"注册商 / 解析商 / 服务器"三个角色,直接说"去 Cloudflare 加记录"会让人莫名其妙

### 已完成并验证
- `src/components/Footer.astro` 末尾加备案号 `粤ICP备2026059126号` + `https://beian.miit.gov.cn/` 外链;`npm run build` 通过,8 个页面全含
- dist 打包上传 VPS `/var/www/stoneyang-top`(2.5M,属主 www-data)
- 新建 `/etc/nginx/sites-available/stoneyang.top`(server_name 含根域+www,照抄 zhong 站的 Astro directory-format `try_files`),`nginx -t` 通过 + reload
- 回环验证:`Host: www.stoneyang.top` → **200**,页面含 `ICP备2026059126号` + `beian.miit.gov.cn/`
- 未误伤既有服务:`hermes-gateway` active / api 站 301(自身 https 跳转)/ zhong 站(律师站)200
- DNS 区域全量扫描:**只有 `api` + `zhong` 两条 A 记录**,根域无 A/MX/TXT/CAA(无邮箱 → 搬家零风险;CAA 空 → certbot 不会被拦)

### 待办(卡 stoneyang 手动,顺序不能反)
1. 阿里云云解析先建 4 条 A:`@` / `www` / `api` / `zhong` → `124.220.226.22`
2. **再**改 NS 回阿里云(顺序反了 api + 律师站会断)
3. 生效后 Claude 收尾:certbot 签 HTTPS + 外网按管局视角实测 + 写整改回复

### 待 stoneyang 确认的两个事实
- **备案号后缀**:照抄的是他转述的 `粤ICP备2026059126号`,**未核**。网站备案号通常带 `-1`,不带的是主体号,写错整改白跑一轮
- **营业执照经营范围**:管局第 1 条要"内容符合经营范围",首页定位"AI 企业转型架构设计师",执照没有信息技术服务/技术咨询类表述就会卡

### 没做的
- **未 commit**:工作区还混着 2026-06-26 B2B 改版的未提交改动,不替 stoneyang 打包提交
- HTTPS:certbot 需解析生效后才能签,留下次
- CF Pages 项目 / Cloudflare zone:先留着当保险,稳定一周后再清理

---

## 2026-05-13 | 多产品中枢架构 v0 · 阶段 1+2+3(P0)完成 ✅

stoneyang 主动发起,从"主题阅读挂哪里 / 子站 vs 路由"局部问题展开,经一轮 reframe 升级为 **stoneyang.top 多产品中枢架构** 元决策。

按 playbook 8 阶段流水线**首次完整跑通**(阶段 0 → 1 → 2 → 3 实现 P0a-h)。

### 阶段 0/1/2 plan 产出
- `changes/2026-05-13-multi-product-hub/` 4 件套 + playground.html
- 5 个核心决策拍定:三层 C(Products/Projects/Posts)/ 范式 A 扁平 / Posts C-2 并回主站 / design tokens c 手动 copy / coming-soon 卡 disable+徽章
- 跑过 `/gstack-plan-eng-review` 工程评审(68/100 → P0 修补后 ~78/100),P0 5 项全修
- memory `project_stoneyang_top_website` 同步:三层重定义 / 部署状态 / 路由决策树

### 阶段 3 实现 commits(feat/multi-product-hub 分支)
```
7408cd9 feat(content): schema + safeUrl 安全约束
b9226a3 feat(content): 迁 4 Products 元数据
9861704 feat(content): 迁 3 Projects 元数据
2c9805f refactor(products): index.astro collection 驱动 + 2 新卡 + coming-soon
80bb367 refactor(projects): projects.astro collection 驱动
763882c feat(posts): /posts 列表 + 详情 + 首篇
9387d81 chore(nav): 文章导航并回主站(blog 子站作废)
```

### 反转的旧决策
- `/posts` 思考区 2026-04-23 删 + 外链 blog 子站 → 2026-05-13 并回主站
- "Products = 能变现"旧定义 → 重定义为"公开发布给人用"
- ai-reading/agent-os 改为 [slug].astro 动态路由 → **实现期发现** 745 行超详细产品页,撤回保留独立 .astro

### 没做的
- P0i 测试 gate(scripts/check-links + Playwright):**留 P1 阶段**(stoneyang 没坚持)
- 视觉迭代:stoneyang 拍定"内容固化后再调",本 session 不动卡片样式
- feat → main 合并:**不主动**,留 stoneyang 决定合并时机
- 自定义域 / 子站绑域:**stoneyang 手动**(DNS + CF)
- `D:\projects\qiaomu-blog\` 清理:stoneyang 决策保留/删

### 下次开工
读 `_next_session_bootstrap.md`,5 个路径(A 视觉 / B 内容 / C P0i / D 部署 / E qiaomu 清理)按需选。

### 关键教训
- **改文件前必须 Read 源码**:design.md §2.1 schema 设计时没读 ai-reading.astro 实际内容(745 行 8 段自定义 section),实现期才发现"不能塞 collection markdown",架构修正一次 → memory `feedback_code_fact_source_of_truth` 又一案例
- **playbook 8 阶段实战首跑**:走通 0→1→2→3,产出 4 件套 + playground + eng review + 7 commits 全链路,验证 my-skill-playbook v1 可执行

---

## 2026-04-25 | Day 6 · Day 5+ 推线 + 移除动态 OG 图链路 ✅

硬截止当天开工。两件事:

**1. 移除未用的动态 OG 图生成链(build 解封)**
- build 卡在 `src/pages/og.png.ts` endpoint — Google Fonts (`fonts.gstatic.com`) GFW 超时
- 排查发现整条链路无引用:`config.ts:7` 已指向静态 `public/astropaper-og.jpg`,Layout fallback `/og.png` 永远走不到
- 按 dead-weight 公理整链路清除:
  - `src/pages/og.png.ts`(动态路由)
  - `src/utils/generateOgImages.ts`(Resvg 包装)
  - `src/utils/loadGoogleFont.ts`(GFW 卡这里)
  - `src/utils/og-templates/site.js`(SVG 模板)
- commit `6a25671`,5 files / -255 / +80(其中 80 来自 bootstrap 改动)

**2. Day 5+ 推线 stoneyang-top.pages.dev**
- `npm run build` 通过,8 页 + Pagefind 1064 词索引(与 Day 5+ 本地一致)
- `npx wrangler pages deploy dist --project-name=stoneyang-top` 成功
- preview: https://bc8804c4.stoneyang-top.pages.dev
- production alias: https://stoneyang-top.pages.dev(身份重构 + 博客外链 + 删 OG 链都已上线)

**Day 6 剩余抛光(优先级 stoneyang 拍)**
- [ ] favicon 换 Apple 圆角方 SVG(当前 AstroPaper 默认 A 形 logo)
- [ ] 自定义 OG 分享图(`public/astropaper-og.jpg` 仍是 Bauhaus)
- [ ] 移动端 DevTools 走查 5 section + /about + 产品 + /projects
- [ ] 绑定 stoneyang.top 自定义域(stoneyang DNS 操作)

**异常待处理**
- 工作树有 untracked `preview-vue/`(带 dist/node_modules),不在剧本里。等 stoneyang 决定清理或保留
- Step 5 qiaomu 子站 `blog.stoneyang.top` 仍待 stoneyang 手动跑

---

## 2026-04-23 | Day 5+ · 身份重构 + 博客模块外链化 ✅

stoneyang 今天提两件事推翻部分 Day 5 决策:

**1. 身份语言重做**(全站 + CLAUDE.md + memory 一起改)
- 旧:"超级个体 OS · 零到一验证玩家 · meta 验证者"
- 新:"一人公司创业实践者 · 极简创业 · AI 教育从业者"
- 理由:"玩家"措辞不严肃,与对外要求的"非常专业"调性冲突
- 改动文件:`src/config.ts` / `src/pages/index.astro` / `src/pages/about.astro` / `src/pages/products/index.astro` / `src/pages/projects.astro` / `Claude.md` 第 46 行 / 全局 `~/.claude/CLAUDE.md` 身份段 / memory `user_identity.md` / memory `project_stoneyang_top_website.md`
- **保留不动**:CLAUDE.md 第 17-19 行"最大陷阱:用学习回避输出"反拖延锚 + `feedback_tool_procrastination` memory — stoneyang 明确要求"不管什么身份都不应该用学习逃避行动"
- "AI 教育从业者" ≠ "AI 教育专家":从业者是客观事实,专家是自封宣告;scope-no 保留"AI 教育专家(自封的那种)"

**2. "思考" `/posts` 模块整体拆除,导航"文章 ↗"外链到 `blog.stoneyang.top`**
- 理由:stoneyang 觉得沉浸式阅读书架 UI 花哨,且 md 写作不顺手
- 接入 qiaomu-blog-opensource fork(Next.js + CF D1/R2 + Novel/Tiptap 富文本 CMS,后台可视化写作 + AI 自动摘要)作为独立子站
- qiaomu 技术栈与 Astro SSG 不兼容,只能子域名独立部署(不嵌入主站)
- 删除清单(git history 可回滚):
  - `src/pages/posts/` 整目录
  - `src/data/blog/` 整目录
  - `src/layouts/PostDetails.astro`
  - `src/pages/rss.xml.ts`
  - `src/content.config.ts`
  - `src/pages/tags/` + `src/pages/archives/` 整目录(blog collection 专用)
  - `src/components/Card.astro` / `EditPost.astro` / `Pagination.astro`(博文专用)
  - `src/utils/getSortedPosts.ts` / `getPostsByTag.ts` / `getPostsByGroupCondition.ts` / `getUniqueTags.ts` / `postFilter.ts` / `getPath.ts`
  - `src/utils/og-templates/post.js`
- 改动:`src/components/Header.astro` menu 加 external 属性,"文章 ↗" 新 tab 外链;`src/layouts/Layout.astro` JSON-LD BlogPosting → WebSite,RSS link 删;`src/utils/generateOgImages.ts` 删 post 部分

**Build**: `exit 0`,8 页生成,pagefind 索引 1064 词 OK
**待办**: qiaomu fork 部署到 `blog.stoneyang.top`(Step 5,需 CF D1/R2 一键 Deploy + DNS blog CNAME);主站 wrangler deploy 收尾

---

## 2026-04-22 夜 | Day 5 patch 2 · 手机菜单居中 + 标点统一 + /posts lead 深度化 ✅

stoneyang 二轮验收的 3 个点:

**1. 手机端 hamburger 菜单左对齐 + 空白**
- `Header.astro` menu-items 改:`w-44` → `w-36`,`p-2` → `p-1.5`,ul 加 `text-center`,a 也加 `text-center`;desktop 用 `sm:text-start` 复原
- 改后每项居中 + 菜单容器更紧凑

**2. 全站标点统一**(stoneyang 指出 find-me "三个平台。同名 stone杨。"中间应是逗号)
- 扫了所有 h1/h2,把中文结尾的英文 `.` 全部改为中文 `。`
  - `/index.astro`: `三个平台。同名 stone杨。` → `三个平台,同名 stone杨。`
  - `/about.astro`: `零到一验证玩家.` → `零到一验证玩家。`
  - `/products/index.astro`: `meta 方法论.` → `meta 方法论。`
  - `/products/ai-reading.astro`: `系列课.` → `系列课。`
  - `/projects.astro`: `可 fork 的模板.` → `可 fork 的模板。`
  - `/posts/[...page].astro`: `一本小书.` → `一本小书。`
  - 保留英文句号:`超级个体 OS.` / `Agent OS.`(品牌英文缩写,作 Apple 致敬风格)
- **项目 Claude.md 加入"标点规范"小节**(追加到"文案风格公理"段内,让另一 session 也遵守):
  - 中文句末 `。`,分句 `,`,省略号 `……`,破折号 `——`,并列 `/` 或 `·`(不用 `、`)
  - 双引号中英半角/全角一致
  - 问号 `?` 慎用 `!`(弱传播不煽情)
  - 例:`三个平台。同名 stone杨。` → `三个平台,同名 stone杨。`

**3. /posts lead 文案太单薄**
stoneyang 要求主打"精选 + 深度",结合思考与实践,让人愿意点。
改版:
```
由我精选的深度长文。
一本 = 一个主题,一次说透。思考与实践各半,单篇不低于 1500 字 — 读完能记住一个立场。
不追热点,不做碎片观点,不装专家。点开就读,完全免费。
```
三段节奏:是什么 → 深度标准 → 不是什么。"不装专家"明确弱传播,符合 Brand Voice。

**Build**: `exit 0`, Pagefind 索引 6 页不变
**部署**: wrangler 进行中

---

## 2026-04-22 夜 | Day 5 patch 1 · stoneyang 首轮验收 feedback 修复 ✅

stoneyang 在 asus vivobook 浏览器 + 手机上过了一遍,给了 8 个修复点。全部并行改完。

**改动**:

1. **三顶帽子 PM 文案**(`/about`): 去掉"浙大管院"具体学校名,改为"受过系统化创业训练 + 互联网 PM 经验"。符合弱传播原则 + 对应 stoneyang 个人档案"浙大创客班 + 创业公司经历"的公开版本
2. **标题换行孤儿字**(所有 h2): `global.css` 的 `.section-h2` 加 `text-wrap: balance`,max-width 从 900px 扩到 1080px,让浏览器自动平衡多行标题的折行。hero-h1 / detail-hero-h1 / about-h1 / products-h1 / projects-h1 / posts-h1 同步加 text-wrap balance
3. **about 第 3 条信念**: 原来第 3 条"AI 压缩脚手架"是 AI 阅读产品的原则,错放在 /about 的"我相信"里。换成"修辞以立诚(《易经》)+ 弱传播(邹振东 2018)"—— 这条更 general,呼应 Brand Voice 公理
4. **"知识付费大师"引号去掉**(`/about` scope section)
5. **《接过阿德勒 50 年前的叹息》从 /projects 移到 /posts**:
   - `projects.astro` 删阿德勒卡(剩 14本书wiki / Claude Code / /exit / 待补 4 张)
   - 新建 `src/data/blog/02-adler-wechat-article.md` 作为外链书:frontmatter `canonicalURL` 指公众号,正文是摘要 + 跳转原文 CTA,stoneyang 未来有新文章同样以 md 形式加
6. **/posts lead 文案**:由"深度长文,单主题论证,1500 字起。避开公众号营销腔..."改为 stoneyang 指定的"由我推荐阅读的深度长文。单主题论证,点开就读,完全免费。"
7. **/about hats 标题精简**: "一个人戴三顶帽子,每天切换。"→ "一个人,戴三顶帽子。"(配合 text-wrap balance,不再孤儿字)
8. **手机端 hamburger 菜单竖字修复**: 根因是 menu-items 的 `ul` 在 absolute + 无 width 时被 shrink-to-fit 到 1 中文字符宽,导致"我是谁"被压成竖字。修复: 给 mobile `w-44`(176px)+ `top-full mt-2` 正确定位,每个 `li` 加 `whitespace-nowrap` 兜底

**Build**: `exit 0`, Pagefind 索引 6 页(+1 阿德勒)
**部署**: wrangler pages deploy 进行中

**待 stoneyang 二轮验收**:
- [ ] 桌面标题换行是否改善(asus vivobook + 其他中宽屏)
- [ ] 手机端 nav 展开是否正常
- [ ] 阿德勒文章 /posts 入口是否合适(点进去是摘要 + 公众号跳转,不是全文镜像)

---

## 2026-04-22 晚 | Day 5 · 切 Apple 视觉 + IA 重构 + 两 session 对齐机制 ✅

**触发**: stoneyang 4 天沉默后今天回来审视,做了三个方向决策:
1. **视觉换 Apple 风**(`previews/style-d-apple.html` 为 ground truth),替换 Day 3 Bauhaus
2. **IA 从 5 档收到 4 档**(砍 /resources),/projects 具体内容走飞书外链
3. **两 session 并行**:本 session 搭框架占位,另一 session 谈文案;引入 `wiki/content-slots.md` + `wiki/content-drafts/`

**plan**: `C:\Users\33625\.claude\plans\keen-wiggling-aho.md`

**核心产出 (10 个 task 全部 completed)**:

### 基础设施(新)
- `Claude.md` v2 改写:加"权威源头地图"(指向 Obsidian vault 的 5 大舱室 / AI阅读课程等)+"文案风格公理 Brand Voice"(真实+真诚+修辞以立诚+弱传播,禁用震惊/必看/爆款等高姿态词)
- `wiki/content-slots.md` 首版:约 50 个文案槽位 ID,3 列表(槽位 | vault 源 | 状态)
- `wiki/content-drafts/` 投递箱创建(另一 session 产出落地点)
- 全局 memory 存 `feedback_brand_voice`(长期,不只针对网站)

### 视觉底层
- `src/styles/global.css`: 替换 `:root` 为 Apple token(`#fff` / `#0071e3` / `#f5f5f7` / `#000`),删方格纸背景,新 utility(section-full/tinted/darker、section-eyebrow/h2/lead、hero-h1、cta-primary/secondary、nav-frost、tile、reveal/reveal-stagger、hero-scroll-hint)
- `src/layouts/Layout.astro`: Google Fonts 换 `Inter + Noto Sans SC`(去 Noto Serif SC / Space Grotesk),嵌 Lucide UMD、IntersectionObserver reveal、不蒜子 busuanzi
- `astro.config.ts`: 删 `experimental.fonts` Google Sans Code(Day 3 残留导致 build 网络 timeout)
- `tsconfig.json`: exclude `preview-vue`, `previews`(stoneyang 自己的 Vue 实验目录不影响 astro check)

### 视觉组件
- `Header.astro`: frosted glass fixed nav(`backdrop-filter blur(20px)`,4 菜单 `我是谁 / 产品 / 项目 / 思考`,移动端 hamburger),砍 `/resources` 入口 + 删 `src/pages/resources.md`
- `index.astro`: Apple 5 section 叙事滚动(hero / evidence darker / chambers tinted / products / find-me tinted),所有文案标 `<!-- SLOT: xxx -->` 注释
- `products/index.astro`(原 .md)+ `products/agent-os.astro` + `products/ai-reading.astro`: hero Apple 化(中心大字 + 渐变 + CTA pill),section shell 换 Apple 交替节奏(tinted / white / darker),内部详细 Bauhaus 卡(chamber-detail / method-card / lineage-flow / course-list 等)保留
- `projects.astro`(原 .md): iOS tile 卡片墙,数据结构 `{icon, title, tagline, url, urlType: feishu|github|article|tbd}`,5 条项目占位(14 本书 / 阿德勒文章 / Claude Code / /exit workflow / 待补)
- `posts/[...page].astro`: 书架式 grid(3列/2列/1列),每本卡 = 渐变封面 + 书名 + 副标 + 发布日期 + 标签
- `layouts/PostDetails.astro`: Apple 沉浸式阅读改造 — hero meta + 大标题 + 三列布局(左 ToC sticky + 中 720px 正文 + 右留白)+ 顶部阅读进度条 + 底部 busuanzi PV 阅读量 + ShareLinks + 上/下一本 tile
- `about.astro`(原 .md): Apple 化 — 三顶帽子 tile + 做/不做两栏 + 3 条 beliefs(darker)+ 最大陷阱(tinted)+ CTA

### 内容清理
- 删 `src/data/blog/` 下 9 个 Sat Naing 英文示例 + `examples/` 目录
- 新建 `01-why-i-stopped-writing-tech-blog.md` 中文占位首发(正文带 SLOT 注释,等另一 session 替换)

**Build 状态**: `exit 0`,Pagefind 索引 5 页,多次 rebuild 验证通过。

**已知 trade-off**:
1. **SLOT 文案策略调整**:plan 里写 `[[待定:xxx]]` 醒目占位,实际发现会让上线视觉碎屏。调整为 HTML 注释 `<!-- SLOT: xxx -->` + preview 原文作为 v0 文案。页面可直接对外,另一 session 来了按 slot 精确替换。`content-slots.md` 状态字段对应 `v0-from-preview` / `draft@...` / `已填` / `锁定`
2. **详情页 Apple 化是"外壳 Apple + 内部 Bauhaus 卡"混合**:时间压力下没完全重做二级卡片样式(chamber-detail/method-card 等),视觉大部分是 Apple 但个别卡还是 Bauhaus 血统。v1 再深度整合
3. **不蒜子 busuanzi**:单篇页 PV 计数,列表页不显示(不蒜子不支持任意页的 PV 远程查询)。可接受。如果服务宕机数字显示为 `—`

**待 stoneyang 确认**:
- [ ] 视觉落地是否符合预期(去浏览器看 preview URL)
- [ ] 详情页混合视觉是否接受,还是要精简内容(plan 里允许 v0 只保留 hero + 1 核心 section + CTA)
- [ ] 文案槽位清单 `wiki/content-slots.md` 优先级排序 — 哪些 slot 先让另一 session 产出

**阻塞点**(从 Day 3 延续):
- `stoneyang.top` 域名 DNS 绑定(需要 DNS provider 加 CNAME)
- 另一 session 的文案产出(写到 `wiki/content-drafts/`,或直接粘给本 session)

---

## 2026-04-18 23:55 | Day 3 完结 | 方案 A Bauhaus Port 上线 ✅

**交付**:
1. **global.css 重做**:
   - 字体:Noto Serif SC(display)+ Noto Sans SC(body)+ Space Grotesk(en/num/mono)
   - 色板:米白 `#faf9f7` / 炭黑 `#1a1a1a` / 深靛 `#1d4ed8` / 灰 `#6b7280`
   - 方格纸背景:body 上 32px 细网格
   - `.nav-link` 加 hover/active scale 下划线(2px accent)
   - 新 @utility:`max-w-landing` / `landing-layout` / `font-display` / `font-mono-en`
2. **Layout.astro**:移除 Astro `<Font>`(Google Sans Code),改用 Google Fonts `<link>` 直连
3. **Header.astro**:logo 改"超级个体 OS"(OS 用 accent 色),nav 全部加 `nav-link text-base font-medium`
4. **index.astro 完全重写**:Hero(大字+放射图)+ Evidence(3 数字,14 教学论/40 课时/2.0)+ 5 大舱室(3+2 居中 grid)+ 产品矩阵(2 大卡)+ QR 三码
5. **产品详情页**(新建 .astro,删旧 .md):
   - `/products/agent-os` — Hero + Why 碎片精力诅咒 + 5 舱室详解(带 tag 云)+ BLM/IPD/IPMS 映射表 + 三条原则 + 现状(已落地/已产出/2.0 预判)+ 三档未来方向 + CTA
   - `/products/ai-reading` — Hero + 索道隐喻(可放 vs 留腿 2 列对比)+ 四代师承 flow 图(Adler→Foster→王荣生→stone杨)+ 三层 AI 介入 + 10 本课程序列 + 真实实践发现(外国人名) + 自指证据(蒹葭流程)+ CTA

**Build**:exit 0,46 页(4 页新内容:首页重写 + agent-os 详情 + ai-reading 详情 + 更新 products 索引)
**部署**:wrangler pages deploy 178 files,https://88e82e89.stoneyang-top.pages.dev

**技术决策**:
- 字体用 Google Fonts `<link>`(非 `experimental.fonts`):预览 HTML 已验证,部署零坑
- 首页和产品详情页都用 `landing-layout`(max-w 1180px),比 `app-layout`(max-w-3xl)宽,landing page 视觉冲击强
- 产品详情页 `<style>` 局部 scoped,5 大舱室 tag 风格、lineage flow、course list 各自小组件不污染 global

**已知待改**:
- `/posts` 还是 AstroPaper 英文示例博客(Day 5 内容任务)
- `/about` 还是旧版 AboutLayout(Day 5)
- `/projects` `/resources` 还是简单 md(Day 5)
- `/archives` 因 `showArchives: false` 正常 redirect 到 404(无 html 元素 Pagefind 警告,不阻塞)

---

## 2026-04-18 18:15 | Day 3 前半 | 改名 + 视觉重做 ✅

**品牌升级决定**:
- 主 logo: **超级个体 OS**(扣产品 + 目标人群)
- 副标: **stone杨 · 零到一验证手记**(人格 + 定位)
- Tagline: **一个人 × 一群 Agent,用 meta 思维重造一人公司**

**文案规则**:
- 网站 UI 里的"作者称谓"统一用 **stone杨**(中英混搭品牌)
- 保留原样:github URL(`stoneyang0213`)、邮箱(`yangstone33@gmail.com`)、平台账号(`stoneyang`)
- 8 个文件文案同步完成:config.ts / constants.ts / index.astro / about.md / projects.md / resources.md / products/{index,ai-reading,agent-os}.md

**首页视觉重做**(参考 zaoxiaban 节奏,5 大块):
1. **Hero** - 大字 "超级个体 <accent>OS</accent>" + 标签徽章 + 双 CTA(看产品 / 加微信)
2. **已交付的证据** - 3 个数字背书(14本/4课时/1.0)— 真实数字不夸张
3. **一人公司的四层系统** - 2x2 卡片矩阵(认知 / 方法 / 系统 / 精神)+ Layer 01-04 序号
4. **正在做** - 2 张大产品卡(Agent OS / AI 阅读),产品页链接
5. **找我** - 3 张二维码横排(微信 / 公众号 / 小红书)+ socials 底部

**二维码处理**:
- stoneyang 已在 `public/` 放了 3 张 jpg
- 重命名:`个人微信号.jpg` → `qr-wechat.jpg` / `公众号二维码.jpg` → `qr-gongzhonghao.jpg` / `小红书二维码 (2).jpg` → `qr-xiaohongshu.jpg`
- 首页 `/#find-me` 三栏嵌入,各 48x48 w-48

**部署**:
- build exit 0,46 HTML
- wrangler pages deploy 173 files
- https://4fca48c3.stoneyang-top.pages.dev / https://stoneyang-top.pages.dev

**Day 3 剩余**:
- [ ] stoneyang 回报视觉反馈,如需调整字体 / 间距 / 颜色就改
- [ ] 阿里云 DNS 绑定(stoneyang 在 Cloudflare Pages 后台加 Custom domains 拿到 CNAME 值,阿里云侧加记录)

---

## 2026-04-18 17:00 | Day 2 **超额完成** ✅

**交付**:
- `src/config.ts`: SITE 换 stoneyang 定位,lang=zh-CN,timezone=Asia/Shanghai,showArchives=false,title=stoneyang,desc 定位句
- `src/constants.ts`: SOCIALS 简化为 GitHub(stoneyang0213) + Mail(yangstone33@gmail.com)
- `src/components/Header.astro`: nav 换 5 个中文菜单(我是谁/产品/项目/思考/资源)
- **新建 5 个路由**(都用 AboutLayout markdown 占位模式):
  - `src/pages/projects.md` - 项目索引(14 本书 wiki / Claude Code playbook 外链 + 更多待填)
  - `src/pages/resources.md` - 资源(教案样本 / Agent OS 模板占位)
  - `src/pages/products/index.md` - 产品矩阵(Agent OS + AI 阅读)
  - `src/pages/products/ai-reading.md` - 近成品(三代师承 + 方法论 + 4 课时 + 实践发现)
  - `src/pages/products/agent-os.md` - 近成品(5 舱室 + 方法论 + 现状 + 未来方向)
- `src/pages/about.md`: stoneyang 身份叙事(三顶帽子 / 我相信 / 最大陷阱)
- `src/pages/index.astro`: 去掉 AstroPaper blog 依赖,新写 Hero + 3 卡片 + 我相信 + 找我

**验证**:
- 本地 build exit 0, 46 HTML 页 (新增 /products/index, /products/ai-reading, /products/agent-os, /projects, /resources)
- 部署成功 170 files, https://602b491d.stoneyang-top.pages.dev
- Pagefind 提示 zh-cn 不支持 stemming, 但搜索能用

**比 plan 超额**: Day 2 原计划只做"骨架 + 占位",实际 about / ai-reading / agent-os 三页已接近成品。

**Day 3-5 剩余轻量任务**:
- Day 3: 首页视觉精修(如需要),加个人微信 + 公众号二维码到 /products 页(待 stoneyang 提供 QR 图)
- Day 4: AI 阅读 / Agent OS 页面可能升级为 .astro 加卡片视觉(非必须)
- Day 5: `/posts` 里的 AstroPaper 英文示例博客替换为 stoneyang 公众号文章镜像

**新已知坑**(Pagefind):
- zh-cn 的搜索索引不支持词根 stemming,能用但不会匹配近似词
- `/archives/` redirect 到 /404 时生成空 HTML 无 <html> 元素,Pagefind 警告,不阻塞

---

## 2026-04-18 16:05 | Day 1 **交付目标达成** ✅

- `npx wrangler pages project create stoneyang-top --production-branch=main` 创建 Pages 项目
- `npx wrangler pages deploy dist --project-name=stoneyang-top --branch=main --commit-dirty=true` 推送 dist
- 157 个文件上传,4.09 秒,部署成功
- **主域名**: https://stoneyang-top.pages.dev/
- **首次部署预览**: https://9ded4d2a.stoneyang-top.pages.dev

**wrangler.jsonc 改成 Pages 专用格式**(只保留 `name` / `compatibility_date` / `pages_build_output_dir`),以后 `wrangler pages deploy` 不用额外参数。

**Day 1 盘点**:
- [x] AstroPaper starter + npm install + build(43 页)
- [x] github public repo
- [x] Cloudflare Pages 部署,stoneyang-top.pages.dev 可访问

**Day 2 要做**:
- [ ] 绑定 stoneyang.top 自定义域名(等 stoneyang 告知域名 provider)
- [ ] 替换首页内容(Hero + 3 张正在做卡片 + 双 CTA)
- [ ] 建 8 个路由骨架

**历史遗留(低优先级,不急)**:
- CF Workers 里失败的 `stoneyang-top` 服务仍连着 github repo,每次 push 会触发失败 build(不影响 Pages)。未来空时:去 CF Workers 后台 Settings → Delete 清理掉。

---

## 2026-04-18 15:50 | Day 1 追加 | Workers 路径放弃,切 Pages CLI 部署

**第三次失败的根因**:
```
at async Object.afterBuildCompleted
  (@astrojs/cloudflare/dist/utils/cloudflare-module-loader.js:128:26)
  at async open (node:internal/fs/promises:633:25)
```

Cloudflare Workers Builds **自动识别 Astro 项目,注入 `@astrojs/cloudflare` adapter**(想做 SSR Worker)。但 AstroPaper 是纯静态 SSG 站,没有 SSR entry,adapter 的 `afterBuildCompleted` 调 `fs.open()` 找 SSR 产物找不到,爆。

**这是路径选择问题,不是配置问题**。加再多 `wrangler.jsonc` 字段也绕不开 CF 自动注入 adapter 这个行为。

**触发 CLAUDE.md "连续 2 次报错就停"**(实际已 3 次:resvg → wrangler.jsonc → adapter)。

**决策**: 切 **wrangler CLI → Pages** 部署,绕开 Workers Builds。
- Pages 明确当静态站部署,不注入 adapter
- CLI 本地 build 本地 push 到 Pages,CF 侧完全不参与 build
- 之前的 Workers 服务暂不删,占用的 `stoneyang-top.stoneyang0213.workers.dev` 子域名也无所谓(我们要的是 `*.pages.dev` 然后 `stoneyang.top`)

**stoneyang 待做(必须用他的终端,Claude bash 不能触发浏览器授权)**:
```bash
cd D:/projects/stoneyang-top
npx wrangler login
# 浏览器弹出 → 点 Allow → 终端显示 "Successfully logged in"
```
完成后告知 Claude,Claude 跑 `npx wrangler pages deploy dist --project-name=stoneyang-top`

---

## 2026-04-18 15:40 | Day 1 追加 | 修 CF Workers Static Assets 部署

**问题**: build ✓ 过了,但 "Deploying to Cloudflare's global network" 阶段失败

**根因**: stoneyang 在 Cloudflare UI 操作时走的是 **Workers Compute 入口**,不是 Pages(URL 是 `workers/services/view/...`)。Workers + Static Assets 需要 `wrangler.jsonc` 配置文件指明静态资源目录,项目没有,所以部署死。

**修复**: 加 `wrangler.jsonc`:
- `assets.directory = ./dist` (Astro 输出)
- `not_found_handling = 404-page`
- `compatibility_date = 2026-04-01`

commit `d8ebea5`,已 push,等 CF 重新 build + deploy。

---

## 2026-04-18 15:30 | Day 1 (Claude 端追加) | 修 CF Pages 构建报错

**问题**: CF Pages Linux 环境 build 失败
```
[commonjs--resolver] @resvg/resvg-js-linux-x64-musl/resvgjs.linux-x64-musl.node
Unexpected character
```

**根因**: `@resvg/resvg-js`(AstroPaper OG 图生成依赖)的 Linux native `.node` 二进制被 Rollup SSR build 当成 JS 文件解析,爆炸。Windows 本地 build 没事是因为 win32 binding 路径 + vite 默认不做 SSR bundle 的事。

**修复**: `astro.config.ts` 的 `vite` 配置下加 `ssr.external: ["@resvg/resvg-js"]`,让 rollup 运行时 require 这个包不打包。

**验证**: 本地 `npm run build` exit 0,未破坏。push 触发 CF 重 build,待 stoneyang 回报结果。

---

## 2026-04-18 15:00 | Day 1 (Claude 端) | Astro 工程就绪 + 推 github

**Claude 自动完成部分**:
- AstroPaper starter clone(satnaing/astro-paper,--depth 1)
- 合并到项目根目录(保留 Claude.md / wiki/ / _next_session_bootstrap.md)
- `npm install`:566 packages,2 min
- `npm run build`:43 页构建通过,Pagefind 索引完成,exit 0
- `git init` + 初次 commit(中文 commit msg)
- `gh repo create stoneyang-top --public --source=. --push` 成功
- github repo: **https://github.com/stoneyang0213/stoneyang-top**

**技术小选择**:
- 用 npm 而非 pnpm(避免"装新工具"陷阱,删除 pnpm-lock.yaml 让 npm 生成 package-lock.json)
- 项目根用 `D:\projects\stoneyang-top\`(非中文路径,避免 bash/npm 编码坑)

**Day 1 剩余部分(stoneyang 亲自操作)**:
1. 登录 https://dash.cloudflare.com → Workers & Pages → Create application → Pages → Connect to Git
2. 选 `stoneyang0213/stoneyang-top` 仓库
3. 框架预设选 **Astro**,构建命令 `npm run build`,输出目录 `dist`,Node 版本 20+
4. Deploy,得到 `*.pages.dev` 默认域名
5. 自定义域名 → 加 `stoneyang.top`(如果域名已在 Cloudflare 则自动,否则需手动加 CNAME)

**阻塞点**:stoneyang.top 域名 DNS provider 是?(决定自定义域名配置流程)

---

## 2026-04-18 14:08 | Day 0 | 项目启动

**产出**:
- 项目目录: `D:\projects\stoneyang-top\`(改自 plan 原路径 `D:\3.产品\`,中文路径 bash/npm 有编码坑,改为纯英文)
- `Claude.md` v0:定义硬截止 / 反陷阱纪律 / 技术栈硬约束 / 7 天日程
- `wiki/log.md`:本文件
- `_next_session_bootstrap.md`:下次开工指针

**决策记录**:
- 路径改为英文 `D:\projects\stoneyang-top\`(plan 里写的 `D:\3.产品\`,因中文路径对 bash/npm/git 有坑,改为英文)
- 技术栈硬定:Astro + AstroPaper starter + Cloudflare Pages
- Products vs Projects 分离:Products 是变现产品,Projects 是 demo/开源作品

**Day 1 待做(即将启动)**:
- 初始化 Astro 工程(AstroPaper starter)
- 本地能 `npm run dev` 起来
- 决策:github 仓库(建议 `stoneyang0213/stoneyang-top` 公开)
- 决策:托管平台最终确认(Cloudflare Pages 推荐)
- DNS 指向 stoneyang.top

**阻塞点**:需要 stoneyang 确认托管平台账号状态 + DNS provider
