// ============================================================
// 构建冒烟 / 深链能力测试
// 验证：main.jsx 使用 HashRouter、vite base 相对路径、dist 产物存在且
// 资源引用为相对路径（保证任意静态托管/子目录深链不 404）。
// ============================================================
import { describe, it, expect } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')

const mainJsx = fs.readFileSync(path.join(root, 'src/main.jsx'), 'utf-8')
const viteConfig = fs.readFileSync(path.join(root, 'vite.config.js'), 'utf-8')

describe('构建冒烟 / 深链能力', () => {
  it('main.jsx 使用 HashRouter（深链稳定可转发）', () => {
    expect(mainJsx).toContain('HashRouter')
  })

  it('vite.config.js base 为相对路径（子目录/静态托管不 404）', () => {
    expect(viteConfig).toContain("base: './'")
  })

  it('dist 构建产物存在且资源引用为相对路径', () => {
    const dist = path.join(root, 'dist')
    expect(fs.existsSync(dist)).toBe(true)

    const html = fs.readFileSync(path.join(dist, 'index.html'), 'utf-8')
    // 不应出现绝对路径 /assets/（会导致子目录部署 404）
    expect(html).not.toMatch(/src="\/assets\//)
    expect(html).not.toMatch(/href="\/assets\//)
    // 应出现相对路径 ./assets/
    expect(html).toMatch(/\.\/assets\//)

    const assetsDir = path.join(dist, 'assets')
    const assetFiles = fs.readdirSync(assetsDir)
    expect(assetFiles.some((f) => f.endsWith('.js'))).toBe(true)
    expect(assetFiles.some((f) => f.endsWith('.css'))).toBe(true)
  })
})
