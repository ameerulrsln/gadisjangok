import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Workshops from './components/Workshops.jsx'
import About from './components/About.jsx'
import Gallery from './components/Gallery.jsx'
import Events from './components/Events.jsx'
import Reports from './components/Reports.jsx'
import Collab from './components/Collab.jsx'
import ContactUs from './components/ContactUs.jsx'
import Footer from './components/Footer.jsx'
import { collabSlides } from './data/collabs.js'
import { navLinks } from './data/site.js'
import { useTable } from './hooks/useContent.js'
import useScrollReveal from './hooks/useScrollReveal.js'

export default function App() {
  useScrollReveal()

  const rows = useTable('collaborators', { fallback: null })
  const collabs = rows?.length
    ? rows.map((s) => ({ img: s.image_url, alt: s.image_alt || s.title, title: s.title, sub: s.subtitle }))
    : collabSlides
  // No collaborators means no section, so no link to it either.
  const links = collabs.length ? navLinks : navLinks.filter((l) => l.href !== '#collab')

  return (
    <div className="site">
      <a href="#workshops" className="skip-link">Skip to content</a>
      <Nav links={links} />
      <main id="main">
        <Hero />
        <Workshops />
        <About />
        <Gallery />
        <Events />
        <Reports />
        <Collab slides={collabs} />
        <ContactUs />
      </main>
      <Footer links={links} />
    </div>
  )
}
