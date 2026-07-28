import { useParams, Link } from 'react-router-dom'
import Container from '../components/common/Container.jsx'
import SectionTitle from '../components/common/SectionTitle.jsx'
import Placeholder from '../components/common/Placeholder.jsx'
import Reveal from '../components/common/Reveal.jsx'
import BusinessIcon from '../components/business/BusinessIcon.jsx'
import useContent from '../hooks/useContent.js'

/**
 * 业务详情：#/business/:id，按 id 读取业务并渲染。
 */
export default function BusinessDetail() {
  const { id } = useParams()
  const { getBusinessById } = useContent()
  const business = getBusinessById(id)

  if (!business) {
    return (
      <Container className="py-12 text-center">
        <p className="text-gray-300">未找到该业务信息。</p>
        <Link to="/business" className="btn-primary mt-6">
          返回业务列表
        </Link>
      </Container>
    )
  }

  return (
    <Container className="py-8">
      <Link to="/business" className="text-sm text-gray-400 hover:text-brand-400">
        ← 返回业务列表
      </Link>

      <Reveal className="mt-4">
        <BusinessIcon
          id={business.id}
          fallback={business.icon}
          className="h-14 w-14 text-brand-400"
        />
        <h1 className="mt-3 text-2xl font-bold text-white">{business.name}</h1>
      </Reveal>

      <Placeholder src={business.heroImage} className="mt-4 h-48 w-full" showLabel={false} />

      <div className="mt-6 space-y-4">
        {business.paragraphs.map((p, i) => (
          <Reveal key={i} as="p" className="text-sm leading-relaxed text-gray-300">
            {p}
          </Reveal>
        ))}
      </div>

      <SectionTitle className="mt-8">核心优势</SectionTitle>
      <ul className="space-y-3">
        {business.advantages.map((a, i) => (
          <Reveal key={i} delay={i * 80}>
            <li className="card-surface flex items-start gap-3">
              <span className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-brand-gradient text-xs font-bold text-white">
                {i + 1}
              </span>
              <span className="text-sm text-gray-200">{a}</span>
            </li>
          </Reveal>
        ))}
      </ul>

      <div className="mt-8">
        <Link to="/contact" className="btn-primary">
          咨询合作
        </Link>
      </div>
    </Container>
  )
}
