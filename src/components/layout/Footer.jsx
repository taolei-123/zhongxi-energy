import { Link } from 'react-router-dom'
import useContent from '../../hooks/useContent.js'

/**
 * 底部：渲染公司名/slogan、联系方式（tel:/mailto:/官网链接）、
 * 公众号二维码块与快捷导航。
 */
export default function Footer() {
  const { company, contact, nav } = useContent()

  return (
    <footer className="border-t border-white/5 bg-surface-dark">
      <div className="mx-auto max-w-container px-4 py-8">
        <div className="mb-4">
          <p className="text-base font-semibold text-white">{company.name}</p>
          <p className="mt-1 text-sm text-gray-400">{company.slogan}</p>
        </div>

        <ul className="space-y-2 text-sm text-gray-300">
          <li>
            <a href={`tel:${contact.phone}`} className="inline-flex items-center gap-2 hover:text-brand-400">
              电话：{contact.phone}
            </a>
          </li>
          <li>
            <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-2 hover:text-brand-400">
              邮箱：{contact.email}
            </a>
          </li>
          <li>
            <a
              href={`http://${contact.website}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 hover:text-brand-400"
            >
              网址：{contact.website}
            </a>
          </li>
          <li>
            <span className="inline-flex items-center gap-2">地址：{contact.address}</span>
          </li>
        </ul>

        {/* 公众号二维码块（真实二维码，直接渲染，无需「待替换」角标） */}
        <div className="mt-5 flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-3 backdrop-blur-md">
          <img
            src={contact.wechatQr}
            alt="公众号二维码"
            className="h-20 w-20 flex-none rounded-lg object-cover"
          />
          <div>
            <p className="text-sm font-medium text-white">官方公众号</p>
            <p className="mt-1 text-xs text-gray-400">{contact.wechatNote}</p>
          </div>
        </div>

        <nav className="mt-4 flex flex-wrap gap-3 text-sm text-gray-400">
          {nav.map((item) => (
            <Link key={item.to} to={item.to} className="hover:text-brand-400">
              {item.label}
            </Link>
          ))}
        </nav>

        <p className="mt-6 text-xs text-gray-500">
          © {new Date().getFullYear()} {company.name} · 版权所有
        </p>
      </div>
    </footer>
  )
}
