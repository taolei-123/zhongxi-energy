import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

// 独立的 vitest 配置，不影响 vite.config.js（构建用 base:'./'）。
// 测试环境用 jsdom，组件渲染需要。
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    include: ['tests/**/*.test.{js,jsx}'],
  },
})
