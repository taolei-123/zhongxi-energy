// ============================================================
// 本轮增量「真实素材落地 + 高德地图接入」功能验证
// 证明新功能真的可用，而非只看"测试存在"。
//
// 覆盖：
//  1) Logo 真实图：Header 渲染出 img[src="/assets/logo.png"]，alt 含"中熙能源"，非 placeholder。
//  2) 公众号二维码真实图：Footer 渲染出 img[src="/assets/wechat-qr.jpg"]，且无"待替换"角标。
//  3) 首页项目案例：Home「项目案例」版块出现前 3 个真实标题 + 真实封面 jpg（非 placeholder）。
//  4) 案例详情图文：CaseDetail(#/cases/c1) 出现真实标题 + 真实 summary(469.7KW / 50万kWh) + 真实图片 img。
//  5) 高德地图：Contact 渲染 <iframe>，src 含 uri.amap.com 与 113.574847；地图 name 动态取 company.name
//     （源码无硬编码公司全名；且渲染出的 name 来自 content.company.name）。
//  6) 文案铁律复核：扫描 src/pages + src/components，确认无硬编码真实公司全名/电话/邮箱。
// ============================================================
import { describe, it, expect } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import Header from '../src/components/layout/Header.jsx'
import Footer from '../src/components/layout/Footer.jsx'
import Home from '../src/pages/Home.jsx'
import Contact from '../src/pages/Contact.jsx'
import CaseDetail from '../src/pages/CaseDetail.jsx'
import content from '../src/data/content.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')

// 三个真实案例（来自 content.js）
const CASES = content.cases

describe('真实素材：Logo 真实图', () => {
  it('Header 渲染真实 logo（img[src="/assets/logo.png"]，alt 含"中熙能源"，非占位图）', () => {
    const { container } = render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>,
    )

    const logo = container.querySelector('img[src="/assets/logo.png"]')
    expect(logo, '未渲染真实 logo 路径 /assets/logo.png').toBeTruthy()
    expect(logo.getAttribute('alt')).toContain('中熙能源')

    // 不应把占位图当作 logo 渲染
    const placeholders = container.querySelectorAll('img[src="/assets/placeholder.svg"]')
    expect(placeholders.length).toBe(0)
  })
})

describe('真实素材：公众号二维码真实图', () => {
  it('Footer 渲染真实二维码 img[src="/assets/wechat-qr.jpg"]，且无"待替换"角标', () => {
    const { container } = render(
      <MemoryRouter>
        <Footer />
      </MemoryRouter>,
    )

    const qr = container.querySelector('img[src="/assets/wechat-qr.jpg"]')
    expect(qr, '未渲染真实二维码路径 /assets/wechat-qr.jpg').toBeTruthy()

    // 证明"待替换"角标已从二维码块移除
    expect(container.textContent).not.toContain('待替换')
  })
})

describe('真实素材：首页项目案例（前 3 个）', () => {
  it('「项目案例」版块出现前 3 个真实标题 + 真实封面 jpg（非 placeholder）', () => {
    const { container } = render(
      <MemoryRouter initialEntries={['/']}>
        <Home />
      </MemoryRouter>,
    )

    // 首页固定展示前 3 个案例（Home.jsx 用 cases.slice(0, 3)）
    const HOME_CASES = CASES.slice(0, 3)

    // 1) 前三个真实案例标题均出现
    for (const c of HOME_CASES) {
      expect(screen.getByText(c.title), `缺少案例标题: ${c.title}`).toBeTruthy()
    }
    expect(CASES.length).toBeGreaterThanOrEqual(3)

    // 2) 每个案例封面为对应真实 jpg 路径（由 content.js 驱动，仅检查首页展示的）
    const imgs = [...container.querySelectorAll('img')].map((i) => i.getAttribute('src'))
    for (const c of HOME_CASES) {
      expect(imgs, `案例封面缺失: ${c.cover}`).toContain(c.cover)
    }

    // 3) 案例封面不应是占位图
    expect(imgs.some((s) => s && s.includes('placeholder.svg'))).toBe(false)
  })
})

describe('真实素材：案例详情图文（#/cases/c1）', () => {
  it('真实标题 + 真实 summary(469.7KW / 50万kWh) + 真实图片 img', () => {
    const { container } = render(
      <MemoryRouter initialEntries={['/cases/c1']}>
        <Routes>
          <Route path="/cases/:id" element={<CaseDetail />} />
        </Routes>
      </MemoryRouter>,
    )

    const c1 = content.cases.find((c) => c.id === 'c1')

    // 真实标题
    expect(screen.getByText(c1.title)).toBeTruthy()

    // 真实 summary 关键数据（summary 与图文 blocks 均含这些关键数字，故用 getAllByText）
    expect(screen.getAllByText(/469\.7KW/).length).toBeGreaterThan(0)
    expect(screen.getAllByText(/50万kWh/).length).toBeGreaterThan(0)

    // 真实图片 img（封面 + blocks 图 + images 数组，均指向真实 jpg）
    const imgs = [...container.querySelectorAll('img')].map((i) => i.getAttribute('src'))
    expect(imgs.some((s) => s === '/assets/case-gov-469kw.jpg'), '案例详情未渲染真实图片').toBe(true)
  })
})

describe('新功能：高德地图接入（零 Key iframe）', () => {
  it('Contact 渲染 <iframe>，src 含 uri.amap.com 与 113.574847，name 来自 content.company.name', () => {
    const { container } = render(
      <MemoryRouter>
        <Contact />
      </MemoryRouter>,
    )

    const iframe = container.querySelector('iframe')
    expect(iframe, 'Contact 未渲染地图 iframe').toBeTruthy()

    const src = iframe.getAttribute('src')
    expect(src).toContain('uri.amap.com')
    expect(src).toContain('113.574847')
    // 动态公司名（经 encodeURIComponent）应进入地图 name 参数
    expect(src).toContain(encodeURIComponent(content.company.name))
  })

  it('源码复核：Contact.jsx 地图 name 动态取 company.name，无硬编码公司全名', () => {
    const contactSrc = fs.readFileSync(path.join(root, 'src/pages/Contact.jsx'), 'utf-8')
    expect(contactSrc).toContain('company.name') // 动态拼接
    expect(contactSrc).toMatch(/uri\.amap\.com/) // 使用高德
    expect(contactSrc).toContain('113.574847') // 真实经纬度
    // 不应硬编码公司全名（应统一来自 content.js）
    expect(contactSrc).not.toContain('郑州中熙能源')
  })
})

describe('文案铁律复核：pages/components 无硬编码真实公司全名/电话/邮箱', () => {
  it('src/pages + src/components 不得出现硬编码真实业务文案', () => {
    const FORBIDDEN = [
      '郑州中熙能源', // 公司注册全名（短名"中熙能源"为 logo 文本，可接受）
      '400-189-2080', // 真实电话
      'info@tengipower.com', // 真实邮箱
      'www.tengipower.com', // 真实官网
      '郑州市高新技术开发区金梭路28号', // 真实地址
    ]

    const dirs = [
      path.join(root, 'src/pages'),
      path.join(root, 'src/components'),
    ]
    const targets = []
    for (const dir of dirs) {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name)
        if (entry.isDirectory()) {
          for (const f of fs.readdirSync(full, { withFileTypes: true })) {
            if (/\.jsx?$/.test(f.name)) targets.push(path.join(full, f.name))
          }
        } else if (/\.jsx?$/.test(entry.name)) {
          targets.push(full)
        }
      }
    }

    const violations = []
    for (const file of targets) {
      const src = fs.readFileSync(file, 'utf-8')
      for (const token of FORBIDDEN) {
        if (src.includes(token)) {
          violations.push(`${path.relative(root, file)}: 包含硬编码 "${token}"`)
        }
      }
    }
    expect(violations).toEqual([])
  })
})
