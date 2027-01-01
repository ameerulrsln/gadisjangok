import { useEffect } from 'react'

/** Adds .is-visible to each .reveal element as it scrolls into view. */
export default function useScrollReveal() {
  useEffect(() => {
    const show = (el) => el.classList.add('is-visible')
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    const observer =
      reduced || typeof IntersectionObserver === 'undefined'
        ? null
        : new IntersectionObserver(
            (entries) =>
              entries.forEach((entry) => {
                if (!entry.isIntersecting) return
                show(entry.target)
                observer.unobserve(entry.target)
              }),
            { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
          )

    const scan = () =>
      document.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => (observer ? observer.observe(el) : show(el)))
    scan()

    // Content from Supabase arrives after the first render and needs revealing too.
    const added = new MutationObserver(scan)
    added.observe(document.getElementById('main') || document.body, { childList: true, subtree: true })
    return () => {
      added.disconnect()
      observer?.disconnect()
    }
  }, [])
}
