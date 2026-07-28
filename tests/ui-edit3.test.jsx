// ============================================================
// edit3 增量验证：三项 UI 微调功能验证（UI 维度）
//   1) 去掉首页「关于我们」版块的资质数字卡片（首页不再渲染 qualifications）
//   2) 移动端菜单改为「Header 正下方下拉」（不再是左侧滑出抽屉）
//   3) 首页「项目案例」版块仅取前 3 条（cases.slice(0, 3)）
//
// 通过 MemoryRouter + @testing-library/react 在 jsdom 中渲染真实组件，
// 断言“行为”而非“实现细节”，证明 edit3 需求真的达成。
// ============================================================
import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Home from '../src/pages/Home.jsx'
import Header from '../src/components/layout/Header.jsx'
import content from '../src/data/content.js'

describe('edit3-1：首页「关于我们」不再渲染资质数字卡片', () => {
  it('首页保留「关于我们」版块与简介，但完全不出现任何 qualification 数值', () => {
    const { container } = render(
      <MemoryRouter initialEntries={['/']}>
        <Home />
      </MemoryRouter>,
    )

    // 版块与简介仍在（首页同时含 banner CTA「关于我们」与「关于我们」版块标题，故用 getAllByText）
    expect(screen.getAllByText('关于我们').length).toBeGreaterThanOrEqual(1)
    expect(container.textContent).toContain('成立于2007年')

    // 任何资质数字卡片的数值都不应出现在首页（defensive：核心数据字段已移除）
    for (const token of ['累计装机', '服务客户', '交付项目', '运维电站']) {
      expect(
        container.textContent,
        `首页不应渲染资质数字卡片字样: ${token}`,
      ).not.toContain(token)
    }
  })
})

describe('edit3-2：移动端菜单改为 Header 正下方下拉', () => {
  it('MobileMenu 作为 Header 子节点居中下拉（top-full / absolute / left-0 right-0），而非左侧滑出', () => {
    const { container } = render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>,
    )

    const header = container.querySelector('header')
    expect(header, '未找到 Header 根节点').toBeTruthy()

    // 下拉面板：定位在 header 正下方（top-full + absolute 充满宽度）
    const dropdown = container.querySelector('.top-full')
    expect(dropdown, '未找到 MobileMenu 下拉面板（缺少 top-full 类）').toBeTruthy()
    expect(dropdown.className).toContain('absolute')
    expect(dropdown.className).toContain('left-0')
    expect(dropdown.className).toContain('right-0')

    // 必须是 Header 的 DOM 子节点 —— 说明它依附在头部正下方
    expect(header.contains(dropdown), 'MobileMenu 必须位于 Header 内部（正下方下拉）').toBe(true)

    // 不应是「从左到右滑出」的抽屉（无水平位移类）
    expect(dropdown.className).not.toContain('translate-x')
  })

  it('点击汉堡按钮可展开/收起下拉菜单', () => {
    const { container } = render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>,
    )

    const toggle = screen.getByLabelText('打开菜单')
    const getDropdown = () => container.querySelector('.top-full')

    // 初始收起
    expect(getDropdown().className).toContain('opacity-0')
    // 点击展开
    fireEvent.click(toggle)
    expect(getDropdown().className).toContain('opacity-100')
    // 再次点击收起
    fireEvent.click(toggle)
    expect(getDropdown().className).toContain('opacity-0')
  })

  it('下拉菜单包含全部 nav 项且含对应路由（按内容顺序）', () => {
    const { container } = render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>,
    )

    const dropdown = container.querySelector('.top-full')
    const links = Array.from(dropdown.querySelectorAll('a'))
    expect(links.length, '下拉菜单链接数应与 nav 项数一致').toBe(content.nav.length)
    links.forEach((a, i) => {
      expect(a.textContent.trim()).toBe(content.nav[i].label)
      expect(a.getAttribute('href'), `第 ${i + 1} 个菜单项路由错误`).toBe(content.nav[i].to)
    })
  })
})

describe('edit3-3：首页「项目案例」仅取前 3 条', () => {
  it('首页渲染的案例卡片数量 = min(cases.length, 3)，且为前 3 条（按内容顺序）', () => {
    const { container } = render(
      <MemoryRouter initialEntries={['/']}>
        <Home />
      </MemoryRouter>,
    )

    const caseLinks = container.querySelectorAll('a[href^="/cases/"]')
    const expectedCount = Math.min(content.cases.length, 3)

    expect(caseLinks.length, '首页案例卡片数量应被限制为前 3 条').toBe(expectedCount)

    // 标题顺序应与 content.cases 前 3 条一致（证明是“前 3”而非任意子集）
    const renderedTitles = Array.from(
      container.querySelectorAll('a[href^="/cases/"] h3'),
    ).map((h) => h.textContent)
    const expectedTitles = content.cases.slice(0, 3).map((c) => c.title)
    expect(renderedTitles).toEqual(expectedTitles)

    // 防御性断言：数量不得超过 3
    expect(caseLinks.length).toBeLessThanOrEqual(3)
  })

  it('首页案例版块提供「查看更多」入口链到 /cases 列表', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <Home />
      </MemoryRouter>,
    )
    const moreLinks = screen.getAllByRole('link', { name: /查看更多/ })
    const casesMore = moreLinks.find((l) => l.getAttribute('href') === '/cases')
    expect(casesMore, '首页「项目案例」版块缺少链到 /cases 的「查看更多」').toBeTruthy()
  })
})
