import { useParams, Link } from 'react-router-dom'
import Container from '../components/common/Container.jsx'
import SectionTitle from '../components/common/SectionTitle.jsx'
import Placeholder from '../components/common/Placeholder.jsx'
import Reveal from '../components/common/Reveal.jsx'
import useContent from '../hooks/useContent.js'

/**
 * 案例详情：#/cases/:id，图文混排（blocks）。
 */
export default function CaseDetail() {
  const { id } = useParams()
  const { getCaseById } = useContent()
  const caseItem = getCaseById(id)

  if (!caseItem) {
    return (
      <Container className="py-12 text-center">
        <p className="text-gray-300">未找到该案例信息。</p>
        <Link to="/cases" className="btn-primary mt-6">
          返回案例列表
        </Link>
      </Container>
    )
  }

  return (
    <Container className="py-8">
      <Link to="/cases" className="text-sm text-gray-400 hover:text-brand-400">
        ← 返回案例列表
      </Link>

      <Reveal className="mt-4">
        <h1 className="text-2xl font-bold text-white">{caseItem.title}</h1>
        <p className="mt-2 text-sm text-gray-400">{caseItem.summary}</p>
      </Reveal>

      <Placeholder src={caseItem.cover} showLabel={false} className="mt-4 h-48 w-full" />

      <div className="mt-6 space-y-6">
        {caseItem.blocks.map((block, i) => {
          // 跳过与封面相同的图片块，避免详情页出现重复图
          if (block.type === 'image' && block.value === caseItem.cover) return null
          return (
            <Reveal key={i}>
              {block.type === 'text' ? (
                <p className="text-sm leading-relaxed text-gray-300">{block.value}</p>
              ) : (
                <Placeholder src={block.value} showLabel={false} className="h-48 w-full" />
              )}
            </Reveal>
          )
        })}
      </div>

      {caseItem.images?.some((img) => img !== caseItem.cover) ? (
        <>
          <SectionTitle className="mt-8">项目图片</SectionTitle>
          <div className="grid grid-cols-2 gap-3">
            {caseItem.images
              .filter((img) => img !== caseItem.cover)
              .map((img, i) => (
                <Placeholder key={i} src={img} showLabel={false} className="h-32 w-full" />
              ))}
          </div>
        </>
      ) : null}
    </Container>
  )
}
