import { Link } from 'react-router-dom'
import Container from '../components/common/Container.jsx'
import SectionTitle from '../components/common/SectionTitle.jsx'
import Reveal from '../components/common/Reveal.jsx'
import CaseCard from '../components/cases/CaseCard.jsx'
import useContent from '../hooks/useContent.js'

/**
 * 案例列表：图文卡片列表。
 */
export default function CaseList() {
  const { cases } = useContent()

  return (
    <Container className="py-8">
      <Link to="/" className="text-sm text-gray-400 hover:text-brand-400">
        ← 返回首页
      </Link>
      <SectionTitle className="mt-4">项目案例</SectionTitle>

      <div className="grid grid-cols-1 gap-4">
        {cases.map((c, i) => (
          <Reveal key={c.id} delay={i * 80}>
            <CaseCard caseItem={c} />
          </Reveal>
        ))}
      </div>
    </Container>
  )
}
