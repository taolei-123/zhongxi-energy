// 路由元信息表（与 App.jsx 的 path 一一对应）
// Layout 内的 <Seo/> 组件会按 useLocation().pathname 查表写入 document.title / meta
// og:* 字段为预留，留空时不渲染、不报错
const routes = [
  {
    path: '/',
    title: '郑州中熙能源股份有限公司',
    meta: {
      description:
        '郑州中熙能源股份有限公司专注于工商业光伏、储能、源网荷储与虚拟电厂的综合能源服务。',
      ogTitle: '',
      ogDescription: '',
      ogImage: '',
    },
  },
  {
    path: '/about',
    title: '公司介绍 | 郑州中熙能源股份有限公司',
    meta: {
      description: '了解郑州中熙能源股份有限公司的发展历程、业务能力与核心数据。',
      ogTitle: '',
      ogDescription: '',
      ogImage: '',
    },
  },
  {
    path: '/business',
    title: '主营业务 | 郑州中熙能源股份有限公司',
    meta: {
      description: '工商业光伏电站、储能系统、源网荷储、虚拟电厂四大主营业务。',
      ogTitle: '',
      ogDescription: '',
      ogImage: '',
    },
  },
  {
    path: '/business/:id',
    title: '业务详情 | 郑州中熙能源股份有限公司',
    meta: {
      description: '中熙能源主营业务详情介绍。',
      ogTitle: '',
      ogDescription: '',
      ogImage: '',
    },
  },
  {
    path: '/cases',
    title: '项目案例 | 郑州中熙能源股份有限公司',
    meta: {
      description: '中熙能源典型光伏、储能与源网荷储项目案例展示。',
      ogTitle: '',
      ogDescription: '',
      ogImage: '',
    },
  },
  {
    path: '/cases/:id',
    title: '案例详情 | 郑州中熙能源股份有限公司',
    meta: {
      description: '中熙能源项目案例详情。',
      ogTitle: '',
      ogDescription: '',
      ogImage: '',
    },
  },
  {
    path: '/contact',
    title: '联系我们 | 郑州中熙能源股份有限公司',
    meta: {
      description: '联系郑州中熙能源股份有限公司，获取光伏、储能、源网荷储与虚拟电厂合作咨询。',
      ogTitle: '',
      ogDescription: '',
      ogImage: '',
    },
  },
  {
    path: '/honors',
    title: '资质荣誉 | 郑州中熙能源股份有限公司',
    meta: {
      description: '郑州中熙能源股份有限公司资质荣誉',
      ogTitle: '',
      ogDescription: '',
      ogImage: '',
    },
  },
  {
    path: '/honors/:id',
    title: '资质荣誉详情 | 郑州中熙能源股份有限公司',
    meta: {
      description: '',
      ogTitle: '',
      ogDescription: '',
      ogImage: '',
    },
  },
]

export default routes
