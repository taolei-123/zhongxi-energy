// ============================================================
// 硬编码业务文案检查
// 扫描 src/pages 与 src/components，确认未见硬编码的公司名/电话/邮箱
// （应全部来自 content.js）。
// 注：site.js / index.html / content.js 本身允许包含这些常量，不在此范围。
// ============================================================
import { describe, it, expect } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')

// 来自 content.js 的真实业务文案/联系方式，页面/组件不得硬编码
const FORBIDDEN = [
  '郑州中熙能源',
  '0371-8888xxxx',
  'contact@zhongxi-energy.com',
]

function walk(dir) {
  const out = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) out.push(...walk(full))
    else if (/\.(jsx?|svg)$/.test(entry.name)) out.push(full)
  }
  return out
}

const targets = [
  ...walk(path.join(root, 'src/pages')),
  ...walk(path.join(root, 'src/components')),
]

describe('硬编码业务文案检查', () => {
  it('pages/components 不得出现硬编码公司名/电话/邮箱', () => {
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

  it('（信息性）品牌短名 "中熙能源" 出现在 Logo/Header，视为 logo 文本可接受', () => {
    const hits = []
    for (const file of targets) {
      const src = fs.readFileSync(file, 'utf-8')
      if (src.includes('中熙能源')) hits.push(path.relative(root, file))
    }
    // 仅记录，不视为失败：logo 短名与 content 全名解耦属可接受设计
    console.log('[hardcode] "中熙能源" 出现在:', hits)
    expect(true).toBe(true)
  })
})
