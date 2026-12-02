# 下次开工指针（2026-12-01 收工更新，以本节为准；下方 10-21 及 09-06 为历史存档）

## 一句话状态
`feat/works-site` 分支已完成「创新教育」栏目版式定型、4 套内容/配图 Skills 沉淀与全部 13 篇深度图文升级（通过 `astro check` 0 错误与 `astro build` 32 页静态构建），**未 push、未部署**。

## 当前已完成资产
- **内容目录**：从扁平结构升级为 `src/content/education/{ideas,methods,tools,tutorials}/*.md`（`ideas` 5 篇、`methods` 2 篇、`tools` 4 篇、`tutorials` 2 篇，共 13 篇全部 `published`）；14 张高清杂志社论风配图存于 `public/uploads/education/<slug>/*.jpg`，Prompt 留存于 `docs/visual-prompts/<slug>/*.md`。
- **前端定型**：`src/utils/education.ts`（`PROD` 自动过滤 `draft`）、`src/pages/education.astro`（四类目卡片 + 前端搜索）、`src/pages/education/[slug].astro` + 独立样式 `src/styles/education-detail.css`（置顶无框 `stoneyang 先说几句` + 唯一淡米纸速览卡 + `640px` 阅读尺 + `740px` 对称破格图/双栏对比卡 + 右侧悬浮目录 + 文末独立白卡式「关联阅读」）。
- **项目级 Skills（`.agents/skills/`）**：`opinion-lead`、`education-rewrite`（含四类模板）、`article-visuals`，及配图工具 `baoyu-article-illustrator`、`baoyu-infographic`。
- **纪律与特批**：`docs/adr/0001-my-note-must-come-from-stoneyang.md` 已记录首轮 8 篇冷启动特批清单，后续新条目恢复“无 stoneyang 原话不发布”。
- **待定小杂项**：`src/pages/education/prototype.astro` 与 `standards.astro` 尚在工作区，后续决定留存或清理。

## 下次开工第一件事（飞书多维表格 → Hermes → 官网发布流水线）
- **开工先拍板 4 个边界再写规格与代码**：
  1. 新建独立飞书「创新教育内容库」多维表格，还是复用现有收藏/二脑表？
  2. 本地旧 `admin/` 里的老扁平教育接口（`src/content/education/*.md`）是否直接退役，避免双 SSOT 打架？
  3. 自动生图/出文后是全自动发线上，还是留一道“人眼看图无错字再放行”的闸口？
  4. VPS 上 `lark-cli` 走用户态授权（`--as user`），还是单配独立飞书机器人应用？
- **VPS 现状基线**：腾讯云 `ubuntu@124.220.226.22` 已有 `/root/src/edu-news-radar/`（M0 骨架，`sources.yaml` 为空）；Hermes 运行在 `root` 下，非交互调用须用 `sudo hermes chat --oneshot --yolo`；`sudo lark-cli base` 默认 bot 身份报 `not_configured`。

## 别踩的坑（2026-12-01 沉淀）
- Astro 动态路由 `[slug].astro` 内联 `<style is:global>` 易被 Vite HMR 缓存旧样式，样式必须独立文件 `import`（见 `src/styles/education-detail.css`）。
- Windows 沙箱执行 `astro check` / `astro build` 需设置 `$env:ASTRO_TELEMETRY_DISABLED='1'`。
- 不要替 stoneyang 自动 `git commit`；对外部署、VPS 切流和写入飞书正式表前必须先获确认。

---

# 下次开工指针（2026-10-21 收工更新，以本节为准；下方旧内容是 09-06 公司官网版，已被取代）

## 一句话：站点已改成个人站 stoneyang@opc（照抄 tw93 结构）+ 自带后台，全在分支 feat/works-site，**未部署、未 push**

- 栏目：文章 · 周刊 · 产品 · 创新教育 · 关于我。文章/周刊都两层（列表 → 站内详情），详情底部 Read More 接下一篇，不外链公众号。
- 内容 SSOT：`src/content/posts/*.md`、`src/content/weekly/<期号>.md`、`src/data/site.json`、`public/uploads/`。
- 后台：`admin/`（零依赖 Node），`npm run admin:password` 设密码 → `npm run admin` → http://127.0.0.1:4400/admin。说明见 `admin/README.md`。测试脚本思路：28 项接口测试全过。
- 离线看样：`previews/网站样板/index.html`（多文件、相对路径、不靠脚本；`node scripts/build-preview.mjs`）+ `previews/后台样板.html`（后台界面+页面内模拟数据；`node scripts/build-admin-demo.mjs`）+ `previews/样板截图/`。示例内容只在 `src/content-mock/` 和 `mock-assets/`，正式构建不带。
- 横幅：文章页「不诱于誉，不恐于诽，率道而行，端然正己。」，周刊列表页「谨守己心，安静得力；打好那美好的仗。」（site.json 的 tagline / weeklyTagline，后台可改）。
- 创新教育已改为内容集合 `src/content/education/*.md`（列表→详情），后台有对应栏目；四栏目正式内容目前只有「在挖」一句。
- 旧公司版页面加了 `_` 前缀留存（`_index-company.astro`、`products/_index.astro`）。

## 下次开工：先问他看完样板要改什么（他说下次继续开发）；部署仍等他点头

## 部署计划（等 stoneyang 点头再做，属对外操作）
1. 部署到 VPS：源码放 /srv/stoneyang-top，后台做 systemd 服务（只监听 127.0.0.1:4400），nginx 在 stoneyang.top 里加 `location /admin` 反代（client_max_body_size 20m），`.env` 设 PUBLISH_DIR=/var/www/stoneyang-top、COOKIE_SECURE=1。
2. 上线后**服务器上的内容才是 SSOT**；本地改代码只同步代码文件，别覆盖 src/content、site.json、public/uploads。
3. 密码由 stoneyang 自己在服务器终端跑 `npm run admin:password`，不经过对话。

---

# 下次开工指针(2026-09-06 三次收工写)

## 一句话:站点已从个人 IP 站 PIVOT 成公司官网;备案整改技术活全干完,只差 stoneyang 去管局发整改回复

## 站点定位(2026-09-06 拍板,最新)

**对外身份 = 东莞派加科技有限公司,不是个人 IP。** 个人简历、"我亲手造的东西"、
个人 GitHub 全部已下架。写任何新文案都用公司口吻("我们"),别写回"我"。

IA(简洁 + 少跳转,他明确要求):
```
/            首页 6 段:HERO / 痛点 / 方法三步 / 业务方向 / 关于我们 / 联系
/products    三个方向详细说明(全站唯一一次跳转)
✗ /about /projects  已停用(_about.astro / _projects.astro,加 _ 前缀故意的)
```
导航全锚点:方法 · 业务 · 关于 · 联系

三个业务方向及其真实成熟度(**别拔高**):
- **GEO** — 已有客户项目(geo-research 有方法论+行业报告+4 个 case)
- **IP 自媒体产品** — 打磨中(PoC 跑通,未成品)
- **FDE 交付工程** — **没有已交付案例**(KODEC 没成交 / 观猹是共学营作业 / 数字员工是备课库)。
  只讲做法不讲案例,别编。


## 先读这三个

1. 本文件
2. `wiki/log.md` 最顶三条(2026-09-06 上半场 / 下半场 / 第三场 PIVOT)
3. `Claude.md`(文案风格公理在末尾)

## 现在是什么状态

**网站跑在腾讯云 VPS,HTTPS 已上,DNS 全归阿里云,Cloudflare 已彻底出局。**
(旧的"技术栈硬定 = Cloudflare Pages"作废,别照那个来)

| 角色 | 是谁 |
|---|---|
| 域名注册商 + 解析商 | 阿里云(NS = `dns23/dns24.hichina.com`) |
| 服务器 + 备案接入商 | 腾讯云 VPS `124.220.226.22`(ubuntu 用户,走 `tencent-vps-login` skill) |
| 备案主体 | 东莞派加科技有限公司 · 粤ICP备2026059126号 |

VPS 上的落点:

- 站点文件 `/var/www/stoneyang-top`(www-data)
- nginx `/etc/nginx/sites-available/stoneyang.top`(80 + 443,certbot 已加 http→https 跳转)
- 证书 `/etc/letsencrypt/live/stoneyang.top/`,有效期至 **2026-12-07**,certbot 自动续期已配
- 同机还有 `api.stoneyang.top`(启用中)和 `zhong.stoneyang.top`(**已禁用**,见下)

## 唯一未完成的事:等备案审核结果

**2026-09-06 已提交。** 注意那不是"整改回复"——真相是:stoneyang 提交 `lawyerzhong.cn`
新增网站备案被驳回,驳回原因是"你单位已备案的 www.stoneyang.top 打不开"。
整改做完后在驳回页面点「提交审核」重新提交即可,**没有单独的回复入口**。

时间线:腾讯云初审 1~2 工作日 → 管局审核最长 20 工作日(广东实操常见 1~2 周)。

**开工先问:备案下来没?管局有没有打过电话?**

### 审核期纪律(别手贱)
- **stoneyang.top 必须全程可访问** —— 别动服务器 / 别改 DNS / 别停 nginx
- 管局会打网站负责人手机核实用途,陌生号码必接
- `zhong.stoneyang.top` 保持下线到备案通过(钟律师看不了稿,确认 stoneyang 打过招呼没)
- 通过后三件事见 `D:\projects\geo-research\case-zhong\备案执行步骤_东莞派加_20260826.md` §8:
  页脚填 lawyerzhong.cn 备案号 / 公安联网备案(30 日内)/ 提醒钟律师向律所报备(5 工作日内)

## 部署方式(照这个来,不要用 wrangler)

```bash
cd /d/projects/stoneyang-top && npm run build
tar -czf - -C dist . | ssh -i ~/.ssh/id_ed25519 ubuntu@124.220.226.22 \
  "sudo rm -rf /var/www/stoneyang-top/* && sudo tar -xzf - -C /var/www/stoneyang-top && sudo chown -R www-data:www-data /var/www/stoneyang-top"
```

先清空再解压,否则删掉的页面会在服务器上留残骸(这次下线旧产品页就靠这个)。

## 两个被暂时关掉的东西(别忘了)

### 1. 律师预览站 zhong.stoneyang.top —— 核查期下线

stoneyang 2026-09-06 拍板。**配置本体和 `/var/www/lawyerzhong` 都没删**,只摘了软链。

恢复:
```bash
sudo ln -s /etc/nginx/sites-available/zhong.stoneyang.top /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
```

背景冲突要知道:`D:\projects\geo-research\case-zhong\备案执行步骤_东莞派加_20260826.md` §4
早就预判了"信息科技公司主体 + 律师执业内容"有被管局驳回的风险,但那份文档假设 stoneyang.top
平静无事。现在它正被核查,所以先关。**lawyerzhong.cn 自己的备案是另一条线,按那份文档走。**

⚠️ 钟律师这段时间看不了预览稿 —— 确认 stoneyang 通知到了没。

### 2. 三个 Vercel 子域(show / truelove / lianai)

在阿里云云解析里被 stoneyang 手动"暂停"了(记录还在,开关关着)。原因:CNAME 指向 Vercel(境外),
核查期不宜点亮。核查过了再决定开不开。

## /products 已是详细版(2026-09-06 第三场写的)

每个方向 = 一段说明 + 3 条做法要点 + 一行真实状态。经营范围对应关系:

- GEO(网络技术服务 / 数字技术服务 / 技术推广)
- IP 自媒体产品(软件开发 / 人工智能应用软件开发)
- FDE 交付工程(信息系统集成服务 / 信息技术咨询服务)

stoneyang 补了更细的素材可以继续迭代,但守住下面两条红线:**成熟度不许拔高**(见文件开头)、
**教育培训措辞**(见下)。

## 内容红线:教育培训类措辞

营业执照里培训是**带条件**的:「业务培训(不含教育培训、职业技能培训等需取得许可的培训)」
「教育咨询服务(不含涉许可审批的教育培训活动)」,而**教育在工信部前置审批目录内**。

所以:

- `products/_ai-reading.astro` 和 `_agent-os.astro` 前缀 `_` 是**故意的**(Astro 忽略 `_` 开头文件),
  别手贱改回去。文件没删,要恢复得先想清楚合规
- 加任何新文案后跑一遍风险词扫描:
  ```bash
  for w in 课程 培训 招生 学员 试听 教育; do grep -l "$w" dist/*.html dist/*/*.html; done
  ```
- 命中了先看语境:**否定语境可以留**(如首页"买了一圈 AI 工具和课程,团队该怎么干还是怎么干"),
  **主动声称要改**

## 别踩的坑

- **不要替他 commit**:工作区混着 2026-06-26 B2B 改版的未提交改动,那是他的活
- **不要建议走 Cloudflare**,他 2026-09-06 明确拍板出局
- 解释 DNS 先分清"注册商 / 解析商 / 服务器"三个角色
- 改 nginx 前先确认没误伤 `api.stoneyang.top` 和 `hermes-gateway`
- 切 NS 类操作前,用 `dig +short @<目标NS> <域名> A` 预检,别切完才发现漏配记录
