/**
 * 通用卡片：渐变/圆角/阴影（样式由 index.css 的 .card-surface 提供）。
 * 支持 as 指定渲染标签（默认 div）。
 */
export default function Card({ children, className = '', as: Tag = 'div' }) {
  return <Tag className={`card-surface ${className}`}>{children}</Tag>
}
