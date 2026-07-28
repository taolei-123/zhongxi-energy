import { useEffect, useRef, useState } from 'react'

/**
 * 进场动画触发 Hook（IntersectionObserver，纯原生无依赖）。
 * 元素进入视口时返回 visible=true，配合 .reveal / .reveal-visible 样式实现淡入上移。
 * 不支持 IntersectionObserver 的环境直接视为可见，保证内容始终可显示。
 *
 * @param {IntersectionObserverInit} [options]
 * @returns {{ ref: React.MutableRefObject, visible: boolean }}
 */
export default function useReveal(options = {}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return undefined

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -10% 0px', ...options },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return { ref, visible }
}
