// ============================================================
// content 品牌文案验证（本轮增量）
// 断言 content.js：
//  - company.intro 包含「成立于2007年」与「高新技术企业」
//  - contact 已更新为新联系方式（电话/邮箱/网址/地址/公众号二维码）
// 目的：证明文案增量改动落地，且单一内容源保持正确。
// ============================================================
import { describe, it, expect } from 'vitest'
import content from '../src/data/content.js'

describe('content 公司介绍文案', () => {
  it('company.intro 包含「成立于2007年」与「高新技术企业」', () => {
    expect(Array.isArray(content.company.intro)).toBe(true)
    const introText = content.company.intro.join('')
    expect(introText).toContain('成立于2007年')
    expect(introText).toContain('高新技术企业')
  })

  it('contact 已更新为新联系方式（电话/邮箱/网址/地址/公众号）', () => {
    expect(content.contact.phone).toBe('400-189-2080')
    expect(content.contact.email).toBe('info@tengipower.com')
    expect(content.contact.website).toBe('www.tengipower.com')
    expect(content.contact.address).toBe('郑州市高新技术开发区金梭路28号')
    expect(content.contact.wechatQr).toBeTruthy()
    expect(content.contact.wechatNote).toBe('扫码关注官方公众号')
  })
})
