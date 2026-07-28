/**
 * 业务内联 SVG 小图标：按 business.id 返回对应的科技感图标。
 * 使用 currentColor（由父级通过 text-brand-* 控制品牌色）+ 描边风格。
 * 若 id 不匹配任何内置图标，回退到兜底图片（content.businesses[].icon）。
 *
 * 设计要点：
 *  - 尺寸由调用方通过 className 控制（约 h-10 w-10）。
 *  - 装饰性图标标记 aria-hidden，避免被读屏重复播报。
 */

const ICONS = {
  // 工商业光伏电站 → 光伏板（带网格的电池板 + 支架）
  photovoltaic: (props) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect x="3" y="4" width="18" height="13" rx="1.5" />
      <path d="M3 9h18M3 13.5h18M9 4v13M15 4v13" />
      <path d="M12 17v3" />
      <path d="M8.5 21h7" />
    </svg>
  ),
  // 储能系统 → 电池（电芯 + 极柱）
  storage: (props) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect x="3" y="7" width="16" height="11" rx="2" />
      <path d="M19 10h2v5h-2" />
      <path d="M7 10v4M10.5 10v4M14 10v4" />
    </svg>
  ),
  // 源网荷储 → 电网 / 网络节点（源-网-荷-储 四节点互联）
  'source-grid-load-storage': (props) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <circle cx="5" cy="6" r="2" />
      <circle cx="19" cy="6" r="2" />
      <circle cx="12" cy="18" r="2.2" />
      <path d="M6.6 7.4 10.6 16M17.4 7.4 13.4 16M7 6h10" />
    </svg>
  ),
  // 虚拟电厂 → 节点集群（中心枢纽聚合分散资源）
  vpp: (props) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <circle cx="12" cy="12" r="2.4" />
      <circle cx="5" cy="6" r="1.8" />
      <circle cx="19" cy="6" r="1.8" />
      <circle cx="5" cy="18" r="1.8" />
      <circle cx="19" cy="18" r="1.8" />
      <path d="M6.4 6.8 10.2 10.6M17.6 6.8 13.8 10.6M6.4 17.2 10.2 13.4M17.6 17.2 13.8 13.4" />
    </svg>
  ),
}

/**
 * @param {string} id 业务 id（photovoltaic/storage/source-grid-load-storage/vpp）
 * @param {string} [fallback] 兜底图片路径（content.businesses[].icon）
 * @param {string} [className] 图标尺寸/颜色样式，默认 h-10 w-10
 */
export default function BusinessIcon({ id, fallback, className = 'h-10 w-10', ...rest }) {
  const Icon = ICONS[id]
  if (Icon) {
    return <Icon className={className} aria-hidden="true" {...rest} />
  }
  // 未匹配到内置图标时回退到占位图
  return (
    <img
      src={fallback}
      alt=""
      className={`${className} rounded-lg object-cover`}
      loading="lazy"
      {...rest}
    />
  )
}
