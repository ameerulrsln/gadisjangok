import { useEffect, useRef, useState } from 'react'
import { galleryItems } from '../data/gallery.js'
import { social } from '../data/site.js'
import SmartImage from './SmartImage.jsx'
import { useTable } from '../hooks/useContent.js'

const ROTATION = ['cloth', 'crochet', 'spread', 'makers', 'jar']

export default function Gallery() {
  const dbItems = useTable('gallery_items', { fallback: null })
  const items =
    Array.isArray(dbItems) && dbItems.length && dbItems[0].image_url !== undefined
      ? dbItems.map((g, i) => ({
          img: g.image_url,
          alt: g.image_alt,
          modifier: g.modifier || '',
          art: ROTATION[i % ROTATION.length],
        }))
      : galleryItems
  const [openIndex, setOpenIndex] = useState(null)
  const isOpen = openIndex !== null
  const opener = useRef(null)
  const box = useRef(null)
  const closeBtn = useRef(null)

  const close = () => setOpenIndex(null)
  const prev = () => setOpenIndex((i) => (i + items.length - 1) % items.length)
  const next = () => setOpenIndex((i) => (i + 1) % items.length)

  // Keyboard controls and focus while the viewer is open.
  useEffect(() => {
    if (!isOpen) return
    function onKey(e) {
      if (e.key === 'Escape') close()
      else if (e.key === 'ArrowLeft') prev()
      else if (e.key === 'ArrowRight') next()
      else if (e.key === 'Tab') {
        // Keep Tab inside the viewer while it is open.
        const btns = [...box.current.querySelectorAll('button')]
        const at = btns.indexOf(document.activeElement)
        e.preventDefault()
        btns[(at + (e.shiftKey ? btns.length - 1 : 1)) % btns.length].focus()
      }
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    closeBtn.current?.focus()
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      opener.current?.focus()
    }
  }, [isOpen])

  const active = isOpen ? items[openIndex] : null

  return (
    <section id="gallery" className="gallery">
      <div className="container">
        <div className="gallery-head reveal">
          <div>
            <h2 className="title">A glimpse of <em>the magic</em></h2>
            <p className="lead">Photos from every session go up on our Instagram first.</p>
          </div>
          <a href={social.instagram} target="_blank" rel="noreferrer" className="btn btn-paper">
            Follow on Instagram
          </a>
        </div>
        <div className="gallery-grid">
          {items.map((g, i) => (
            <button
              type="button"
              className={`g-item reveal ${g.modifier}`.trim()}
              key={i}
              aria-label={`Open picture ${i + 1}: ${g.alt || 'gallery picture'}`}
              onClick={(e) => {
                opener.current = e.currentTarget
                setOpenIndex(i)
              }}
            >
              <SmartImage src={g.img} alt={g.alt || ''} art={g.art} />
            </button>
          ))}
        </div>
      </div>

      {active && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Gallery viewer" ref={box} onClick={close}>
          <div className="lightbox-stage" onClick={(e) => e.stopPropagation()}>
            <SmartImage src={active.img} alt={active.alt || ''} art={active.art} />
          </div>
          <div className="lightbox-bar" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="btn btn-paper" onClick={prev}>Previous</button>
            <button type="button" className="btn btn-main" onClick={close} ref={closeBtn}>Close</button>
            <button type="button" className="btn btn-paper" onClick={next}>Next</button>
          </div>
        </div>
      )}
    </section>
  )
}
