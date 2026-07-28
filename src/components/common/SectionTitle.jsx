/**
 * 区块标题（品牌渐变文字 + 轻微 glow）。
 */
export default function SectionTitle({ children, subtitle, className = '' }) {
  return (
    <div className={`mb-6 ${className}`}>
      <h2 className="bg-brand-gradient bg-clip-text text-xl font-bold text-transparent text-glow sm:text-2xl">
        {children}
      </h2>
      {subtitle ? <p className="mt-1 text-sm text-gray-400">{subtitle}</p> : null}
    </div>
  )
}
