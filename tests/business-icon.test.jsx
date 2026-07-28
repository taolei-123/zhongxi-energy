// ============================================================
// 业务图标为内联 SVG（而非仅占位 <img>）验证
// 渲染 <BusinessList/>（含 4 张 BusinessCard，各自用 BusinessIcon），断言：
//  - 渲染出 4 个内联 <svg> 图标（4 项业务各一个）
//  - 图标为装饰性（aria-hidden="true"，证明是 BusinessIcon 内联 SVG 而非兜底 img）
//  - 不存在业务图标的兜底 <img>（4 个 id 均命中内置图标）
// 目的：证明「业务图标改为内联 SVG」新功能真的生效。
// ============================================================
import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import BusinessList from '../src/pages/BusinessList.jsx'

describe('业务图标为内联 SVG', () => {
  it('BusinessList 渲染出 4 个内联 SVG 图标（4 项业务各一）', () => {
    const { container } = render(
      <MemoryRouter>
        <BusinessList />
      </MemoryRouter>,
    )

    const svgs = container.querySelectorAll('svg')
    expect(svgs.length).toBe(4)

    // 图标为装饰性（aria-hidden），证明是 BusinessIcon 内联 SVG
    svgs.forEach((svg) => {
      expect(svg.getAttribute('aria-hidden')).toBe('true')
    })

    // 不应有业务图标兜底的 <img>（4 个 id 均命中内置图标）
    expect(container.querySelectorAll('img')).toHaveLength(0)
  })
})
