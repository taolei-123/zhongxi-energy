// ============================================================
// 路由一致性测试
// 验证 routes.js 的 7 条 path 与 App.jsx 的 Route path 完全一致，
// nav 的 to 是路由 path 子集，每条路由都有对应页面文件存在。
// ============================================================
import { describe, it, expect } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import routes from '../src/router/routes.js'
import content from '../src/data/content.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')

const appJsx = fs.readFileSync(path.join(root, 'src/App.jsx'), 'utf-8')
// 提取 App.jsx 中所有 <Route path="..." /> 的 path
const appPaths = [...appJsx.matchAll(/path="([^"]+)"/g)].map((m) => m[1])

// 路由 path -> 期望页面文件
const ROUTE_PAGE_MAP = {
  '/': 'Home.jsx',
  '/about': 'About.jsx',
  '/business': 'BusinessList.jsx',
  '/business/:id': 'BusinessDetail.jsx',
  '/cases': 'CaseList.jsx',
  '/cases/:id': 'CaseDetail.jsx',
  '/contact': 'Contact.jsx',
  '/honors': 'HonorsList.jsx',
  '/honors/:id': 'HonorDetail.jsx',
}

describe('路由一致性', () => {
  it('routes.js 的 9 条 path 与 App.jsx 的 Route path 完全一致', () => {
    const routePaths = routes.map((r) => r.path).sort()
    const appPathsSorted = [...appPaths].sort()
    expect(routePaths).toEqual(appPathsSorted)
    expect(routes).toHaveLength(9)
    expect(appPaths).toHaveLength(9)
  })

  it('nav 的 to 集合是路由 path 的子集', () => {
    const routePathSet = new Set(routes.map((r) => r.path))
    expect(content.nav).toHaveLength(5)
    for (const item of content.nav) {
      expect(routePathSet.has(item.to)).toBe(true)
    }
  })

  it('每个路由 path 都有对应页面文件存在', () => {
    for (const r of routes) {
      const file = ROUTE_PAGE_MAP[r.path]
      expect(file, `路由 ${r.path} 缺少页面映射`).toBeTruthy()
      const exists = fs.existsSync(path.join(root, 'src/pages', file))
      expect(exists, `页面文件 src/pages/${file} 不存在`).toBe(true)
    }
  })
})
