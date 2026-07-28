import { Link } from 'react-router-dom'
import Placeholder from '../common/Placeholder.jsx'

/**
 * 案例图文卡片：封面 + 标题 + 简述，点击进入案例详情。
 * 封面为真实素材，隐藏「待替换」角标。
 */
export default function CaseCard({ caseItem }) {
  return (
    <Link
      to={`/cases/${caseItem.id}`}
      className="card-surface block overflow-hidden transition hover:ring-brand-500/40"
    >
      <Placeholder src={caseItem.cover} showLabel={false} className="h-40 w-full" />
      <div className="p-4">
        <h3 className="text-base font-semibold text-white">{caseItem.title}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-gray-400">{caseItem.summary}</p>
      </div>
    </Link>
  )
}
