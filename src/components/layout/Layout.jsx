import { Outlet } from 'react-router-dom'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import Seo from '../common/Seo.jsx'
import useScrollTop from '../../hooks/useScrollTop.js'
import { useTheme } from '../../context/ThemeContext.jsx'

/**
 * 布局外壳：Header + <Outlet/>（页面内容） + Footer
 * 同时注入 SEO（按当前路由写入 title/meta）与滚动复位逻辑。
 */
export default function Layout() {
  useScrollTop()
  const { theme } = useTheme()

  return (
    <div className={`flex min-h-screen flex-col ${theme === 'dark' ? '' : 'theme-light'}`}>
      <Seo />
      <Header />
      <main className="flex-1 pb-16">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
