import { useState } from 'react'
import { SCENES, sceneFor } from './art/scenes.jsx'

/**
 * Shows a photo, with an illustrated scene standing in until it loads.
 * If the file is missing the illustration simply stays, so a section looks
 * finished before its photos exist. `art` names a scene in art/scenes.jsx.
 */
export default function SmartImage({ src, alt = '', art }) {
  // Tracked by src, so a changed src gets a fresh attempt.
  const [done, setDone] = useState({ src: null, ok: false })
  const loaded = done.src === src && done.ok
  const failed = !src || (done.src === src && !done.ok)
  const Art = SCENES[art] || SCENES[sceneFor(alt)]

  return (
    <span className="smart-img">
      {!loaded && <Art label={failed ? `Illustration: ${alt}` : undefined} />}
      {!failed && (
        <img
          src={src}
          alt={alt}
          className={loaded ? 'is-loaded' : ''}
          onLoad={() => setDone({ src, ok: true })}
          onError={() => setDone({ src, ok: false })}
        />
      )}
    </span>
  )
}
