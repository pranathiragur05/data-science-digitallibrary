import { useEffect } from 'react'
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom'
import { AppShell } from './components/AppShell'
import { ProgressProvider } from './lib/progress'
import Home from './pages/Home'
import Subjects from './pages/Subjects'
import SubjectDetail from './pages/SubjectDetail'
import Modules from './pages/Modules'
import ModuleReader from './pages/ModuleReader'
import Labs from './pages/Labs'
import LabDetail from './pages/LabDetail'
import Playground from './pages/Playground'
import Skills from './pages/Skills'
import Careers from './pages/Careers'
import IdCard from './pages/IdCard'
import About from './pages/About'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])
  return null
}

export default function App() {
  return (
    <HashRouter>
      <ProgressProvider>
        <ScrollToTop />
        <AppShell>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/subjects" element={<Subjects />} />
            <Route path="/subjects/:slug" element={<SubjectDetail />} />
            <Route path="/modules" element={<Modules />} />
            <Route path="/modules/:id" element={<ModuleReader />} />
            <Route path="/labs" element={<Labs />} />
            <Route path="/labs/:id" element={<LabDetail />} />
            <Route path="/playground" element={<Playground />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/id-card" element={<IdCard />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </AppShell>
      </ProgressProvider>
    </HashRouter>
  )
}
