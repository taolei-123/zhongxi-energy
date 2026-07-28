# 中熙能源移动端官网 — 交付总览

> TL;DR：一个科技感、移动端优先的企业官网，内容集中可改、链接稳定可转发（HashRouter 深链直达），33 个源文件 + 23 个自动化测试全部通过，已可部署。

## 交付状态
- 构建：`npm run build` 成功（dist/ 产物，资源相对路径，深链不 404）
- 测试：Vitest 23/23 通过，源码可交付（无源码 Bug）
- 已知遗留：全站 logo/图标/案例图/地图均为占位图，待替换真实素材；联系方式为占位

## 页面与路由
| 路由 | 页面 | 说明 |
|------|------|------|
| `#/` | 首页 | logo + Banner Slogan + 4 菜单卡片入口 + 底部信息 |
| `#/about` | 公司介绍 | 公司简介正文 + 资质数字卡片 |
| `#/business` | 主营业务列表 | 4 张卡片入口 |
| `#/business/:id` | 业务详情 | 工商业光伏电站/储能系统/源网荷储/虚拟电厂 |
| `#/cases` | 项目案例列表 | 图文卡片 |
| `#/cases/:id` | 案例详情 | 图文混排 |
| `#/contact` | 联系我们 | 电话/邮箱/地址 + 地图占位（tel:/mailto: 可用）|

## 文件清单（核心）
- 配置：`package.json`、`vite.config.js`、`tailwind.config.js`、`postcss.config.js`、`index.html`、`.gitignore`、`vitest.config.js`
- 入口：`src/main.jsx`、`src/App.jsx`、`src/index.css`
- 数据/逻辑：`src/data/content.js`、`src/config/site.js`、`src/router/routes.js`、`src/hooks/*`、`src/context/ThemeContext.jsx`
- 组件：`src/components/layout/*`、`src/components/common/*`、`src/components/business/BusinessCard.jsx`、`src/components/cases/CaseCard.jsx`
- 页面：`src/pages/*`（7 个）
- 测试：`tests/*.test.js(x)`（5 个文件，23 用例）
- 文档：`docs/PRD.md`、`docs/ARCHITECTURE.md`

## 你接下来怎么做
1. **本地预览**：`npm install` → `npm run dev`（开发）或 `npm run preview`（看构建产物，已在 4173 端口启动）
2. **改内容（只动一个文件）**：编辑 `src/data/content.js` —— 公司名/简介/4 项业务/案例/电话邮箱地址全在这里；改完重新 `npm run build`
3. **换图片**：把 `public/assets/placeholder.svg` 换成真实 logo/案例图，并在 `content.js` 把对应路径改为你的图片路径（建议放 `public/assets/` 下）
4. **部署转发客户**：`npm run build` 后把 `dist/` 整个文件夹上传到任意静态托管（对象存储 / Nginx / Vercel 等）；HashRouter 保证任意 `#/...` 深链直接粘贴可打开、可转发，链接不会变
5. **回归测试**：`npm test`（改内容后跑一遍，确认结构没破）
6. **注意**：`Logo.jsx` / `Header.jsx` 里品牌短名"中熙能源"是独立常量，若公司全称在 content.js 改动，logo 短名需同步改这两处
