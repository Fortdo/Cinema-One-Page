import { useState, type FormEvent } from 'react'

// Set VITE_FORMSPREE_ENDPOINT in .env to your Formspree form URL
// (e.g. https://formspree.io/f/xxxxxxxx). See .env.example.
const FORM_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type Status = 'idle' | 'sending' | 'ok' | 'error' | 'invalid'

// Notes shown below the field (custom, themed — replaces the browser's
// native "Please fill out this field" validation bubble).
const NOTE: Partial<Record<Status, string>> = {
  invalid: 'Please enter a valid email address.',
  error: 'Something went wrong — please try again.',
  ok: 'Thanks — we’ll be in touch.',
}

function Hero() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<Status>('idle')

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const value = email.trim()
    // client-side email check → show our own themed note instead of the native popup
    if (!EMAIL_RE.test(value)) {
      setStatus('invalid')
      return
    }

    // No endpoint configured yet: succeed optimistically so the UI still works.
    if (!FORM_ENDPOINT) {
      setStatus('ok')
      setEmail('')
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: value }),
      })
      if (!res.ok) throw new Error(String(res.status))
      setStatus('ok')
      setEmail('')
    } catch {
      setStatus('error')
    }
  }

  return (
    <header className="hero">
      <video
        className="hero-video"
        muted
        autoPlay
        loop
        playsInline
        preload="auto"
        poster="/ss.jpg"
        src="/ss.mp4"
        aria-hidden="true"
      />
      <div className="hero-veil" aria-hidden="true" />
      <div className="hero-inner">
        <div className="slate">SCENE 01 · TAKE 01 · ROLL</div>
        <h1>
          <span className="word">
            <span>STORIES</span>
          </span>
          <span className="word">
            <span>
              CROSS <span className="cross">borders</span>
            </span>
          </span>
        </h1>
        <p className="hero-tag">
          Bringing <b>quality films from Asia</b> and around the world to Thai audiences — curated
          for every story worth crossing a border.
        </p>
        <p className="hero-th">
          นำภาพยนตร์เอเชียคุณภาพมาสู่ผู้ชมชาวไทย · เพราะหนังทุกเรื่องมีเรื่องเล่าที่ควรข้ามพรมแดน
        </p>
        <form
          className={`capture glass${status === 'invalid' ? ' invalid' : ''}`}
          onSubmit={onSubmit}
          noValidate
        >
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
              if (status !== 'idle' && status !== 'sending') setStatus('idle')
            }}
            placeholder={status === 'sending' ? 'Sending…' : 'Enter your email to explore partnership'}
            aria-label="Email"
            aria-invalid={status === 'invalid'}
            disabled={status === 'sending'}
          />
          <button type="submit" aria-label="Submit" disabled={status === 'sending'}>
            →
          </button>
        </form>
        {NOTE[status] && (
          <p
            className={`capture-note ${status === 'ok' ? 'ok' : 'err'}`}
            role="status"
            aria-live="polite"
          >
            {NOTE[status]}
          </p>
        )}
        <div className="hero-cta">
          <a href="#partner" className="btn btn-gold">
            <span>Partner with us</span>
          </a>
          <a href="#about" className="btn btn-ghost">
            Company profile ↓
          </a>
        </div>
      </div>
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          <span>Japanese</span><span>Korean</span><span>Chinese</span><span>Independent</span>
          <span>Original</span><span>Curated</span><span>Cross-border</span>
          <span>Japanese</span><span>Korean</span><span>Chinese</span><span>Independent</span>
          <span>Original</span><span>Curated</span><span>Cross-border</span>
        </div>
      </div>
    </header>
  )
}

export default Hero
