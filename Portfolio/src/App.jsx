import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { useLang } from './i18n.jsx'
import { profile } from './data/content.js'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import { About, Collection, Contact, Footer, Journey, Skills } from './components/Sections.jsx'
import ProjectPage from './pages/ProjectPage.jsx'

// Scroll to #hash targets on navigation, otherwise back to the top.
function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

function Home() {
  const { t } = useLang()
  useEffect(() => {
    document.title = `${profile.name} · ${t(profile.role)}`
  }, [t])
  return (
    <>
      <Hero />
      <Collection />
      <Journey />
      <Skills />
      <About />
      <Contact />
    </>
  )
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projets/:slug" element={<ProjectPage />} />
          <Route path="*" element={<ProjectPage />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
