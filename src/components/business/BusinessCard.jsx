import { Link } from 'react-router-dom'
import BusinessIcon from './BusinessIcon.jsx'

/**
 * 业务卡片：独立内联 SVG 图标 + 名称 + 简介，点击进入业务详情。
 */
export default function BusinessCard({ business }) {
  return (
    <Link
      to={`/business/${business.id}`}
      className="card-surface flex min-h-[44px] items-center gap-4 transition hover:ring-brand-500/40"
    >
      <BusinessIcon
        id={business.id}
        fallback={business.icon}
        className="h-10 w-10 flex-none text-brand-400"
      />
      <div>
        <h3 className="text-base font-semibold text-white">{business.name}</h3>
        <p className="mt-0.5 line-clamp-2 text-sm text-gray-400">{business.summary}</p>
      </div>
    </Link>
  )
}
