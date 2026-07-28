// ============================================================
// 本轮增量「6 项 UI 微调 + 业务 hero 真实图」功能验证（UI 维度）
// 证明新功能真的可用，而非只看"测试存在"。
//
// 覆盖：
//  1) Logo 缩小 + 去文字：Header 渲染真实 logo 且尺寸含 h-5（已缩小），
//     且 Header 可见正文/span 不含"中熙能源"（仅 img alt 可接受）。
//  2) slogan 文案：Home banner eyebrow 读 company.brief = "光储电站一站式解决方案"，
//     且整页不再出现旧硬编码 slogan "综合能源服务商"。
//  3) 首页「关于我们」版块：标题 + company.intro 首段（含"成立于2007年"）
//     + "联系我们" CTA → /contact。（核心数据卡片已移除，不再展示 qualifications。）
//  4) 业务 hero 真实图：BusinessDetail(#/business/photovoltaic|storage) 头部大图
//     为真实 biz-*.jpg（非 placeholder），且 showLabel=false 无"待替换"角标。
//  5) 文案铁律复核：src/pages + src/components 无硬编码"综合能源服务商"、
//     可见正文无"中熙能源"（仅 Logo.jsx 的 alt 可接受）。
// ============================================================
import { describe, it, expect } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import Header from '../src/components/layout/Header.jsx'
import Home from '../src/pages/Home.jsx'
import BusinessDetail from '../src/pages/BusinessDetail.jsx'
import content from '../src/data/content.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')

// 递归收集目录下所有 .jsx/.js 文件
function collectJs(dir) {
  const out = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      out.push(...collectJs(full))
    } else if (/\.jsx?$/.test(entry.name)) {
      out.push(full)
    }
  }
  return out
}

describe('UI微调2：Logo 缩小 + 去文字', () => {
  it('Header 渲染真实 logo，尺寸含 h-5（已缩小），且可见正文不含"中熙能源"', () => {
    const { container } = render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>,
    )

    const logo = container.querySelector('img[src="/assets/logo.png"]')
    expect(logo, 'Header 未渲染真实 logo /assets/logo.png').toBeTruthy()
    // 缩小：尺寸类含 h-5（较原先 h-8 更小）
    expect(logo.className).toContain('h-5')

    // 可见正文（textContent 不含 img 的 alt 文本）不应包含"中熙能源"
    expect(container.textContent).not.toContain('中熙能源')
    // 且不应存在显式文字节点（如 <span>中熙能源</span>）
    expect(screen.queryByText('中熙能源')).toBeNull()
  })
})

describe('UI微调2：slogan 文案读取 company.brief', () => {
  it('Home banner eyebrow 出现"光储电站一站式解决方案"，且不出现旧硬编码"综合能源服务商"', () => {
    const { container } = render(
      <MemoryRouter initialEntries={['/']}>
        <Home />
      </MemoryRouter>,
    )

    expect(screen.getByText('光储电站一站式解决方案')).toBeTruthy()
    // 整页可见文本都不应包含旧 slogan 文案
    expect(container.textContent).not.toContain('综合能源服务商')
  })
})

describe('UI微调2：首页「关于我们」版块', () => {
  it('渲染「关于我们」标题 + 公司简介首段 + 联系我们 CTA 链到 /contact', () => {
    const { container } = render(
      <MemoryRouter initialEntries={['/']}>
        <Home />
      </MemoryRouter>,
    )

    // 1) 版块标题（首页同时含 banner CTA「关于我们」与「关于我们」版块标题）
    expect(screen.getAllByText('关于我们').length).toBeGreaterThanOrEqual(1)
    // banner CTA「关于我们」应链到公司介绍 /about
    const aboutCta = screen.getByRole('link', { name: '关于我们' })
    expect(aboutCta.getAttribute('href')).toContain('/about')

    // 2) 公司简介首段（来自 content.company.intro[0]，含"成立于2007年"）
    expect(container.textContent).toContain('成立于2007年')

    // 3) 核心数据卡片从未在首页出现（defensive：首页不渲染 qualifications 数字卡片）
    for (const token of ['累计装机', '服务客户', '交付项目', '运维电站']) {
      expect(container.textContent, `首页不应含历史数据卡片字样: ${token}`).not.toContain(token)
    }

    // 4) 「联系我们」CTA（含 关于我们 版块按钮与 快速导航 入口）均链到 /contact
    const ctaLinks = screen.getAllByRole('link', { name: /联系我们/ })
    expect(ctaLinks.length, '未找到"联系我们"链接').toBeGreaterThan(0)
    for (const c of ctaLinks) {
      expect(c.getAttribute('href')).toContain('/contact')
    }
  })
})

describe('UI微调2：业务详情 hero 真实图', () => {
  it('BusinessDetail(#/business/photovoltaic) hero 为 /assets/biz-photovoltaic.jpg 且无"待替换"角标', () => {
    const { container } = render(
      <MemoryRouter initialEntries={['/business/photovoltaic']}>
        <Routes>
          <Route path="/business/:id" element={<BusinessDetail />} />
        </Routes>
      </MemoryRouter>,
    )

    const hero = container.querySelector('img[src="/assets/biz-photovoltaic.jpg"]')
    expect(hero, '未渲染真实业务 hero 图 /assets/biz-photovoltaic.jpg').toBeTruthy()
    // 不应是占位图
    expect(container.querySelectorAll('img[src="/assets/placeholder.svg"]').length).toBe(0)
    // showLabel=false → 无"待替换"角标
    expect(container.textContent).not.toContain('待替换')
  })

  it('BusinessDetail(#/business/storage) hero 为 /assets/biz-storage.jpg', () => {
    const { container } = render(
      <MemoryRouter initialEntries={['/business/storage']}>
        <Routes>
          <Route path="/business/:id" element={<BusinessDetail />} />
        </Routes>
      </MemoryRouter>,
    )

    const hero = container.querySelector('img[src="/assets/biz-storage.jpg"]')
    expect(hero, '未渲染真实业务 hero 图 /assets/biz-storage.jpg').toBeTruthy()
  })
})

describe('UI微调2：文案铁律复核', () => {
  it('src/pages + src/components 无硬编码"综合能源服务商"（已改读 company.brief）', () => {
    const FORBIDDEN = ['综合能源服务商']
    const targets = [
      ...collectJs(path.join(root, 'src/pages')),
      ...collectJs(path.join(root, 'src/components')),
    ]

    const violations = []
    for (const file of targets) {
      const src = fs.readFileSync(file, 'utf-8')
      for (const token of FORBIDDEN) {
        if (src.includes(token)) {
          violations.push(`${path.relative(root, file)}: 含硬编码 "${token}"`)
        }
      }
    }
    expect(violations).toEqual([])
  })

  it('src/pages + src/components 可见正文无"中熙能源"（Header 已删，仅 Logo alt 可接受）', () => {
    const targets = [
      ...collectJs(path.join(root, 'src/pages')),
      ...collectJs(path.join(root, 'src/components')),
    ]

    const violations = []
    for (const file of targets) {
      const src = fs.readFileSync(file, 'utf-8')
      if (!src.includes('中熙能源')) continue
      // 允许：Logo.jsx 中作为 alt="中熙能源"（img 属性，非可见正文）
      if (path.basename(file) === 'Logo.jsx' && src.includes('alt="中熙能源"')) continue
      violations.push(`${path.relative(root, file)}: 含可见 "中熙能源" 正文（应从 Header 删除）`)
    }
    expect(violations).toEqual([])
  })
})
