import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { Layout } from '@/components/layout/Layout'
import Home from '@/pages/Home'
import Services from '@/pages/Services'
import Industries from '@/pages/Industries'
import HowWeWork from '@/pages/HowWeWork'
import Platforms from '@/pages/Platforms'
import About from '@/pages/About'
import Contact from '@/pages/Contact'

// Scroll to top on route change, or to the #anchor when one is given
function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
      return
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/how-we-work" element={<HowWeWork />} />
          <Route path="/platforms" element={<Platforms />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          {/* Retired URLs: keep old links working */}
          <Route path="/how-we-build" element={<Navigate to="/how-we-work" replace />} />
          <Route path="/projectmodel" element={<Navigate to="/how-we-work" replace />} />
          {/* Fallback — unknown paths go home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}
