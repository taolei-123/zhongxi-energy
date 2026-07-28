import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import BusinessList from './pages/BusinessList.jsx'
import BusinessDetail from './pages/BusinessDetail.jsx'
import CaseList from './pages/CaseList.jsx'
import CaseDetail from './pages/CaseDetail.jsx'
import Contact from './pages/Contact.jsx'
import HonorsList from './pages/HonorsList.jsx'
import HonorDetail from './pages/HonorDetail.jsx'

// App.jsx 只负责路由装配（element 指向真实页面组件）；
// 路由的 title/meta 元信息统一由 src/router/routes.js 维护，Layout 内 <Seo/> 按 useLocation 查表写入。
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/business" element={<BusinessList />} />
        <Route path="/business/:id" element={<BusinessDetail />} />
        <Route path="/cases" element={<CaseList />} />
        <Route path="/cases/:id" element={<CaseDetail />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/honors" element={<HonorsList />} />
        <Route path="/honors/:id" element={<HonorDetail />} />
      </Route>
    </Routes>
  )
}
