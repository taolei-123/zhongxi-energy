import { useParams, Link } from 'react-router-dom'
import Container from '../components/common/Container.jsx'
import Reveal from '../components/common/Reveal.jsx'
import useContent from '../hooks/useContent.js'

/**
 * 资质荣誉详情页：#/honors/:id，大图 + 标题 + 描述段落。
 * 若 id 不存在，优雅降级提示「未找到该资质荣誉信息。」。
 */
export default function HonorDetail() {
  const { id } = useParams()
  const { getHonorById } = useContent()
  const honor = getHonorById(id)

  if (!honor) {
    return (
      <Container className="py-12 text-center">
        <p className="text-gray-300">未找到该资质荣誉信息。</p>
        <Link to="/honors" className="btn-primary mt-6">
          返回资质荣誉
        </Link>
      </Container>
    )
  }

  return (
    <Container className="py-8">
      <Link to="/honors" className="text-sm text-gray-400 hover:text-brand-400">
        ← 返回资质荣誉
      </Link>

      <Reveal className="mt-4">
        <img
          src={honor.image}
          alt={honor.title}
          className="w-full rounded-xl shadow-lg shadow-black/30"
          loading="lazy"
        />
        <h1 className="mt-4 text-2xl font-bold text-white">{honor.title}</h1>
        <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-gray-300">
          {honor.description}
        </p>
      </Reveal>
    </Container>
  )
}
