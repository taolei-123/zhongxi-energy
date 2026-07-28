// ============================================================
// Footer 联系方式 + 官网可点击链接 + 公众号二维码块验证
// 渲染 <Footer/>（用 MemoryRouter 包裹，因含 <Link> 导航），断言：
//  - 电话 400-189-2080 生成 tel: 链接
//  - 邮箱 info@tengipower.com 生成 mailto: 链接
//  - 网址 www.tengipower.com 生成可点击 http 链接
//  - 地址 郑州市高新技术开发区金梭路28号 出现
//  - 公众号二维码图片（wechatQr，经 Placeholder 渲染为 img）出现
//  - 文案「扫码关注官方公众号」出现
// 目的：证明 Footer 联系方式与二维码新功能真的可用。
// ============================================================
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Footer from '../src/components/layout/Footer.jsx'

describe('Footer 联系方式与二维码', () => {
  it('电话/邮箱/官网/地址均渲染且为可点击链接', () => {
    const { container } = render(
      <MemoryRouter>
        <Footer />
      </MemoryRouter>,
    )

    // 电话 tel: 链接
    const tel = screen.getByText(/400-189-2080/).closest('a')
    expect(tel).toBeTruthy()
    expect(tel.getAttribute('href')).toBe('tel:400-189-2080')

    // 邮箱 mailto: 链接
    const mail = screen.getByText(/info@tengipower\.com/).closest('a')
    expect(mail).toBeTruthy()
    expect(mail.getAttribute('href')).toBe('mailto:info@tengipower.com')

    // 官网 http 链接（可点击打开）
    const links = screen.getAllByRole('link')
    const webLink = links.find((l) => l.getAttribute('href') === 'http://www.tengipower.com')
    expect(webLink).toBeTruthy()

    // 地址文案出现
    const addr = screen.getByText(/郑州市高新技术开发区金梭路28号/)
    expect(addr).toBeTruthy()
    // 容器确实渲染了地址（非仅文案存在于 JS）
    expect(container.textContent).toContain('郑州市高新技术开发区金梭路28号')
  })

  it('公众号二维码图片与文案「扫码关注官方公众号」出现', () => {
    const { container } = render(
      <MemoryRouter>
        <Footer />
      </MemoryRouter>,
    )
    // 二维码块文案
    expect(screen.getByText('扫码关注官方公众号')).toBeTruthy()
    // 二维码图片（wechatQr 现指向真实二维码图，直接渲染为 <img src="/assets/wechat-qr.jpg">）
    const qrImg = container.querySelector('img[src="/assets/wechat-qr.jpg"]')
    expect(qrImg).toBeTruthy()
  })
})
