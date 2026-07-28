// ============================================================
// 首页「项目案例」版块 + 科技感视觉结构验证
// 用 MemoryRouter(初始 #/) 渲染 <Home/>，断言：
//  - 页面出现「项目案例」标题（不止 nav 里的，正文区块存在）
//  - 至少 3 个案例卡片（每个 CaseCard 都是指向 /cases/c{id} 的链接）
//  - 存在链到真实 case id（取 content.cases[0].id）的链接
//  - 「查看更多 →」链到 /cases
//  - 不抛运行时错误
//  - 科技感 CSS 类（hero-bg/hero-grid/card-surface/text-gradient/text-glow）确实被用到
// 目的：证明本轮「项目案例」新功能与视觉增强真的可用，而非仅"测试存在"。
// ============================================================
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Home from '../src/pages/Home.jsx'
import content from '../src/data/content.js'

describe('首页「项目案例」版块', () => {
  it('渲染「项目案例」标题、≥3 个案例卡片、真实 case 链接与「查看更多」且不抛错', () => {
    const { container } = render(
      <MemoryRouter initialEntries={['/']}>
        <Home />
      </MemoryRouter>,
    )

    // 1) 页面出现「项目案例」文案（标题区块存在）
    const titleNodes = screen.getAllByText(/项目案例/)
    expect(titleNodes.length).toBeGreaterThanOrEqual(1)

    // 2) 至少 3 个案例卡片：每个 CaseCard 都是指向 /cases/c{id} 的链接
    const caseLinks = container.querySelectorAll('a[href^="/cases/c"]')
    expect(caseLinks.length).toBeGreaterThanOrEqual(3)

    // 3) 存在链到真实 case id（首条 c1）的链接
    const firstCase = content.cases[0]
    const c1Link = screen.getByRole('link', { name: new RegExp(firstCase.title) })
    expect(c1Link.getAttribute('href')).toContain(`/cases/${firstCase.id}`)

    // 4) 「查看更多 →」链到 /cases
    //    首页现含「项目案例」与「资质荣誉」两块预览，均含该文案，
    //    故用 getAllByRole 取链到 /cases 的那一项（而非 getByRole 单匹配）。
    const moreLinks = screen.getAllByRole('link', { name: /查看更多/ })
    const casesMore = moreLinks.find((l) => l.getAttribute('href') === '/cases')
    expect(casesMore, '缺少链到 /cases 的「查看更多」入口').toBeTruthy()
  })

  it('科技感视觉结构已接入（hero 背景 + 玻璃拟态 + 文字渐变/辉光）', () => {
    const { container } = render(
      <MemoryRouter initialEntries={['/']}>
        <Home />
      </MemoryRouter>,
    )
    // 证明工程师新增的 CSS 类确实被用到，而非装饰性死代码
    expect(container.querySelector('.hero-bg')).toBeTruthy()
    expect(container.querySelector('.hero-grid')).toBeTruthy()
    expect(container.querySelector('.card-surface')).toBeTruthy()
    expect(container.querySelector('.text-gradient')).toBeTruthy()
    expect(container.querySelector('.text-glow')).toBeTruthy()
  })
})
