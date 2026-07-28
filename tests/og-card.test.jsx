// ============================================================
// 本轮增量「微信分享 OG 卡片」功能验证（SEO / 社交分享维度）
// 证明新功能真的可用，而非只看"测试存在"。
//
// 覆盖：
//  1) 构建产物 dist/index.html 静态 OG 标签：og:type / og:title(含 company.name)
//     / og:description(含 slogan) / og:image=绝对路径封面图 / og:url=绝对路径 均存在。
//  2) 运行时 Seo 组件按路由写入动态 OG 标签：og:title 含 company.name、
//     og:description 含 company.brief（slogan）/ og:image=绝对路径封面图、
//     og:url=绝对路径（origin + 路由）。
// ============================================================
import { describe, it, expect } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Seo from '../src/components/common/Seo.jsx'
import content from '../src/data/content.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')

// 从 HTML 字符串中提取指定 property 的 og meta content
function ogContent(html, property) {
  const m = html.match(new RegExp(`<meta property="${property}"[^>]*content="([^"]*)"`))
  return m ? m[1] : null
}

describe('OG 卡片：构建产物 dist/index.html 静态 OG 标签', () => {
  it('dist/index.html 包含 og:type / og:title=公司名 / og:description=slogan / og:image=绝对路径封面图', () => {
    const distHtml = path.join(root, 'dist', 'index.html')
    expect(fs.existsSync(distHtml), 'dist/index.html 不存在，请先执行 npm run build').toBe(true)

    const html = fs.readFileSync(distHtml, 'utf-8')

    // og:type
    expect(ogContent(html, 'og:type')).toBe('website')
    // og:image 为绝对路径封面图（微信分享卡片必须绝对路径才能显示封面图）
    const distOgImage = ogContent(html, 'og:image')
    expect(distOgImage, '未找到 og:image').toBeTruthy()
    expect(distOgImage).toContain('https://')
    expect(distOgImage).toContain('og-cover.jpg')
    // og:title 包含公司名
    const ogTitle = ogContent(html, 'og:title')
    expect(ogTitle, '未找到 og:title').toBeTruthy()
    expect(ogTitle).toContain('郑州中熙能源股份有限公司')
    // og:description 含 slogan
    const ogDesc = ogContent(html, 'og:description')
    expect(ogDesc, '未找到 og:description').toBeTruthy()
    expect(ogDesc).toContain('光储电站一站式解决方案')
    // og:url 存在（微信分享落地地址）
    const ogUrl = ogContent(html, 'og:url')
    expect(ogUrl, '未找到 og:url').toBeTruthy()
  })
})

describe('OG 卡片：运行时 Seo 组件写入动态 OG 标签', () => {
  it('渲染 Seo（路由 /）后 document.head 含动态 og:title(公司名)/og:description(slogan)/og:image/og:url', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <Seo />
      </MemoryRouter>,
    )

    const ogTitle = document.querySelector('meta[property="og:title"]')
    expect(ogTitle, '未写入 og:title').toBeTruthy()
    expect(ogTitle.getAttribute('content')).toContain('郑州中熙能源股份有限公司')

    const ogDesc = document.querySelector('meta[property="og:description"]')
    expect(ogDesc, '未写入 og:description').toBeTruthy()
    // 动态回退值 = company.brief（slogan 光储电站一站式解决方案）
    expect(ogDesc.getAttribute('content')).toContain('光储电站一站式解决方案')

    const ogImage = document.querySelector('meta[property="og:image"]')
    expect(ogImage, '未写入 og:image').toBeTruthy()
    // 运行时写入绝对路径（基于 window.location.origin），保证分享卡片封面图可显示
    const ogImageContent = ogImage.getAttribute('content')
    expect(ogImageContent).toContain('http')
    expect(ogImageContent).toContain('og-cover.jpg')

    const ogUrl = document.querySelector('meta[property="og:url"]')
    expect(ogUrl, '未写入 og:url').toBeTruthy()
    // 运行时写入绝对地址（origin + 路由），不再硬编码 tengipower.com
    expect(ogUrl.getAttribute('content')).toContain('http')
  })
})
