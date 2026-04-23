# stoneyang.top 下次开工一键启动

> 每次新 Claude 会话开工**第一件事**: 读这个文件,再读 `Claude.md` 的"权威源头地图"+"文案风格公理"两段,再读 `wiki/log.md` 顶部第一条,再动手。

## 当前状态快照(2026-04-22 晚 更新)

**项目阶段**: Day 5 完成 · Apple 视觉 + IA 重构 + 两 session 对齐机制全部就绪,上线在即
**硬截止**: 2026-04-25(还剩 3 天)
**所在目录**: `D:\projects\stoneyang-top\`
**github repo**: https://github.com/stoneyang0213/stoneyang-top (public)
**线上站点**: https://stoneyang-top.pages.dev/ (Day 5 apple 版已部署 / 待绑 stoneyang.top)

## 最重要的 3 个文件(每个新会话都要读)

1. **`Claude.md`** — 项目本质 + 技术栈 + **权威源头地图**(指向 Obsidian vault)+ **文案风格公理 Brand Voice**(真实/真诚/修辞以立诚/弱传播,禁用震惊等词)
2. **`wiki/log.md`** — 顶部第一条(最近一次开工收工记录)
3. **`wiki/content-slots.md`** — 两 session 文案对齐清单,约 50 个槽位 ID。本 session 看哪些 SLOT 被填;另一 session 看哪些还缺

## 两 session 协作协议

- **本 session(代码 / 视觉 / 部署)**: `D:\projects\stoneyang-top\` 是工作目录
- **另一 session(文案 / 定位 / 产品宣传稿)**: 产出写到 `D:/projects/stoneyang-top/wiki/content-drafts/*.md` 或直接粘到本 session
- **文案槽位 ID**: 页面里用 `<!-- SLOT: <id> -->` 注释标记,和 `content-slots.md` 一一对应
- **v0 临时文案**:已用 preview 原文顶上,可上线;另一 session 精炼版替换后状态改 `draft@...` → `已填`

## Day 5 交付(2026-04-22)

- [x] 基础设施: `Claude.md` 加两段 ground truth + `wiki/content-drafts/` + `wiki/content-slots.md`
- [x] `global.css` Apple token 完整替换 + Layout Lucide/IntersectionObserver/不蒜子接入
- [x] Header frosted glass + 4 菜单 + 砍 /resources
- [x] 首页 5 section 叙事滚动
- [x] 产品详情 agent-os + ai-reading Apple 化(外壳 + hero)
- [x] /products/index + /projects 飞书外链卡片墙
- [x] /posts 书架 grid + 首篇中文占位 + 清英文示例
- [x] PostDetails 沉浸式 + 进度条 + 侧栏 ToC + 不蒜子 PV
- [x] /about Apple 化
- [x] build 通过 + wrangler 部署(具体 URL 见 log.md 最后一条)

## Day 6-7 剩余任务

**必做**:
- [ ] 移动端 DevTools 过一遍(首页 5 section、详情页、书架、PostDetails)
- [ ] Lucide icon SSG 首屏闪烁验证(可接受就放过)
- [ ] favicon 换 Apple 圆角方 SVG(当前是 AstroPaper 默认)
- [ ] 自定义 OG 分享图(当前 `public/astropaper-og.jpg` 是 Bauhaus)
- [ ] 绑定 `stoneyang.top` 自定义域名(需告知 DNS provider)

**可选(取决于另一 session 文案产出节奏)**:
- [ ] 替换首页 `<!-- SLOT: xxx -->` 槽位内容(另一 session 产出后)
- [ ] 替换 /products/agent-os 和 /products/ai-reading 槽位
- [ ] 替换 /about 槽位
- [ ] `posts/` 首篇真实长文(stoneyang 选主题)

**低优先级**:
- [ ] 详情页内层卡片从 Bauhaus 深度 Apple 化(目前是"壳 Apple + 内 Bauhaus"混合)
- [ ] dark mode 精修(当前是简单反色,不精美)

## 纪律提醒(每次会话开场必须遵守)

1. **禁止反复换视觉**:Apple 风已定,`previews/style-d-apple.html` 为 ground truth,不要再动风格选型
2. **禁止拖延陷阱**:"我想研究一下..."的念头 = `feedback_tool_procrastination` 陷阱信号,默认拦截
3. **文案合规**:任何对外页面的文字必须过 `Claude.md` 的"文案风格公理" — 禁用震惊/必看/爆款/10x 提升等高姿态词
4. **60 分就发**:先跑通再优化,每天留一条 log 并可部署

## 部署命令

```bash
cd D:/projects/stoneyang-top
npm run build
npx wrangler pages deploy dist
```

## 关键路径

- 项目根: `D:\projects\stoneyang-top\`
- 项目 Claude.md: `D:\projects\stoneyang-top\Claude.md` ← **必读**
- 权威源头地图 (Obsidian vault): `D:\2.知识体系\Obsidian\笔记库_V1.0\000-AgentOS\`
- 操作日志: `D:\projects\stoneyang-top\wiki\log.md`(倒序)
- 文案槽位清单: `D:\projects\stoneyang-top\wiki\content-slots.md`
- 文案投递箱: `D:\projects\stoneyang-top\wiki\content-drafts\`(空,等另一 session)
- 全局 plan(Day 5): `C:\Users\33625\.claude\plans\keen-wiggling-aho.md`
