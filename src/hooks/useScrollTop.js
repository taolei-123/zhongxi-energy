import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * 路由切换时将页面滚动复位到顶部，提升内页浏览体验。
 */
export default function useScrollTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
}
