# 中熙能源移动端官网 - 项目约定

- 技术栈：Vite + React 18 + Tailwind CSS 3 + react-router-dom(v6 HashRouter)。动画用纯 CSS keyframes + IntersectionObserver(Reveal 组件)，未引 framer-motion / MUI。
- 内容单一来源：所有业务文案/联系方式改 `src/data/content.js`（ESM 默认导出）；页面只读、不硬编码（QA 已用测试守护此铁律）。
- 占位图：`public/assets/placeholder.svg`（以 `/assets/placeholder.svg` 引用），同步 `src/assets/placeholder.svg`；替换真实素材后改 content.js 路径即可。
- 路由：`#/`、`#/about`、`#/business`、`#/business/:id`、`#/cases`、`#/cases/:id`、`#/honors`、`#/honors/:id`、`#/contact`。业务 id 固定 `photovoltaic` / `storage` / `source-grid-load-storage` / `vpp`；案例 `c1`–`c11`（当前11个）；资质荣誉 `h1`–`h8`（8个）。
- 构建：`npm run build` → `dist/`（vite `base:'./'` 相对路径，任意静态托管深链不 404）。预览 `npm run dev` / `npm run preview`。测试 `npm test`（vitest，64 用例）。
- 真实素材（已落地 `public/assets/`）：`logo.png`(品牌LOGO)、`wechat-qr.jpg`(公众号二维码)、`og-cover.jpg`(微信分享品牌封面)、案例图 `case-gov-469kw.jpg`(c1郑州市政府) / `case-hongsheng-15mw.jpg`(c2鸿晟15MW) / `case-mingsheng-11.62mw.jpg`(c3明晟11.62MW) / `case-zhongzhi-619kw.jpg`(c4众智619KW) / `case-xinkaipu-1mw.jpg`(c5新开普1MW) / `case-delong-3mw.jpg`(c6德隆3MW) / `case-huaxian-daokou-2mw.jpg`(c7滑县道口2MW) / `case-xintai-bipv-1mw.jpg`(c8鑫泰BIPV) / `case-guangchuchong-2.62mw.jpg`(c9光储充2.62MW) / `case-kongtian-2.2mw.jpg`(c10空天源网荷储) / `case-yirui-4.7mw.jpg`(c11义瑞清扫机器人)；业务图 `biz-photovoltaic.jpg`(工商业光伏) / `biz-storage.jpg`(储能) / `biz-source-grid.jpg`(虚拟电厂配图) / `biz-vpp.jpg`(源网荷储配图，edit6已互换)；资质荣誉图 honor-* 共8张。
- 地图：Contact 页用高德地图 iframe 嵌入（零 Key，`uri.amap.com/embed`，center 113.574847,34.762626），name 动态取 company.name。
- 部署：把 `dist/` 上传任意静态托管即可；HashRouter 深链稳定、可转发、链接不变。云端预览用 workbuddy_cloudstudio_deploy，多次部署沿用同一 sandbox（链接不变）。
- 注意：Header 已去掉可见的「中熙能源」文字，仅 Logo img 的 alt 保留该短名；公司全称在 content.js 改名时 Logo alt 需同步。
- 移动端菜单：MobileMenu 为 Header 正下方下拉（`absolute top-full`，非左滑抽屉）；`<header>` 带 `relative` 定位。
- 首页案例固定取前 3（`Home.jsx` 用 `cases.slice(0, 3)`）；首页资质荣誉预览固定取前 4（`honors.slice(0, 4)`）；「关于我们」首页版块仅 intro + 联系 CTA（无数字卡片）；#/about 页展示「荣誉资质」(company.honors 圆点列表) + 「发展历程」时间线(company.history 数组 2007-2026)，**无核心数据数字卡片**（已据用户要求删除 qualifications 字段）。
- 后期加内容：① 加案例 → 在 `content.js` 的 `cases` 数组追加新对象（c4/c5…），首页不变（仅前3）、#/cases 列表页自动显示全部；② 加资质荣誉 → 在 `honors` 数组追加新对象（h9/h10…），首页不变（仅前4）、#/honors 列表页自动显示全部。两者均无需改其他代码。
- 微信分享图文卡片：微信只抓 `index.html` 静态 OG（不执行 JS）。**当前 index.html 静态 OG 指向当前沙箱实际域名**：og:image=`https://3000-c31e55c645bb49179b8cba2bb744ca92.e2b.ap-beijing.sandbox.cloudstudio.club/assets/og-cover.jpg`、og:url=同域（og:title=公司名、og:description=标语"光储电站一站式解决方案"）。`Seo.jsx` 运行时 og:image=`${location.origin}/assets/og-cover.jpg`、og:url=`${location.origin}${pathname}` 自适应任意域名。**待 www.tengipower.com 真正解析部署后，需把 index.html 静态 og:image/og:url 切回正式域名**（届时微信分享即发即显、长期稳定带备案）；临时沙箱域名下微信有服务端缓存，转发破缓存用 `?v=N` 参数。
