import { useRef, useState } from 'react'
import { SHEET_URL, social } from '../data/site.js'
import { supabase, supabaseReady } from '../lib/supabase.js'
import { Letter } from './art/scenes.jsx'

export default function ContactUs() {
  const [name, setName] = useState('')
  const [msg, setMsg] = useState('')
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | failed
  const nameRef = useRef(null)
  const msgRef = useRef(null)

  async function submit(e) {
    e.preventDefault()
    const trimmedName = name.trim()
    const trimmedMsg = msg.trim()
    const found = {
      ...(trimmedName ? {} : { name: 'Please tell us your name.' }),
      ...(trimmedMsg ? {} : { msg: 'Please write a short message.' }),
    }
    setErrors(found)
    if (found.name) return nameRef.current.focus()
    if (found.msg) return msgRef.current.focus()

    setStatus('sending')
    try {
      if (supabaseReady) {
        // Primary path: save into the contact_messages table.
        const { error } = await supabase
          .from('contact_messages')
          .insert({ name: trimmedName, message: trimmedMsg })
        if (error) throw error
      } else {
        // Legacy path while Supabase isn't configured yet.
        const form = new FormData()
        form.append('name', trimmedName)
        form.append('feedback', trimmedMsg)
        await fetch(SHEET_URL, { method: 'POST', mode: 'no-cors', body: form })
      }
      setName('')
      setMsg('')
      setStatus('sent')
    } catch (err) {
      console.error(err)
      setStatus('failed')
    }
  }

  // Hands the typed message to WhatsApp, so a failed send never loses it.
  const whatsappDraft = `${social.whatsapp}?text=${encodeURIComponent(`Hi, I'm ${name.trim()}. ${msg.trim()}`)}`

  return (
    <section id="contact" className="contact">
      <div className="container contact-grid">
        <div className="contact-side reveal">
          <h2 className="title">Say <em>hello</em></h2>
          <p className="lead">
            Questions, ideas, or just want to say hi? Leave your name and a little note. We read every
            single one.
          </p>
          <Letter />
          <ul className="socials">
            <li><a className="link" href={social.instagram} target="_blank" rel="noreferrer">Instagram</a></li>
            <li><a className="link" href={social.tiktok} target="_blank" rel="noreferrer">TikTok</a></li>
            <li><a className="link" href={social.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a></li>
          </ul>
        </div>

        <form className="cu-form cut reveal" onSubmit={submit} noValidate>
          <label htmlFor="cu-name">Your name</label>
          <input
            id="cu-name"
            ref={nameRef}
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'cu-name-err' : undefined}
          />
          {errors.name && <p className="cu-err" id="cu-name-err">{errors.name}</p>}

          <label htmlFor="cu-msg">Your message</label>
          <textarea
            id="cu-msg"
            ref={msgRef}
            rows="5"
            placeholder="What you loved, what you'd like to see, or just a kind word."
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
            aria-invalid={!!errors.msg}
            aria-describedby={errors.msg ? 'cu-msg-err' : undefined}
          ></textarea>
          {errors.msg && <p className="cu-err" id="cu-msg-err">{errors.msg}</p>}

          <button type="submit" className="btn btn-main" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending your note...' : 'Send your note'}
          </button>

          <div role="status">
            {status === 'sent' && (
              <p className="cu-note">Thank you so much! We got your message and will read it with love.</p>
            )}
            {status === 'failed' && (
              <p className="cu-note cu-note-bad">
                Your note didn't go through. It's still here, so you can try again or{' '}
                <a className="link" href={whatsappDraft} target="_blank" rel="noreferrer">send it on WhatsApp</a>.
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  )
}
