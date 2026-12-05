import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { About } from './sections/About'
import { DeveloperDashboard } from './sections/DeveloperDashboard'
import { Experience } from './sections/Experience'
import { Home } from './sections/Home'
import { Contact } from './sections/Contact'
import { Projects } from './sections/Projects'
import { Skills } from './sections/Skills'

export default function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Home />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <DeveloperDashboard />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
