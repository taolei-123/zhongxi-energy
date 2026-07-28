import { Link } from 'react-router-dom'
import Container from '../components/common/Container.jsx'
import SectionTitle from '../components/common/SectionTitle.jsx'
import Reveal from '../components/common/Reveal.jsx'
import Placeholder from '../components/common/Placeholder.jsx'
import useContent from '../hooks/useContent.js'

/**
 * 资质荣誉列表页：图片网格（移动端 2 列、桌面 3-4 列）。
 * 每张卡片为真实资质图 + 标题，点击进入详情 #/honors/:id。
 * 全部用 Reveal 进场动画，卡片沿用 card-surface 玻璃拟态风格。
 */
export default function HonorsList() {
  const { honors } = useContent()

  return (
    <Container className="py-8">
      <Link to="/" className="text-sm text-gray-400 hover:text-brand-400">
        ← 返回首页
      </Link>
      <SectionTitle className="mt-4">资质荣誉</SectionTitle>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {honors.map((h, i) => (
          <Reveal key={h.id} delay={(i % 4) * 60}>
            <Link
              to={`/honors/${h.id}`}
              className="card-surface block overflow-hidden transition hover:ring-brand-500/40"
            >
              <Placeholder src={h.image} showLabel={false} className="h-32 w-full sm:h-36" />
              <div className="p-4">
                <h3 className="text-center text-sm font-semibold text-white">{h.title}</h3>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </Container>
  )
}
