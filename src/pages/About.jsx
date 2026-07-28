import { Link } from 'react-router-dom'
import Container from '../components/common/Container.jsx'
import SectionTitle from '../components/common/SectionTitle.jsx'
import Card from '../components/common/Card.jsx'
import Reveal from '../components/common/Reveal.jsx'
import useContent from '../hooks/useContent.js'

/**
 * 公司介绍：返回 + 标题 + 简介段落 + 核心数据卡片。
 */
export default function About() {
  const { company } = useContent()

  return (
    <Container className="py-8">
      <Link to="/" className="text-sm text-gray-400 hover:text-brand-400">
        ← 返回首页
      </Link>
      <SectionTitle className="mt-4">{company.name}</SectionTitle>

      <div className="space-y-4">
        {company.intro.map((p, i) => (
          <Reveal key={i} as="p" className="text-sm leading-relaxed text-gray-300">
            {p}
          </Reveal>
        ))}
      </div>

      {company.honors?.length ? (
        <>
          <SectionTitle className="mt-8">荣誉资质</SectionTitle>
          <ul className="space-y-3">
            {company.honors.map((h, i) => (
              <Reveal key={i} as="li" className="flex gap-3 text-sm leading-relaxed text-gray-300">
                <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-400" />
                <span>{h}</span>
              </Reveal>
            ))}
          </ul>
        </>
      ) : null}

      {company.history?.length ? (
        <>
          <SectionTitle className="mt-10">发展历程</SectionTitle>
          <ol className="relative space-y-6 border-l border-white/10 pl-5">
            {company.history.map((item, i) => (
              <Reveal key={i} as="li" className="relative">
                <span className="absolute -left-[26px] top-1 h-3 w-3 rounded-full bg-brand-400" />
                <p className="text-sm font-semibold text-brand-400">{item.year}</p>
                <p className="mt-1 text-sm leading-relaxed text-gray-300">{item.text}</p>
              </Reveal>
            ))}
          </ol>
        </>
      ) : null}
    </Container>
  )
}
