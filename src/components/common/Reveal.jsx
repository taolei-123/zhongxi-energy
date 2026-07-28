import useReveal from '../../hooks/useReveal.js'

/**
 * 进场动画包裹组件：进入视口时淡入上移。
 * 内部复用 useReveal（IntersectionObserver），纯 CSS、无第三方依赖。
 *
 * @param {React.ReactNode} children
 * @param {string} [className] 额外样式
 * @param {string} [as] 渲染标签，默认 div
 * @param {number} [delay] 动画延迟（毫秒）
 */
export default function Reveal({ children, className = '', as: Tag = 'div', delay = 0 }) {
  const { ref, visible } = useReveal()

  return (
    <Tag
      ref={ref}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`reveal ${visible ? 'reveal-visible' : ''} ${className}`}
    >
      {children}
    </Tag>
  )
}
