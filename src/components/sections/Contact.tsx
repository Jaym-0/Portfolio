import { useState, type FormEvent } from 'react'
import { profile } from '../../data/profile'
import { SectionHeading } from '../ui/SectionHeading'
import { ArrowUpRight, MailIcon } from '../ui/Icons'

type FormStatus = { kind: 'idle' | 'loading' | 'success' | 'error'; message: string }

export function Contact() {
  const [status, setStatus] = useState<FormStatus>({ kind: 'idle', message: '' })

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    if (String(data.get('website') ?? '').trim()) return

    const name = String(data.get('name') ?? '').trim()
    const sender = String(data.get('email') ?? '').trim()
    const subject = String(data.get('subject') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()
    if (!name || !sender || !subject || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(sender)) {
      setStatus({ kind: 'error', message: 'Check each field and enter a valid email address.' })
      return
    }
    if (!profile.email.trim()) {
      setStatus({ kind: 'error', message: 'The contact email is not configured yet. Add it in src/data/profile.ts to enable email drafts.' })
      return
    }
    setStatus({ kind: 'loading', message: 'Preparing your email draft…' })
    await new Promise((resolve) => window.setTimeout(resolve, 450))
    const body = `From: ${name} <${sender}>\n\n${message}`
    window.location.href = `mailto:${encodeURIComponent(profile.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setStatus({ kind: 'success', message: 'Your email app should open with a draft. Send it there to finish.' })
    form.reset()
  }

  return <section id="contact" className="section-container section-block contact-section" aria-labelledby="contact-title">
    <SectionHeading id="contact-title" eyebrow="A note is a good start" title="Let's make something useful." description="Have an idea, a question, or a good book to recommend? My inbox is open." />
    <div className="contact-layout">
      <div className="contact-details">
        <p className="contact-lead">I&apos;d like to hear what you&apos;re working on.</p>
        {profile.email ? <a className="contact-email" href={`mailto:${profile.email}`}><MailIcon />{profile.email}<ArrowUpRight /></a> : <span className="contact-email contact-email-placeholder"><MailIcon />Email address <small>Add in profile.ts</small></span>}
        <div className="contact-divider" />
        <p className="contact-follow">Find me around the web</p>
        <div className="contact-socials">
          {profile.github ? <a href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight /></a> : <span>GitHub <small>Link to add</small></span>}
          {profile.linkedin ? <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight /></a> : <span>LinkedIn <small>Link to add</small></span>}
        </div>
        <div className="contact-stamp">LUCKNOW, INDIA</div>
      </div>
      <form className="contact-form" onSubmit={submit} noValidate>
        <div className="form-row">
          <label>Name<input name="name" autoComplete="name" placeholder="Your name" required /></label>
          <label>Email<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
        </div>
        <label>Subject<input name="subject" placeholder="What would you like to talk about?" required /></label>
        <label>Message<textarea name="message" rows={4} placeholder="A few words are enough to get started…" required /></label>
        <label className="honeypot" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
        <div className="form-submit-row"><button type="submit" className="button button-dark" disabled={status.kind === 'loading'}>{status.kind === 'loading' ? 'Preparing…' : 'Prepare email'} <ArrowUpRight /></button><span>Opens your email app</span></div>
        {status.message && <p className={`form-message form-message-${status.kind}`} role={status.kind === 'error' ? 'alert' : 'status'}>{status.message}</p>}
      </form>
    </div>
  </section>
}
