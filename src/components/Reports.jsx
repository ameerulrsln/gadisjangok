import SmartImage from './SmartImage.jsx'
import { useTable } from '../hooks/useContent.js'

// Admin-published reports & photo stories. Hidden until posts exist in Supabase.
export default function Reports() {
  const posts = useTable('posts', { orderBy: 'published_at', fallback: null })
  const list = (posts || []).slice(0, 6)

  if (!list.length) return null

  return (
    <section id="reports" className="reports">
      <div className="container">
        <h2 className="title reveal">Fresh from <em>the studio</em></h2>
        <div className="reports-grid">
          {list.map((p) => (
            <article className="report-card cut reveal" key={p.id}>
              {p.image_url && (
                <div className="report-img"><SmartImage src={p.image_url} alt={p.image_alt || p.title} /></div>
              )}
              <div className="report-body">
                {p.published_at && (
                  <time dateTime={p.published_at}>
                    {new Date(p.published_at).toLocaleDateString('en-MY', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </time>
                )}
                <h3>{p.title}</h3>
                {p.body && <p>{p.body}</p>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
