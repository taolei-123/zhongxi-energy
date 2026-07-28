# 系统架构设计 + 任务分解 — 中熙能源移动端企业官网

> 文档版本：v1.0 ｜ 角色：架构师（高见远）｜ 阶段：架构设计（标准 SOP）
> 技术基线：Vite + React 18 + Tailwind CSS + react-router-dom **HashRouter** + `src/data/content.js` 单内容源
> 配套图：`docs/class-diagram.mermaid`（数据结构）、`docs/sequence-diagram.mermaid`（调用时序）

---

## 1. 实现方案 + 框架选型说明

### 1.1 核心技术难点
1. **深链接稳定可转发、任意静态托管不 404（G1）**：传统 `BrowserRouter` 在静态托管（对象存储 / GitHub Pages / Nginx 静态目录 / 直接 `file://`）下刷新内页会 404，因为服务器没有对应路径。必须用 **HashRouter**，`#` 之后的路径不会发送到服务器，天然支持深链直达。
2. **低维护、非技术人员改内容零门槛（G2）**：所有可变文案、图片路径收口到单一 ES Module `src/data/content.js`，页面只做"读取 + 渲染"，不硬编码业务文案。
3. **移动端优先 + 桌面优雅降级不崩（G3）**：用 Tailwind 移动优先断点；容器统一 `max-w-3xl mx-auto` 居中定宽。
4. **科技感视觉、轻量（P1）**：不引入重型 UI 库（如 MUI），用 Tailwind 工具类 + 少量自定义 CSS 变量/keyframes 实现深色背景、渐变、卡片、微动效。

### 1.2 框架与库选型（含理由）
| 选择 | 用途 | 为什么 |
| --- | --- | --- |
| **Vite** | 构建/开发服务器 | 极快冷启动、零配置 SPA 产物、静态托管友好；`base: './'` 让资源相对路径，深链/子目录都稳。 |
| **React 18** | UI 框架 | 组件化、生态成熟；配合 hooks 实现内容读取与动画。 |
| **react-router-dom v6（HashRouter）** | 路由 | `HashRouter` 满足 R1（深链稳定/可转发/不 404）；`useParams` 取 `:id`；`<Outlet/>` 组合 Layout。 |
| **Tailwind CSS 3 + PostCSS + autoprefixer** | 样式 | 移动优先工具类、设计 token 可扩展（`theme.extend`）、产物小；满足 R6、R8。 |
| **framer-motion（可选 P2）** | 进场动画 | 满足 R13；若不用则退化为 CSS keyframes + IntersectionObserver（`Reveal` 组件已抽象，二者可互换）。 |
| 无额外 SEO 库 | SEO（R14） | 用轻量 `Seo` 组件直接写 `document.title` / `<meta>`，避免 SSR 依赖。 |

### 1.3 架构模式
- **组件化 + 布局外壳（Layout）模式**：`Layout`（Header + `<Outlet/>` + Footer）包裹所有页面；页面是无状态"读取型"视图。
- **单内容源 + 读取 Hook**：`content.js` 为唯一数据源；`useContent` 提供 `getBusinessById` / `getCaseById` 等选择器。
- **约定优于配置**：路由元信息（title/meta）集中在 `router/routes.js`，与页面解耦。

---

## 2. 文件列表（完整项目树 + 职责）

```
中熙能源移动端网站/
├── docs/
│   ├── PRD.md                    # 产品需求（已有）
│   ├── ARCHITECTURE.md           # 本文件（架构 + 任务分解）
│   ├── class-diagram.mermaid     # content.js 数据结构类图
│   └── sequence-diagram.mermaid  # 路由→渲染 调用时序图
├── index.html                    # SPA 入口 HTML（含 root div、base 相对路径）
├── package.json                  # 依赖与脚本（dev/build/preview）
├── vite.config.js                # Vite + React 插件 + base:'./'
├── tailwind.config.js            # 设计 token（品牌色/渐变/容器宽度）
├── postcss.config.js             # tailwind + autoprefixer
├── .gitignore                    # node_modules/dist 等
└── src/
    ├── main.jsx                  # 入口：createRoot + 包裹 <HashRouter>
    ├── App.jsx                   # 路由表（Routes）：Layout + 各页面 element
    ├── index.css                 # @tailwind 指令 + 全局 token + keyframes + 主题变量
    ├── assets/
    │   └── placeholder.svg       # 统一占位图（标注"待替换"）
    ├── config/
    │   └── site.js               # 站点级常量：站名、默认 SEO、品牌色、容器宽度
    ├── data/
    │   └── content.js            # ★唯一内容源：company/businesses/cases/contact/nav
    ├── router/
    │   └── routes.js             # 路由定义数组：path / element / title / meta（SEO）
    ├── hooks/
    │   ├── useContent.js         # 读取 content.js + 按 id 取业务/案例
    │   ├── useScrollTop.js       # 路由切换滚动复位到顶部
    │   └── useReveal.js          # 进场动画触发（IntersectionObserver 或 framer-motion）
    ├── context/
    │   └── ThemeContext.jsx      # 深浅主题（P2 预留接口，默认深主题）
    ├── components/
    │   ├── layout/
    │   │   ├── Layout.jsx        # 外壳：Header + <Outlet/> + Footer + Seo 注入
    │   │   ├── Header.jsx        # 顶部 logo 条 + 桌面菜单 / 移动汉堡
    │   │   ├── MobileMenu.jsx    # 移动端抽屉菜单（足够点击区域）
    │   │   └── Footer.jsx        # 底部电话/邮箱/地址（tel:/mailto:）
    │   ├── common/
    │   │   ├── Logo.jsx          # 占位 SVG logo（待替换）
    │   │   ├── Container.jsx     # 居中定宽容器（max-w-3xl mx-auto）
    │   │   ├── Card.jsx          # 通用卡片（渐变/圆角/阴影）
    │   │   ├── SectionTitle.jsx  # 区块标题
    │   │   ├── Placeholder.jsx   # 占位图组件（统一标注"待替换"）
    │   │   ├── Reveal.jsx        # 进场动画包裹组件（封装 useReveal）
    │   │   └── Seo.jsx           # 设置 document.title / meta（含 OG 占位字段）
    │   ├── business/
    │   │   └── BusinessCard.jsx  # 业务卡片（图标+名+简介，点击进详情）
    │   └── cases/
    │       └── CaseCard.jsx      # 案例图文卡片（封面+标题+简述）
    └── pages/
        ├── Home.jsx              # 首页：Banner + 4 菜单卡片入口
        ├── About.jsx             # 公司介绍：返回+标题+正文+资质卡片
        ├── BusinessList.jsx      # 业务列表：4 卡片
        ├── BusinessDetail.jsx    # 业务详情：#/business/:id
        ├── CaseList.jsx          # 案例列表：图文卡片
        ├── CaseDetail.jsx        # 案例详情：#/cases/:id（图文混排）
        └── Contact.jsx           # 联系我们：电话/邮箱/地址 + 地图占位
```

> 注：`App.jsx` 在 T01 即建立完整路由表（element 指向 T04 才创建的页面组件），工程师按任务顺序写完所有文件后再统一 `npm run dev/build`，前向引用会被解析。

---

## 3. 数据结构与接口（content.js）

### 3.1 Mermaid 类图
```mermaid
classDiagram
    direction LR
    class SiteContent {
        +Company company
        +Business[] businesses
        +Case[] cases
        +Contact contact
        +NavItem[] nav
    }
    class Company {
        +String name
        +String slogan
        +String logoPath
        +String[] intro
        +Qualification[] qualifications
    }
    class Qualification { +String label +String value }
    class Business {
        +String id
        +String name
        +String icon
        +String summary
        +String heroImage
        +String[] paragraphs
        +String[] advantages
    }
    class Case {
        +String id
        +String title
        +String cover
        +String[] images
        +String summary
        +Block[] blocks
    }
    class Block { +String type  // "text" | "image" +String value }
    class Contact { +String phone +String email +String address +String mapPlaceholder }
    class NavItem { +String label +String to }
    SiteContent --> Company
    SiteContent --> Business
    SiteContent --> Case
    SiteContent --> Contact
    SiteContent --> NavItem
    Company --> Qualification
    Case --> Block
```

### 3.2 JSON Schema（默认字段约定）
```js
// src/data/content.js —— 导出单一对象（ES Module）
export default {
  company: {
    name: "郑州中熙能源股份有限公司",
    slogan: "光伏 · 储能 · 源网荷储 · 虚拟电厂",
    logoPath: "/assets/placeholder.svg",     // 待替换
    intro: [ "段落一…", "段落二…" ],          // 公司介绍正文（数组=多段）
    qualifications: [                          // 可选资质/数字卡片
      { label: "累计装机", value: "1.2 GW" },
      { label: "服务客户", value: "300+" }
    ]
  },
  businesses: [                                // 4 项主营业务，id 固定 b1~b4
    {
      id: "photovoltaic", name: "工商业光伏电站", icon: "/assets/placeholder.svg",
      summary: "一句话简介…", heroImage: "/assets/placeholder.svg",
      paragraphs: [ "详情段1…", "详情段2…" ],
      advantages: [ "优势1", "优势2", "优势3" ]
    },
    // …储能系统(storage) / 源网荷储(source-grid-load-storage) / 虚拟电厂(vpp)
  ],
  cases: [                                     // 案例列表
    {
      id: "c1", title: "某工商业屋顶光伏项目", cover: "/assets/placeholder.svg",
      images: ["/assets/placeholder.svg"], summary: "简述…",
      blocks: [                                // 图文混排块
        { type: "text", value: "项目背景…" },
        { type: "image", value: "/assets/placeholder.svg" },
        { type: "text", value: "建设规模与成效…" }
      ]
    }
  ],
  contact: {
    phone: "0371-00000000", email: "contact@zhongxi-energy.com",
    address: "郑州市 …", mapPlaceholder: "/assets/placeholder.svg"
  },
  nav: [                                      // 顶部/抽屉菜单
    { label: "公司介绍", to: "/about" },
    { label: "主营业务", to: "/business" },
    { label: "项目案例", to: "/cases" },
    { label: "联系我们", to: "/contact" }
  ]
}
```

### 3.3 选择器接口（useContent）
```js
useContent() => {
  company, businesses, cases, contact, nav,
  getBusinessById(id),   // 返回 businesses.find(b => b.id === id)
  getCaseById(id),       // 返回 cases.find(c => c.id === id)
}
```

---

## 4. 程序调用流程（路由 → Layout → 页面 → 读 content → 渲染）

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant Router as HashRouter
    participant App as App (Routes)
    participant Layout as Layout
    participant Seo as Seo
    participant Page as Page (e.g. BusinessDetail)
    participant Content as content.js (useContent)
    participant DOM as Document/Viewport

    User->>Router: 访问 #/business/b1 或直接粘贴深链
    Router->>Router: 解析 hash 路径
    Router->>App: 匹配路由表 → 命中 element
    App->>Layout: 渲染外壳（Header + Outlet + Footer）
    Layout->>Seo: 传入当前路由 title/meta
    Seo->>DOM: 写入 document.title / meta（SEO）
    App->>Page: 通过 <Outlet/> 渲染目标页面
    Page->>Content: useContent() / getBusinessById("b1")
    Content-->>Page: 返回业务数据对象
    Page->>Page: 用 Container/Card/Reveal 组装 JSX
    Page->>DOM: 渲染图文内容（含 tel:/mailto: 链接）
    Layout->>DOM: Header（logo+菜单）+ Footer（电话/邮箱/地址）
    Note over User,DOM: 路由切换时 useScrollTop 复位滚动；Reveal 触发进场动画
```

---

## 5. 任务列表（核心：按依赖排序，工程师按图施工）

> 遵循"≤5 个任务、每任务 ≥3 文件、T01=项目基础设施"的硬约束。各任务内已列出**全部产出文件**与**验收点**，工程师按顺序批量写码，最后统一运行。

### T01 项目基础设施（P0）
- **产出文件**：`package.json`、`vite.config.js`、`tailwind.config.js`、`postcss.config.js`、`index.html`、`.gitignore`、`src/main.jsx`、`src/App.jsx`、`src/index.css`
- **依赖**：无
- **要点**：`vite.config.js` 设 `base: './'`；`main.jsx` 用 `createRoot` 包裹 `<HashRouter><App/></HashRouter>`；`App.jsx` 建立 `Routes` 路由表（element 引用 T04 的页面）；`index.css` 含 `@tailwind base/components/utilities` + CSS 变量骨架；`tailwind.config.js` 在 `theme.extend` 预置品牌色与 `maxWidth` 容器宽度。
- **验收点**：`npm install` 成功；`vite/tailwind/postcss` 配置语法正确；`index.css` 含三条 `@tailwind` 指令；`App.jsx` 已用 `HashRouter` 组织路由。

### T02 数据层与共享逻辑（P0）
- **产出文件**：`src/data/content.js`、`src/config/site.js`、`src/router/routes.js`、`src/hooks/useContent.js`、`src/hooks/useScrollTop.js`、`src/hooks/useReveal.js`、`src/context/ThemeContext.jsx`
- **依赖**：T01
- **要点**：`content.js` 按 §3.2 schema 导出（本期全占位文案）；`routes.js` 含 7 条路由（path/element 占位引用/title/meta）；`useContent` 提供按 id 选择器；`useScrollTop` 在 `useLocation` 变化时 `window.scrollTo(0,0)`；`useReveal` 返回可见状态（IntersectionObserver 或 framer-motion）；`ThemeContext` 暴露 `theme`/`toggle`，默认 `'dark'`（P2 预留）。
- **验收点**：`content.js` 含 `company/businesses/cases/contact/nav` 五块且字段符合 schema；`useContent().getBusinessById('b1')` 能取到对应业务；`routes.js` 覆盖全部 7 路由并带 title/meta；`ThemeContext` 默认深主题可读取。

### T03 布局与通用组件（P0）
- **产出文件**：
  - `src/components/layout/Layout.jsx`、`Header.jsx`、`MobileMenu.jsx`、`Footer.jsx`
  - `src/components/common/Logo.jsx`、`Container.jsx`、`Card.jsx`、`SectionTitle.jsx`、`Placeholder.jsx`、`Reveal.jsx`、`Seo.jsx`
  - `src/components/business/BusinessCard.jsx`、`src/components/cases/CaseCard.jsx`
- **依赖**：T01、T02
- **要点**：`Layout` = `Header` + `<Outlet/>` + `Footer`，并向 `Seo` 注入当前路由元信息；`Header` 桌面横排菜单 / 移动端汉堡→`MobileMenu` 抽屉（点击区 ≥44px）；`Footer` 渲染 `contact` 的电话/邮箱/地址并接 `tel:`/`mailto:`；`Container` 统一 `max-w-3xl mx-auto px-4`；`Placeholder` 渲染 `placeholder.svg` 并叠加"待替换"角标；`Reveal` 用 `useReveal` 包裹淡入上移；`Seo` 写 `title`/`description` 并预留 `og:*` 字段（空值不报错）。
- **验收点**：`Layout` 正确包裹 `Header/Footer+Outlet`；移动端抽屉可开合；`Container` 桌面居中定宽；`Placeholder` 标注"待替换"；`Seo` 能写入 `document.title`。

### T04 页面与路由装配（P0）
- **产出文件**：`src/pages/Home.jsx`、`About.jsx`、`BusinessList.jsx`、`BusinessDetail.jsx`、`CaseList.jsx`、`CaseDetail.jsx`、`Contact.jsx`（并回写 `src/App.jsx` 将路由 element 指向真实页面）
- **依赖**：T01、T02、T03
- **要点**：`Home`=Logo条+Banner Slogan+4 菜单卡片入口（读 `nav`/`businesses`）+底部信息条；`About`=返回+标题+`company.intro` 段落+可选 `qualifications` 数字卡；`BusinessList`=4 张 `BusinessCard`；`BusinessDetail`=按 `useParams().id` 取业务，渲染图标+主图+多段+优势列表+返回；`CaseList`=`CaseCard` 列表；`CaseDetail`=大图+标题+`blocks` 图文混排+返回；`Contact`=`tel:`/`mailto:`+地址+地图占位块。
- **验收点**：7 个路由均可渲染对应内容；业务/案例详情按 `:id` 正确读取；`tel:`/`mailto:` 链接可用；移动单列 / 桌面定宽无横向滚动条。

### T05 样式体系·动画·集成验收（P1）
- **产出文件**：完善 `src/index.css`（设计 token / keyframes / 深浅主题 CSS 变量）、`src/assets/placeholder.svg`，动画接入（`framer-motion` 或 CSS）、`Seo` 的 OG 字段完善、`Placeholder` 标注、最终集成与 `npm run build` 验证
- **依赖**：T02、T03、T04
- **要点**：`index.css` 落地深色背景/品牌渐变/卡片阴影/进场 keyframes，并用 CSS 变量支持 `ThemeContext` 切换；`placeholder.svg` 为统一灰色占位并含"待替换"文字；`Reveal` 在所有页面关键区块接入；补 `description`/可选 `og:title` 等；逐项核对移动端（375px）与桌面。
- **验收点**：`npm run build` 成功产物可静态托管；深链 `#/business/b1` 直接打开正常、不 404；首页/详情页有进场动画；移动端菜单易点、占位图标注"待替换"；无横向滚动条。

---

## 6. 依赖包列表（package.json 关键依赖）

```
dependencies:
  react@^18.3.1
  react-dom@^18.3.1
  react-router-dom@^6.26.0

devDependencies:
  vite@^5.4.0
  @vitejs/plugin-react@^4.3.0
  tailwindcss@^3.4.0
  postcss@^8.4.0
  autoprefixer@^10.4.0

optional (P2 动画，按需):
  framer-motion@^11.3.0
```
脚本：`"dev": "vite"`、`"build": "vite build"`、`"preview": "vite preview"`。

---

## 7. 共享知识（跨文件约定）

- **命名规范**：组件 `PascalCase`；文件 `kebab-case`；自定义 Hook 前缀 `use`（如 `useContent`）；内容字段 `camelCase`；路由 id 用短横线（`photovoltaic`）。
- **content.js 字段约定**：图片类字段统一用 `*Image` / `cover` / `images[]` / `logoPath` / `mapPlaceholder`，值为**资源路径字符串**（默认 `/assets/placeholder.svg`，待替换为真实 URL 或本地路径）；业务 id 固定 `b1~b4`，案例 `c1…`；正文多用**数组**以支持多段/多块。
- **占位图路径约定**：统一 `src/assets/placeholder.svg`；任何需要占位的视图用 `<Placeholder/>` 组件渲染，自动叠加"待替换"角标，禁止把占位图硬编码进页面。
- **颜色 / 间距 token**：在 `tailwind.config.js` 的 `theme.extend` 扩展 `colors.brand`（主色/渐变起止）、`colors.surface`（卡片/背景）、`maxWidth.container`（=3xl）；间距用 Tailwind 默认；深色背景基色约 `#0b1020`，渐变用 `from-brand-500 to-brand-700`。
- **容器约定**：所有页面内容包在 `<Container/>`（`max-w-3xl mx-auto px-4`），保证移动单列、桌面居中不崩。
- **文案铁律**：页面/组件**禁止硬编码**业务文案与联系方式，一律从 `content.js` / `site.js` 读取。
- **SEO 约定**：每条路由在 `router/routes.js` 配 `title`/`meta`；`Seo` 组件写入 `document`；`og:*` 字段预留（空则不渲染，不报错）。
- **Tailwind 配置要点**：`content` 数组覆盖 `./index.html` 与 `./src/**/*.{js,jsx}`；`darkMode: 'class'`（配合 `ThemeContext`）；`theme.extend` 注入品牌色与容器宽度。

---

## 8. 待明确事项（Open Questions）与本期默认取舍

| # | PRD 待确认 | 本期默认取舍 |
| --- | --- | --- |
| 1 | 真实资料是否现在提供 | **全占位文案**：`content.js` 用占位文本，运营后续只改该文件即可，无需动组件。 |
| 2 | 是否中英双语 | **纯中文单语**；`content.js` 结构预留可扩展，但不在本期做 i18n。 |
| 3 | 后台 / CMS | **零后台**：改 `content.js` 单文件即维护方式（满足 G2）。 |
| 4 | 地图接入 | **静态占位块**：用 `mapPlaceholder` 字段 + 占位图，不接高德/百度 SDK（避免 key 依赖）。 |
| 5 | 域名与托管 | 不限定；`vite base:'./'` + HashRouter 已保证任何静态托管深链可达。 |
| 6 | 图片素材 | **全占位**：logo/图标/案例图先用 `placeholder.svg`，标注"待替换"。 |
| 7 | 备案 / 合规页 | 本期不做；如需另开 PRD。 |

**P2 范围取舍（本期只做 SEO + 动画，其余标可选）**：
- ✅ 做：基础 SEO（title/description）、进场/平滑滚动动画（R13/R14）。
- ⬜ 可选（标注、不在本期实现）：深浅主题切换 UI（仅预留 `ThemeContext` 接口 + 默认深）、案例多图轮播（本期用图文混排/网格平铺代替）、微信 OG 分享卡片（仅预留字段）。

---

## 附录：关键实现提示（给工程师）
- `vite.config.js`：`export default defineConfig({ base: './', plugins: [react()] })` —— 相对路径让深链与子目录部署都稳。
- `main.jsx`：`createRoot(document.getElementById('root')).render(<HashRouter><App/></HashRouter>)`（无需 `StrictMode` 也可，按习惯加）。
- `App.jsx`：`Routes` 用 `<Route element={<Layout/>}>` 包一组子路由，`Layout` 内 `<Outlet/>` 渲染；`routes.js` 仅作元信息表，`App.jsx` 直接写 `path/element`，或二者合并（推荐把 element 直接写在 `App.jsx`，`routes.js` 仅放 SEO 元信息由 Layout 按 `useLocation` 查表）。
- 动画：默认用 `Reveal` + CSS keyframes（零依赖）；若装了 `framer-motion`，`Reveal` 内部改用 `motion.div` 即可，页面无感。
