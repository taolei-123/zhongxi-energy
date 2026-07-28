import site from '../../config/site.js'

/**
 * 占位图组件：渲染统一占位图，可选叠加「待替换」角标。
 * 任何需要占位的视图都应使用本组件，禁止将占位图路径硬编码进页面。
 *
 * 当展示真实素材（如已上线的案例图片、二维码等）时，传 showLabel={false}
 * 隐藏「待替换」角标，避免对真实素材叠加误导性标注。
 *
 * @param {string} [src] 图片路径，默认 site.placeholder
 * @param {string} [label] 角标 / 图片 alt 文字
 * @param {boolean} [showLabel] 是否显示「待替换」角标，默认 true
 * @param {string} [className] 外层容器样式
 */
export default function Placeholder({
  src = site.placeholder,
  label = '待替换',
  showLabel = true,
  className = '',
}) {
  return (
    <div className={`relative overflow-hidden rounded-xl bg-surface-light ${className}`}>
      <img src={src} alt={label} className="h-full w-full object-cover" loading="lazy" />
      {showLabel && (
        <span className="absolute right-2 top-2 rounded bg-black/60 px-2 py-0.5 text-xs text-white">
          {label}
        </span>
      )}
    </div>
  )
}
