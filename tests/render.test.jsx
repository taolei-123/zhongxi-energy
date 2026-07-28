// ============================================================
// 页面渲染冒烟测试（vitest + @testing-library/react + jsdom）
// 用 MemoryRouter 渲染真实页面，断言：
//  - 能渲染出公司名、4 个业务入口
//  - 联系方式生成 tel:/mailto: 链接
//  - 详情页按 :id 从 content 读取并渲染（深链等价）
//  - 不存在的 id 优雅降级不崩
// 目的是证明页面都「读取 content」正常工作、无硬编码崩溃。
// ============================================================
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import Home from '../src/pages/Home.jsx'
import Contact from '../src/pages/Contact.jsx'
import BusinessDetail from '../src/pages/BusinessDetail.jsx'
import CaseDetail from '../src/pages/CaseDetail.jsx'

describe('页面渲染冒烟（无运行时错误）', () => {
  it('Home 渲染公司名与 4 个业务入口，且不抛错', () => {
    expect(() => {
      render(
        <MemoryRouter>
          <Home />
        </MemoryRouter>,
      )
    }).not.toThrow()

    expect(screen.getByText('郑州中熙能源股份有限公司')).toBeTruthy()
    for (const name of ['工商业光伏电站', '储能系统', '源网荷储', '虚拟电厂']) {
      expect(screen.getByText(name)).toBeTruthy()
    }
    // 4 个业务入口链接（href 含对应业务 id）
    const bizLink = screen.getByRole('link', { name: /工商业光伏电站/ })
    expect(bizLink.getAttribute('href')).toContain('/business/photovoltaic')
  })

  it('Contact 渲染公司名与 tel:/mailto: 链接', () => {
    render(
      <MemoryRouter>
        <Contact />
      </MemoryRouter>,
    )
    expect(screen.getByText('郑州中熙能源股份有限公司')).toBeTruthy()

    const tel = screen.getByText('400-189-2080').closest('a')
    expect(tel).toBeTruthy()
    expect(tel.getAttribute('href')).toBe('tel:400-189-2080')

    const mail = screen.getByText('info@tengipower.com').closest('a')
    expect(mail).toBeTruthy()
    expect(mail.getAttribute('href')).toBe('mailto:info@tengipower.com')
  })

  it('BusinessDetail 按 id 读取并渲染（深链 #/business/storage）', () => {
    render(
      <MemoryRouter initialEntries={['/business/storage']}>
        <Routes>
          <Route path="/business/:id" element={<BusinessDetail />} />
        </Routes>
      </MemoryRouter>,
    )
    expect(screen.getByText('储能系统')).toBeTruthy()
  })

  it('BusinessDetail 不存在的 id 优雅降级不崩', () => {
    render(
      <MemoryRouter initialEntries={['/business/nope']}>
        <Routes>
          <Route path="/business/:id" element={<BusinessDetail />} />
        </Routes>
      </MemoryRouter>,
    )
    expect(screen.getByText('未找到该业务信息。')).toBeTruthy()
  })

  it('CaseDetail 按 id 读取并渲染（深链 #/cases/c1）', () => {
    render(
      <MemoryRouter initialEntries={['/cases/c1']}>
        <Routes>
          <Route path="/cases/:id" element={<CaseDetail />} />
        </Routes>
      </MemoryRouter>,
    )
    expect(screen.getByText('郑州市人民政府469.7KW光伏项目')).toBeTruthy()
  })

  it('CaseDetail 不存在的 id 优雅降级不崩', () => {
    render(
      <MemoryRouter initialEntries={['/cases/nope']}>
        <Routes>
          <Route path="/cases/:id" element={<CaseDetail />} />
        </Routes>
      </MemoryRouter>,
    )
    expect(screen.getByText('未找到该案例信息。')).toBeTruthy()
  })
})
