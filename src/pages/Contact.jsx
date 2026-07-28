import Container from '../components/common/Container.jsx'
import SectionTitle from '../components/common/SectionTitle.jsx'
import Card from '../components/common/Card.jsx'
import Reveal from '../components/common/Reveal.jsx'
import useContent from '../hooks/useContent.js'

/**
 * 联系我们：公司信息 + tel:/mailto: 链接 + 地址 + 真实高德地图（iframe 嵌入）。
 */
export default function Contact() {
  const { company, contact } = useContent()

  return (
    <Container className="py-8">
      <SectionTitle>联系我们</SectionTitle>

      <div className="space-y-4">
        <Reveal>
          <Card>
            <p className="text-sm text-gray-400">公司名称</p>
            <p className="mt-1 text-base font-medium text-white">{company.name}</p>
          </Card>
        </Reveal>

        <Reveal>
          <Card>
            <p className="text-sm text-gray-400">联系电话</p>
            <a href={`tel:${contact.phone}`} className="mt-1 block text-base font-medium text-brand-400">
              {contact.phone}
            </a>
          </Card>
        </Reveal>

        <Reveal>
          <Card>
            <p className="text-sm text-gray-400">电子邮箱</p>
            <a href={`mailto:${contact.email}`} className="mt-1 block text-base font-medium text-brand-400">
              {contact.email}
            </a>
          </Card>
        </Reveal>

        <Reveal>
          <Card>
            <p className="text-sm text-gray-400">公司地址</p>
            <p className="mt-1 text-base font-medium text-white">{contact.address}</p>
          </Card>
        </Reveal>
      </div>

      <SectionTitle className="mt-8">位置示意</SectionTitle>
      <Reveal className="overflow-hidden rounded-xl">
        <iframe
          src={`https://uri.amap.com/embed?center=113.574847,34.762626&zoom=14&location=113.574847,34.762626&name=${encodeURIComponent(company.name)}`}
          title={`${company.name} 位置地图`}
          width="100%"
          height="260"
          style={{ border: 0, borderRadius: '0.75rem' }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </Reveal>
    </Container>
  )
}
