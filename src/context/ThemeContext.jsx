import { createContext, useContext, useState, useMemo } from 'react'

// 主题上下文（P2 预留接口，本期默认深主题）
// 深主题样式由 index.css 的 .dark / :root 变量驱动；浅主题由 .theme-light 变量驱动。
const ThemeContext = createContext(null)

/**
 * 主题提供者，包裹整个应用。
 */
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('dark') // 默认深主题
  const toggle = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))

  const value = useMemo(() => ({ theme, toggle, setTheme }), [theme])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

/**
 * 读取主题状态。未在 Provider 内使用时提供安全默认值，避免崩溃。
 */
export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) {
    return { theme: 'dark', toggle: () => {}, setTheme: () => {} }
  }
  return ctx
}

export default ThemeContext
