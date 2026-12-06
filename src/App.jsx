import './index.css'
import { useState } from 'react'

// Context providers
import { ThemeProvider } from './context/ThemeContext'
import { ModalProvider } from './context/ModalContext'

// Global hooks
import { Routes, Route } from 'react-router-dom'
import { useReveal } from './hooks/useReveal'
import { useKeyboardNav } from './hooks/useKeyboardNav'
import { useModalContext } from './context/ModalContext'

// UI chrome
import Cursor from './components/ui/Cursor'
import ScrollProgress from './components/ui/ScrollProgress'
import GoTop from './components/ui/GoTop'
import KeyHint from './components/ui/KeyHint'
import Modal from './components/ui/Modal'
import LoadingScreen from './components/ui/LoadingScreen'
import Background from './components/ui/Background'
import StarsCanvas from './components/3d/Stars'

// Layout
import Nav from './components/layout/Nav'
import Footer from './components/layout/Footer'

// Sections
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Skills from './components/sections/Skills'
import Projects from './components/sections/Projects'
import Experience from './components/sections/Experience'
import Credentials from './components/sections/Credentials'
import Activity from './components/sections/Activity'
import Hobbies from './components/sections/Hobbies'
import Resume from './components/sections/Resume'
import Contact from './components/sections/Contact'
import NotFound from './components/sections/NotFound'

// Legal Pages
import PrivacyPolicy from './components/legal/PrivacyPolicy'
import TermsAndConditions from './components/legal/TermsAndConditions'

// Modal ids that need to be rendered
import { MODAL_DATA } from './data/modalData'

/* ─────────────────────────────────────────────────────────
   Inner shell — has access to all context values
───────────────────────────────────────────────────────── */
function PortfolioShell() {
  const { openModalId, closeModal } = useModalContext()
  const [loading, setLoading] = useState(true)

  // Global scroll-reveal for .rev elements
  useReveal()

  // j/k keyboard navigation + ESC modal close
  useKeyboardNav(openModalId, closeModal)

  return (
    <>
      {/* ── Global chrome ── */}
      {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
      <Background />
      <StarsCanvas />
      <ScrollProgress />
      <Cursor />
      <KeyHint />
      <GoTop />

      {/* ── Navigation ── */}
      <Nav />

      {/* ── Page sections ── */}
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Credentials />
        <Activity />
        <Hobbies />
        <Resume />
        <Contact />
      </main>

      {/* ── Footer ── */}
      <Footer />

      {/* ── Case study modals ── */}
      {Object.keys(MODAL_DATA).map(id => (
        <Modal key={id} id={id} />
      ))}
    </>
  )
}

/* ─────────────────────────────────────────────────────────
   Root — wraps everything in context providers
───────────────────────────────────────────────────────── */
export default function App() {
  return (
    <ThemeProvider>
      <ModalProvider>
        <Routes>
          <Route path="/" element={<PortfolioShell />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsAndConditions />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </ModalProvider>
    </ThemeProvider>
  )
}
