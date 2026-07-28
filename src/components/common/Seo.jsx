import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import routes from '../../router/routes.js'
import site from '../../config/site.js'
import content from '../../data/content.js'

/**
 * 根据当前路由匹配 routes.js 元信息，写入 document.title / meta / og。
 *
 * OG 标签策略：优先取 routes.js meta 中的 og 字段；若路由未配置，则回退到
 * content.js 的动态值（company / contact），保证 OG 内容统一来自单一内容源、
 * 不硬编码，便于运营在 content.js 一处修改全站生效。
 */
function matchRoute(pathname, routeList) {
  if (pathname === '/') {
    return routeList.find((r) => r.path === '/') || null
  }
  const segments = pathname.split('/').filter(Boolean)
  return (
    routeList.find((r) => {
      const rSeg = r.path.split('/').filter(Boolean)
      if (rSeg.length !== segments.length) return false
      return rSeg.every((seg, i) => seg.startsWith(':') || seg === segments[i])
    }) || null
  )
}

export default function Seo() {
  const { pathname } = useLocation()
  const route = matchRoute(pathname, routes)

  useEffect(() => {
    const title = route?.title || site.defaultTitle
    document.title = title

    const description = route?.meta?.description || site.defaultDescription
    let metaDesc = document.querySelector('meta[name="description"]')
    if (!metaDesc) {
      metaDesc = document.createElement('meta')
      metaDesc.setAttribute('name', 'description')
      document.head.appendChild(metaDesc)
    }
    metaDesc.setAttribute('content', description)

    // OG 标签：优先 routes meta，回退到 content.js 动态值（不硬编码）
    const { company, contact } = content
    const ogFields = [
      ['og:type', 'website'],
  ['og:title', route?.meta?.ogTitle || company.name],
  ['og:description', route?.meta?.ogDescription || company.brief],
      ['og:image', route?.meta?.ogImage || `${window.location.origin}${window.location.pathname.replace(/\/[^/]*$/, '')}/assets/og-cover.jpg`],
      ['og:url', `${window.location.origin}${pathname}`],
      ['wechat-business', 'true'],
    ]
    ogFields.forEach(([property, value]) => {
      if (!value) return
      let tag = document.querySelector(`meta[property="${property}"]`)
      if (!tag) {
        tag = document.createElement('meta')
        tag.setAttribute('property', property)
        document.head.appendChild(tag)
      }
      tag.setAttribute('content', value)
    })
  }, [route])

  return null
}
