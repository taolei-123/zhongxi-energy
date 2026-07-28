import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Logo from '../common/Logo.jsx'
import MobileMenu from './MobileMenu.jsx'
import useContent from '../../hooks/useContent.js'

/**
 * 顶部导航：桌面横排菜单 + 移动端汉堡按钮（点击在 Header 正下方展开 MobileMenu 下拉）。
 */
export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { nav } = useContent()
  const { pathname } = useLocation()

  return (
    <header className="sticky top-0 z-40 relative border-b border-white/5 bg-surface-dark/90 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-container items-center justify-between px-4">
        <Link to="/" className="flex items-center" onClick={() => setMenuOpen(false)}>
          <Logo className="h-5 w-auto" />
        </Link>

        {/* 桌面菜单 */}
        <nav className="hidden items-center gap-1 sm:flex">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`rounded-full px-3 py-2 text-sm transition ${
                pathname === item.to
                  ? 'bg-brand-gradient text-white'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* 移动端汉堡（点击区 >=44px） */}
        <button
          type="button"
          aria-label="打开菜单"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
          className="flex h-11 w-11 items-center justify-center rounded-lg text-white sm:hidden"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      <MobileMenu open={menuOpen} nav={nav} onClose={() => setMenuOpen(false)} currentPath={pathname} />
    </header>
  )
}
