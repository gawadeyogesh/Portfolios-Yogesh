'use client'

import { useState } from 'react'
import { Download, Mail, MapPin, Phone } from 'lucide-react'
import { Reveal, Section } from './ui'
import { socials } from './SocialLinks'
import { person } from '@/lib/site'

/*
 * Messages are delivered by FormSubmit (https://formsubmit.co) to
 * person.contactInbox — no account or API key needed. The very first
 * submission sends an "Activate Form" email to that inbox; click it once and
 * every message after that is forwarded.
 */
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${person.contactInbox}`

const inputClass =
  'w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-foreground/50'

function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [errorDetail, setErrorDetail] = useState('')

  const update = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value })

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // Hidden honeypot field: bots fill it, people don't.
    if ((e.currentTarget.elements.namedItem('_honey') as HTMLInputElement)?.value) return

    setStatus('sending')
    setErrorDetail('')
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message,
          _subject: `Portfolio contact: ${form.subject}`,
          _replyto: form.email,
          _template: 'table',
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || String(data.success) !== 'true') throw new Error(data.message || `HTTP ${res.status}`)
      setStatus('sent')
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch (err) {
      console.error('Contact form error:', err)
      setErrorDetail(err instanceof Error ? err.message : String(err))
      setStatus('error')
    }
  }

  return (
    <form onSubmit={submit} className="card space-y-4 p-6">
      <h3 className="text-xl font-semibold">Send a message</h3>
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div className="grid gap-4 sm:grid-cols-2">
        <input required placeholder="Your name" value={form.name} onChange={update('name')} className={inputClass} aria-label="Name" />
        <input required type="email" placeholder="your@email.com" value={form.email} onChange={update('email')} className={inputClass} aria-label="Email" />
      </div>
      <input required placeholder="Subject" value={form.subject} onChange={update('subject')} className={inputClass} aria-label="Subject" />
      <textarea required rows={5} placeholder="Your message…" value={form.message} onChange={update('message')} className={`${inputClass} resize-none`} aria-label="Message" />
      <button
        type="submit"
        disabled={status === 'sending'}
        className="rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
      >
        {status === 'sending' ? 'Sending…' : 'Send message'}
      </button>
      {status === 'sent' && <p className="text-sm text-green-600">Message sent — I’ll get back to you soon.</p>}
      {status === 'error' && (
        <p className="text-sm text-red-600">
          Couldn’t send the message. Please email me directly at{' '}
          <a href={`mailto:${person.contactInbox}`} className="underline">{person.contactInbox}</a>.
          {errorDetail && <span className="mt-1 block text-xs opacity-80">Reason: {errorDetail}</span>}
        </p>
      )}
    </form>
  )
}

const Contact = ({ preview = false }: { preview?: boolean }) => (
  <Section
    id="contact"
    title="Contact"
    subtitle="Get in touch for roles, collaborations, or opportunities"
    asPage={!preview}
    viewAll={preview ? { href: '/contact', label: 'View full contact page' } : undefined}
  >
    <Reveal>
      <div className="grid gap-5 md:grid-cols-2">
        <div className="card p-6">
          <h3 className="text-lg font-semibold">Email</h3>
          <a href={`mailto:${person.email}`} className="link-underline mt-2 inline-flex items-center gap-2 text-sm">
            <Mail size={14} /> {person.email}
          </a>
          <div className="mt-4 space-y-2 text-sm text-muted-foreground">
            {!preview && (
              <a href={`tel:${person.phone.replace(/-/g, '')}`} className="flex items-center gap-2 hover:text-accent">
                <Phone size={14} /> {person.phone}
              </a>
            )}
            <p className="flex items-center gap-2">
              <MapPin size={14} /> {person.city}, {person.region}, {person.country}
            </p>
          </div>
        </div>

        <div className="card p-6">
          <h3 className="text-lg font-semibold">Connect Online</h3>
          <ul className="mt-3 space-y-2 text-sm">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target={s.href.startsWith('mailto:') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  className="link-underline"
                >
                  {s.label}
                </a>
              </li>
            ))}
            <li>
              <a href="/Yogesh-Gavade-Resume.pdf" download className="link-underline inline-flex items-center gap-1.5">
                <Download size={13} /> Resume (PDF)
              </a>
            </li>
          </ul>
        </div>
      </div>
    </Reveal>

    {!preview && (
      <Reveal className="mt-8">
        <ContactForm />
      </Reveal>
    )}
  </Section>
)

export default Contact
