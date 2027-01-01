import { useEffect, useState } from 'react'

export default function Nav({ links }) {
  const [hidden, setHidden] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    let last = window.scrollY
    function onScroll() {
      const cur = window.scrollY
      setHidden(cur > 160 && cur > last)
      last = cur
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll while the mobile menu is open, and close on Escape.
  useEffect(() => {
    if (!menuOpen) return
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  const close = () => setMenuOpen(false)

  return (
    <header className={`site-nav ${hidden && !menuOpen ? 'is-hidden' : ''}`.trim()}>
      <a href="#home" className="nav-logo" onClick={close}>
        <img src="/gadisjangok.PNG" alt="Gadis Jangok, back to top" width="936" height="452" />
      </a>
      <nav className="nav-links" aria-label="Main">
        {links.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
      </nav>
      <a href="#contact" className="btn btn-main nav-cta">Say hi</a>
      <button
        type="button"
        className={`nav-toggle ${menuOpen ? 'open' : ''}`.trim()}
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
        aria-controls="mobile-menu"
        onClick={() => setMenuOpen((o) => !o)}
      >
        <span></span>
        <span></span>
      </button>
      <nav id="mobile-menu" className="mobile-menu" aria-label="Mobile" hidden={!menuOpen}>
        {links.map((l) => <a key={l.href} href={l.href} onClick={close}>{l.label}</a>)}
        <a href="#contact" onClick={close}>Say hi</a>
      </nav>
    </header>
  )
}
