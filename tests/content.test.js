// ============================================================
// 内容完整性 + useContent 选择器测试
// 验证 content.js 单内容源符合 schema，且选择器按 id 命中正确。
// ============================================================
import { describe, it, expect } from 'vitest'
import content from '../src/data/content.js'
import useContent from '../src/hooks/useContent.js'
import { renderHook } from '@testing-library/react'

// 验收口径（来自 PRD/QA 任务）：4 项主营业务固定 id
const REQUIRED_BUSINESS_IDS = [
  'photovoltaic', // 工商业光伏电站
  'storage', // 储能系统
  'source-grid-load-storage', // 源网荷储
  'vpp', // 虚拟电厂
]

describe('content.js 数据完整性', () => {
  it('company 含 name/slogan/intro/honors/history', () => {
    expect(content.company).toBeDefined()
    expect(typeof content.company.name).toBe('string')
    expect(content.company.name.length).toBeGreaterThan(0)
    expect(typeof content.company.slogan).toBe('string')
    expect(Array.isArray(content.company.intro)).toBe(true)
    expect(content.company.intro.length).toBeGreaterThan(0)
    expect(Array.isArray(content.company.honors)).toBe(true)
    expect(content.company.honors.length).toBeGreaterThan(0)
    expect(Array.isArray(content.company.history)).toBe(true)
    expect(content.company.history.length).toBeGreaterThan(0)
  })

  it('businesses 长度 = 4 且 id 集合恰好为 4 个固定 id', () => {
    expect(content.businesses).toHaveLength(4)
    const ids = content.businesses.map((b) => b.id).sort()
    expect(ids).toEqual([...REQUIRED_BUSINESS_IDS].sort())
  })

  it('每个 business 含 name/icon/summary/heroImage/paragraphs/advantages', () => {
    for (const b of content.businesses) {
      expect(typeof b.name).toBe('string')
      expect(typeof b.icon).toBe('string')
      expect(typeof b.summary).toBe('string')
      expect(typeof b.heroImage).toBe('string')
      expect(Array.isArray(b.paragraphs)).toBe(true)
      expect(Array.isArray(b.advantages)).toBe(true)
    }
  })

  it('cases 长度 >= 1 且 id 形如 c1..c4', () => {
    expect(content.cases.length).toBeGreaterThanOrEqual(1)
    for (const c of content.cases) {
      expect(c.id).toMatch(/^c\d+$/)
    }
  })

  it('contact 含 phone/email/address', () => {
    expect(typeof content.contact.phone).toBe('string')
    expect(content.contact.phone.length).toBeGreaterThan(0)
    expect(typeof content.contact.email).toBe('string')
    expect(content.contact.email.length).toBeGreaterThan(0)
    expect(typeof content.contact.address).toBe('string')
    expect(content.contact.address.length).toBeGreaterThan(0)
  })

  it('nav 长度 = 5', () => {
    expect(content.nav).toHaveLength(5)
    for (const n of content.nav) {
      expect(typeof n.label).toBe('string')
      expect(typeof n.to).toBe('string')
    }
  })

  it('honors 长度 = 8 且每项含 id/title/image/description', () => {
    expect(content.honors).toHaveLength(8)
    for (const h of content.honors) {
      expect(h.id).toMatch(/^h\d+$/)
      expect(typeof h.title).toBe('string')
      expect(typeof h.image).toBe('string')
      expect(h.image.startsWith('/assets/')).toBe(true)
      expect(typeof h.description).toBe('string')
    }
  })
})

describe('useContent 选择器', () => {
  it('四个固定 id 均能命中对应业务', () => {
    const { result } = renderHook(() => useContent())
    for (const id of REQUIRED_BUSINESS_IDS) {
      const b = result.current.getBusinessById(id)
      expect(b).toBeDefined()
      expect(b.id).toBe(id)
    }
  })

  it('getCaseById("c1") 能命中', () => {
    const { result } = renderHook(() => useContent())
    const c = result.current.getCaseById('c1')
    expect(c).toBeDefined()
    expect(c.id).toBe('c1')
  })

  it('传入不存在的 id 返回 undefined 且不抛错', () => {
    const { result } = renderHook(() => useContent())
    expect(() => result.current.getBusinessById('__not_exist__')).not.toThrow()
    expect(result.current.getBusinessById('__not_exist__')).toBeUndefined()
    expect(() => result.current.getCaseById('__not_exist__')).not.toThrow()
    expect(result.current.getCaseById('__not_exist__')).toBeUndefined()
  })

  it('getHonorById("h1") 能命中且返回正确项', () => {
    const { result } = renderHook(() => useContent())
    const h = result.current.getHonorById('h1')
    expect(h).toBeDefined()
    expect(h.id).toBe('h1')
  })

  it('getHonorById 传入不存在的 id 返回 undefined 且不抛错', () => {
    const { result } = renderHook(() => useContent())
    expect(() => result.current.getHonorById('__not_exist__')).not.toThrow()
    expect(result.current.getHonorById('__not_exist__')).toBeUndefined()
  })
})
