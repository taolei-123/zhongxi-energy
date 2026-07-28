// ============================================================
// 资质荣誉功能 QA 测试（本轮增量：主菜单加「资质荣誉」+ 首页快速导航预览
// + 新增 #/honors 独立页 + 8 张真实资质图）
//
// 目的：证明新功能真的端到端可用，而非只看「数据存在」。
// 覆盖：
//  1) 列表页 HonorsList(#/honors)：渲染 8 张真实资质图 + 8 个 /honors/:id 链接，
//     无「待替换」角标，图片非占位图。
//  2) 详情页 HonorDetail(#/honors/h1)：大图 + 标题 + 描述段落，图片为真实 jpg/png。
//  3) 详情页不存在 id：优雅降级「未找到该资质荣誉信息。」+ 返回链接，不崩。
//  4) 首页「资质荣誉」预览版块：标题 + 前 4 张预览卡 + 「查看更多 →」链到 /honors。
//  5) 导航集成：Header 渲染「资质荣誉」菜单项且 href = /honors。
//  6) 真实素材落库：8 张 honor.image 指向 public/assets 下真实存在的文件。
// ============================================================
import { describe, it, expect } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import HonorsList from '../src/pages/HonorsList.jsx'
import HonorDetail from '../src/pages/HonorDetail.jsx'
import Home from '../src/pages/Home.jsx'
import Header from '../src/components/layout/Header.jsx'
import content from '../src/data/content.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')

const HONORS = content.honors

describe('资质荣誉列表页 HonorsList(#/honors)', () => {
  it('渲染不抛错，且出现「资质荣誉」标题与「返回首页」链接', () => {
    expect(() => {
      render(
        <MemoryRouter initialEntries={['/honors']}>
          <HonorsList />
        </MemoryRouter>,
      )
    }).not.toThrow()

    expect(screen.getByText('资质荣誉')).toBeTruthy()
    const back = screen.getByRole('link', { name: /返回首页/ })
    expect(back.getAttribute('href')).toBe('/')
  })

  it('渲染全部 8 个资质标题（h1~h8）', () => {
    render(
      <MemoryRouter initialEntries={['/honors']}>
        <HonorsList />
      </MemoryRouter>,
    )
    expect(HONORS).toHaveLength(8)
    for (const h of HONORS) {
      expect(screen.getByText(h.title), `缺少资质标题: ${h.title}`).toBeTruthy()
    }
  })

  it('每个资质卡均为真实图片且链接到 /honors/:id，无占位图/无「待替换」角标', () => {
    const { container } = render(
      <MemoryRouter initialEntries={['/honors']}>
        <HonorsList />
      </MemoryRouter>,
    )

    // 1) 8 张真实图：src 等于 content 中的 image，且非 placeholder
    const imgs = [...container.querySelectorAll('img')]
    expect(imgs).toHaveLength(8)
    for (const h of HONORS) {
      const img = imgs.find((i) => i.getAttribute('src') === h.image)
      expect(img, `缺少真实资质图: ${h.image}`).toBeTruthy()
      expect(h.image.startsWith('/assets/')).toBe(true)
      expect(h.image).not.toContain('placeholder.svg')
    }

    // 2) 8 个 /honors/:id 链接
    const links = [...container.querySelectorAll('a')].map((a) => a.getAttribute('href'))
    for (const h of HONORS) {
      expect(links, `缺少链接: /honors/${h.id}`).toContain(`/honors/${h.id}`)
    }

    // 3) 不应出现「待替换」角标（真实素材应隐藏角标）
    expect(container.textContent).not.toContain('待替换')
    expect(imgs.some((i) => i.getAttribute('src')?.includes('placeholder.svg'))).toBe(false)
  })
})

describe('资质荣誉详情页 HonorDetail(#/honors/:id)', () => {
  it('h1(营业执照 jpg)：渲染真实大图 + 标题 + 描述关键数据', () => {
    const { container } = render(
      <MemoryRouter initialEntries={['/honors/h1']}>
        <Routes>
          <Route path="/honors/:id" element={<HonorDetail />} />
        </Routes>
      </MemoryRouter>,
    )

    const h1 = content.honors.find((h) => h.id === 'h1')
    // 真实大图
    const img = container.querySelector(`img[src="${h1.image}"]`)
    expect(img, '详情页未渲染真实资质大图').toBeTruthy()
    expect(img.getAttribute('alt')).toBe(h1.title)

    // 标题
    expect(screen.getByText(h1.title)).toBeTruthy()

    // 描述关键数据（统一社会信用代码）
    expect(screen.getAllByText(/91410100799192081K/).length).toBeGreaterThan(0)

    // 返回链接
    const back = screen.getByRole('link', { name: /返回资质荣誉/ })
    expect(back.getAttribute('href')).toBe('/honors')
  })

  it('h3(电力设施许可证 png)：png 格式真实图也能正确渲染', () => {
    const { container } = render(
      <MemoryRouter initialEntries={['/honors/h3']}>
        <Routes>
          <Route path="/honors/:id" element={<HonorDetail />} />
        </Routes>
      </MemoryRouter>,
    )
    const h3 = content.honors.find((h) => h.id === 'h3')
    const img = container.querySelector(`img[src="${h3.image}"]`)
    expect(img, '详情页未渲染 png 资质图').toBeTruthy()
    expect(h3.image.endsWith('.png')).toBe(true)
    expect(screen.getByText(h3.title)).toBeTruthy()
  })

  it('不存在的 id：优雅降级「未找到该资质荣誉信息。」+ 返回链接，不崩', () => {
    const { container } = render(
      <MemoryRouter initialEntries={['/honors/nope']}>
        <Routes>
          <Route path="/honors/:id" element={<HonorDetail />} />
        </Routes>
      </MemoryRouter>,
    )
    expect(screen.getByText('未找到该资质荣誉信息。')).toBeTruthy()
    const back = screen.getByRole('link', { name: /返回资质荣誉/ })
    expect(back.getAttribute('href')).toBe('/honors')
    // 降级页不应渲染图片
    expect(container.querySelectorAll('img').length).toBe(0)
  })
})

describe('首页「资质荣誉」预览版块', () => {
  it('出现「资质荣誉」标题、前 4 张预览卡、「查看更多 →」链到 /honors，且不抛错', () => {
    const { container } = render(
      <MemoryRouter initialEntries={['/']}>
        <Home />
      </MemoryRouter>,
    )

    // 1) 版块标题
    expect(screen.getByText('资质荣誉')).toBeTruthy()

    // 2) 前 4 张预览（honors.slice(0,4)）
    const preview = HONORS.slice(0, 4)
    expect(preview).toHaveLength(4)
    for (const h of preview) {
      expect(screen.getByText(h.title), `首页预览缺少: ${h.title}`).toBeTruthy()
    }

    // 3) 预览卡均为真实图（非占位图）
    const imgs = [...container.querySelectorAll('img')].map((i) => i.getAttribute('src'))
    for (const h of preview) {
      expect(imgs, `首页预览缺图: ${h.image}`).toContain(h.image)
    }
    expect(imgs.some((s) => s && s.includes('placeholder.svg'))).toBe(false)

    // 4) 「查看更多 →」链到 /honors（首页有两个「查看更多」：案例与资质，取 href=/honors 者）
    const moreLinks = [...container.querySelectorAll('a')].filter((a) =>
      (a.textContent || '').includes('查看更多'),
    )
    expect(
      moreLinks.some((a) => a.getAttribute('href') === '/honors'),
      '缺少资质荣誉「查看更多」链接',
    ).toBe(true)

    // 5) 预览卡各自链到 /honors/:id
    const links = [...container.querySelectorAll('a')].map((a) => a.getAttribute('href'))
    for (const h of preview) {
      expect(links, `首页预览缺链接: /honors/${h.id}`).toContain(`/honors/${h.id}`)
    }
  })
})

describe('导航集成：Header 新增「资质荣誉」菜单项', () => {
  it('Header 渲染「资质荣誉」菜单项且 href = /honors', () => {
    const { container } = render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>,
    )

    // 对应链接指向 /honors（桌面菜单与移动抽屉共用同一 nav 数据，命中其中任一即可）
    const honorLink = container.querySelector('a[href="/honors"]')
    expect(honorLink, 'Header 未渲染 /honors 链接').toBeTruthy()
    expect(honorLink.textContent).toContain('资质荣誉')

    // 源码层面：Header 不应硬编码 nav，而应从 useContent 读取
    const headerSrc = fs.readFileSync(path.join(root, 'src/components/layout/Header.jsx'), 'utf-8')
    expect(headerSrc).toContain('useContent')
    expect(headerSrc).not.toMatch(/<Link[^>]*>\s*资质荣誉/)
  })
})

describe('真实素材落库：8 张资质图均存在于 public/assets', () => {
  it('honors 中每个 image 指向真实存在的文件', () => {
    expect(HONORS).toHaveLength(8)
    for (const h of HONORS) {
      expect(h.image.startsWith('/assets/'), `honor ${h.id} 路径不规范: ${h.image}`).toBe(true)
      const rel = h.image.replace(/^\//, '') // /assets/xxx -> assets/xxx
      const abs = path.join(root, 'public', rel)
      expect(fs.existsSync(abs), `资质图文件不存在: ${h.image}`).toBe(true)
    }
  })
})
