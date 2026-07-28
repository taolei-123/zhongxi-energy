import { Link } from 'react-router-dom'
import Container from '../components/common/Container.jsx'
import SectionTitle from '../components/common/SectionTitle.jsx'
import Reveal from '../components/common/Reveal.jsx'
import BusinessCard from '../components/business/BusinessCard.jsx'
import useContent from '../hooks/useContent.js'

/**
 * 业务列表：4 张业务卡片。
 */
export default function BusinessList() {
  const { businesses } = useContent()

  return (
    <Container className="py-8">
      <Link to="/" className="text-sm text-gray-400 hover:text-brand-400">
        ← 返回首页
      </Link>
      <SectionTitle className="mt-4">主营业务</SectionTitle>

      <div className="grid grid-cols-1 gap-4">
        {businesses.map((b, i) => (
          <Reveal key={b.id} delay={i * 80}>
            <BusinessCard business={b} />
          </Reveal>
        ))}
      </div>
    </Container>
  )
}
