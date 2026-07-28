// 站点级常量（与业务文案解耦，供组件/SEO/Tailwind 复用）
const site = {
  name: '郑州中熙能源股份有限公司',
  // 默认 SEO（路由未配置时回退）
  defaultTitle: '郑州中熙能源股份有限公司 | 光伏 · 储能 · 源网荷储 · 虚拟电厂',
  defaultDescription:
    '郑州中熙能源股份有限公司是专注于工商业光伏、储能、源网荷储与虚拟电厂的综合能源服务商，提供一体化能源解决方案。',
  // 品牌渐变起止色（与 tailwind.config.js 中 brand 对齐）
  brand: {
    gradientFrom: '#22d3ee',
    gradientTo: '#0369a1',
  },
  // 容器最大宽度（与 tailwind maxWidth.container 对齐）
  containerMaxWidth: '48rem',
  // 统一占位图（放置于 public/assets，以相对路径引用，兼容子路径部署）
  placeholder: './assets/placeholder.svg',
}

export default site
