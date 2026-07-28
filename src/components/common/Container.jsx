/**
 * 居中定宽容器：移动端单列、桌面定宽不崩。
 * 默认 max-w-container（48rem） + 左右内边距。
 */
export default function Container({ children, className = '' }) {
  return <div className={`mx-auto max-w-container px-4 ${className}`}>{children}</div>
}
