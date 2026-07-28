import useContent from '../../hooks/useContent.js'

/**
 * 品牌 Logo：读取 content.company.logoPath 渲染真实品牌图。
 * 保持响应式尺寸，移动端 header 友好（默认 h-8，宽度自适应，避免压扁）。
 */
export default function Logo({ className = 'h-5 w-auto' }) {
  const { company } = useContent()
  return (
    <img
      src={company.logoPath}
      alt="中熙能源"
      className={`${className} object-contain`}
    />
  )
}
