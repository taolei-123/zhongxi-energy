import { Link } from 'react-router-dom'
import Container from '../components/common/Container.jsx'
import SectionTitle from '../components/common/SectionTitle.jsx'
import Reveal from '../components/common/Reveal.jsx'
import BusinessCard from '../components/business/BusinessCard.jsx'
import CaseCard from '../components/cases/CaseCard.jsx'
import Placeholder from '../components/common/Placeholder.jsx'
import useContent from '../hooks/useContent.js'

/**
 * 首页：Banner + 主营业务入口 + 项目案例预览 + 快速导航 + 底部信息条。
 */
export default function Home() {
  const { company, businesses, cases, honors } = useContent()

  return (
    <div>
      {/* Banner */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-brand-gradient opacity-10" />
        <div className="hero-bg" aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" />
        <Container className="relative py-12 sm:py-16">
          <Reveal>
            <p className="text-sm font-medium text-brand-300">{company.brief}</p>
            <h1 className="mt-2 text-2xl font-bold leading-tight text-gradient text-glow sm:text-4xl">
              {company.name}
            </h1>
            <p className="mt-3 text-lg font-semibold text-gradient sm:text-xl">{company.slogan}</p>
            <Link to="/about" className="btn-primary mt-6">
              关于我们
            </Link>
          </Reveal>
        </Container>
      </section>

      {/* 主营业务入口 */}
      <Container className="py-8">
        <SectionTitle>主营业务</SectionTitle>
        <div className="grid grid-cols-1 gap-4">
          {businesses.map((b, i) => (
            <Reveal key={b.id} delay={i * 80}>
              <BusinessCard business={b} />
            </Reveal>
          ))}
        </div>
      </Container>

      {/* 项目案例预览（置于主营业务版块正下方） */}
      <Container className="py-8">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="bg-brand-gradient bg-clip-text text-xl font-bold text-transparent text-glow sm:text-2xl">
            项目案例
          </h2>
          <Link to="/cases" className="text-sm font-medium text-brand-400 hover:text-brand-300">
            查看更多 →
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {cases.slice(0, 3).map((c, i) => (
            <Reveal key={c.id} delay={i * 80}>
              <CaseCard caseItem={c} />
            </Reveal>
          ))}
        </div>
      </Container>

      {/* 资质荣誉预览（置于「项目案例」版块之后、「关于我们」版块之前） */}
      <Container className="py-8">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="bg-brand-gradient bg-clip-text text-xl font-bold text-transparent text-glow sm:text-2xl">
            资质荣誉
          </h2>
          <Link to="/honors" className="text-sm font-medium text-brand-400 hover:text-brand-300">
            查看更多 →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {honors.slice(0, 4).map((h, i) => (
            <Reveal key={h.id} delay={i * 60}>
              <Link
                to={`/honors/${h.id}`}
                className="card-surface block overflow-hidden transition hover:ring-brand-500/40"
              >
                <Placeholder src={h.image} showLabel={false} className="h-28 w-full sm:h-32" />
                <div className="p-3">
                  <h3 className="text-center text-xs font-semibold text-white sm:text-sm">{h.title}</h3>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>

      {/* 公司简介（替换原「联系我们」版块） */}
      <Container className="py-8">
        <SectionTitle>关于我们</SectionTitle>
        <Reveal className="card-surface">
          <div className="space-y-3">
            {company.intro.map((p, i) => (
              <p key={i} className="text-sm leading-relaxed text-gray-300">
                {p}
              </p>
            ))}
          </div>
        <Link to="/contact" className="btn-primary mt-5">
          联系我们
        </Link>
      </Reveal>
      </Container>
    </div>
  )
}
