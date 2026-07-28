import { useMemo } from 'react'
import content from '../data/content.js'

/**
 * 读取唯一内容源 content.js，并提供按 id 的选择器。
 * @returns {{
 *   company: object,
 *   businesses: Array<object>,
 *   cases: Array<object>,
 *   contact: object,
 *   nav: Array<object>,
 *   getBusinessById: (id: string) => object | undefined,
 *   getCaseById: (id: string) => object | undefined,
 *   getHonorById: (id: string) => object | undefined
 * }}
 */
export default function useContent() {
  const data = useMemo(() => content, [])

  return {
    ...data,
    getBusinessById: (id) => data.businesses.find((b) => b.id === id),
    getCaseById: (id) => data.cases.find((c) => c.id === id),
    getHonorById: (id) => data.honors?.find((h) => h.id === id),
  }
}
