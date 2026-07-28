import { Link } from 'react-router-dom'

/**
 * 移动端下拉菜单：在 Header 正下方展开，不再从左侧滑出。
 */
export default function MobileMenu({ open, nav, onClose, currentPath }) {
  return (
    <div
      className={`absolute left-0 right-0 top-full z-50 sm:hidden transition-all duration-300 ${
        open ? 'pointer-events-auto opacity-100 translate-y-0' : 'pointer-events-none opacity-0 -translate-y-2'
      }`}
      aria-hidden={!open}
    >
      <nav className="mx-2 mt-1 flex flex-col gap-1 rounded-xl border border-white/10 bg-surface-dark/95 p-2 shadow-2xl backdrop-blur">
        {nav.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            onClick={onClose}
            className={`flex min-h-[44px] items-center rounded-lg px-3 text-base transition ${
              currentPath === item.to
                ? 'bg-brand-gradient text-white'
                : 'text-gray-200 hover:bg-white/5'
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  )
}
