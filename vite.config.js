import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// 使用相对路径 base:'./'，保证深链接、子目录、对象存储/静态托管下均不 404
export default defineConfig({
  base: './',
  plugins: [react()],
})
