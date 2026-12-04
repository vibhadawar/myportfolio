import emailjs from '@emailjs/browser'
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  Phone,
  Send,
} from 'lucide-react'
import { useRef, useState, type FormEvent } from 'react'
import { PROFILE } from '../../data/portfolio'
import { SectionHeader } from '../ui/SectionHeader'
import { SpotlightCard } from '../ui/SpotlightCard'

type SubmitStatus = 'idle' | 'sending' | 'success' | 'demo-success' | 'error'

function isEmailJsConfigured(): boolean {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
  return Boolean(
    serviceId &&
      templateId &&
      publicKey &&
      !serviceId.includes('your_') &&
      !templateId.includes('your_') &&
      !publicKey.includes('your_'),
  )
}

export function ContactSection() {
  const formRef = useRef<HTMLFormElement>(null)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const [status, setStatus] = useState<SubmitStatus>('idle')
  const [statusMessage, setStatusMessage] = useState('')
  const [copied, setCopied] = useState(false)
  const [invalidFields, setInvalidFields] = useState<Record<string, boolean>>({})

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard unavailable
    }
  }

  const syncFieldValidity = (field: HTMLInputElement | HTMLTextAreaElement) => {
    const isInvalid = !field.validity.valid
    setInvalidFields((prev) => ({
      ...prev,
      [field.name]: isInvalid,
    }))
  }

  const resetFormState = (form: HTMLFormElement) => {
    form.reset()
    setName('')
    setEmail('')
    setSubject('')
    setMessage('')
    setInvalidFields({})
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    // Anti-spam honeypot check
    if (honeypot.trim() !== '') return

    const form = formRef.current
    if (!form) return

    if (!form.checkValidity()) {
      const controls = Array.from(
        form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input, textarea'),
      )
      const nextInvalid: Record<string, boolean> = {}
      let firstInvalid: HTMLInputElement | HTMLTextAreaElement | null = null

      for (const control of controls) {
        if (control.name === 'company_website') continue
        const invalid = !control.validity.valid
        nextInvalid[control.name] = invalid
        if (invalid && !firstInvalid) firstInvalid = control
      }

      setInvalidFields(nextInvalid)
      firstInvalid?.focus()
      return
    }

    setStatus('sending')
    setStatusMessage('')

    if (!isEmailJsConfigured()) {
      await new Promise((resolve) => setTimeout(resolve, 650))
      setStatus('demo-success')
      setStatusMessage(
        'Preview mode: message validated cleanly. Add your EmailJS credentials in .env.local to deliver live emails, or use the direct email link.',
      )
      resetFormState(form)
      return
    }

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: name,
          from_email: email,
          subject: subject || 'Portfolio Inquiry',
          message,
          to_name: PROFILE.name,
        },
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        },
      )

      setStatus('success')
      setStatusMessage('Message delivered. Thanks for reaching out — I usually reply within 24 hours.')
      resetFormState(form)
    } catch {
      setStatus('error')
      setStatusMessage(
        `Could not send via EmailJS right now. You can reach me directly at ${PROFILE.email}.`,
      )
    }
  }

  return (
    <section
      id="contact"
      className="scroll-mt-24 border-t border-slate-900/90 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Contact"
          title="Let's build something impactful."
          description="Hiring for Software Engineering or AI/ML internships, collaborating on hackathons, or discussing systems? Reach out directly."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Column: Direct Channels */}
          <SpotlightCard className="flex flex-col justify-between p-6 lg:col-span-5">
            <div className="space-y-5">
              <div>
                <h3 className="text-xl font-semibold text-slate-50">
                  Direct Engineering Channels
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Prefer direct email, phone, or reviewing my coding profiles first? Connect
                  through any channel below.
                </p>
              </div>

              <div className="space-y-3 rounded-xl border border-slate-800/80 bg-slate-950/70 p-4">
                <div>
                  <p className="font-mono text-[11px] text-slate-500">PRIMARY EMAIL</p>
                  <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="inline-flex items-center gap-2 text-sm font-medium text-slate-100 transition hover:text-violet-300"
                    >
                      <Mail className="h-4 w-4 text-violet-400" aria-hidden="true" />
                      <span>{PROFILE.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1 font-mono text-xs text-slate-300 transition hover:border-violet-500/40 hover:text-white"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                          <span className="text-emerald-300">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="border-t border-slate-800/70 pt-3">
                  <p className="font-mono text-[11px] text-slate-500">PHONE</p>
                  <a
                    href={`tel:${PROFILE.phone}`}
                    className="mt-1 inline-flex items-center gap-2 font-mono text-xs text-slate-200 transition hover:text-violet-300"
                  >
                    <Phone className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                    <span>{PROFILE.phone}</span>
                  </a>
                </div>
              </div>

              <div className="space-y-2.5">
                <p className="font-mono text-[11px] text-slate-500">CODING &amp; PROFILES</p>
                <ul className="space-y-2">
                  {PROFILE.socials.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex items-center justify-between rounded-xl border border-slate-800/80 bg-slate-950/50 px-4 py-2.5 text-sm transition hover:border-violet-500/40 hover:bg-slate-900/70"
                      >
                        <div>
                          <p className="font-medium text-slate-200 group-hover:text-white">
                            {social.label}
                          </p>
                          <p className="font-mono text-xs text-slate-500">
                            {social.handle}
                          </p>
                        </div>
                        <ArrowUpRight
                          className="h-4 w-4 text-slate-500 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-violet-300"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 border-t border-slate-800/80 pt-4 font-mono text-xs text-slate-500">
              IIIT Lucknow · {PROFILE.location} · {PROFILE.timezone}
            </div>
          </SpotlightCard>

          {/* Right Column: Accessible EmailJS Contact Form */}
          <SpotlightCard className="p-6 sm:p-8 lg:col-span-7">
            <form
              ref={formRef}
              noValidate
              onSubmit={handleSubmit}
              className="space-y-5"
            >
              {/* Anti-bot honeypot */}
              <div className="visually-hidden" aria-hidden="true">
                <label htmlFor="company_website">Company website</label>
                <input
                  id="company_website"
                  name="company_website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold tracking-wide text-slate-200 uppercase"
                  >
                    Your Name
                  </label>
                  <span id="name-hint" className="mt-1 block text-xs text-slate-500">
                    Recruiter, engineer, or founder name
                  </span>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    minLength={2}
                    autoComplete="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value)
                      if (invalidFields.name) syncFieldValidity(e.currentTarget)
                    }}
                    onBlur={(e) => syncFieldValidity(e.currentTarget)}
                    aria-invalid={invalidFields.name ? 'true' : 'false'}
                    aria-describedby={
                      invalidFields.name ? 'name-hint name-error' : 'name-hint'
                    }
                    placeholder="Ananya Verma"
                    className={`portfolio-input mt-2 w-full rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:border-violet-500/70 focus:outline-none ${
                      invalidFields.name ? 'user-invalid-fallback' : ''
                    }`}
                  />
                  <div
                    id="name-error"
                    className="portfolio-error-msg mt-1.5 items-center gap-1.5 text-xs text-red-400"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Please enter your name (at least 2 characters).</span>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold tracking-wide text-slate-200 uppercase"
                  >
                    Email Address
                  </label>
                  <span id="email-hint" className="mt-1 block text-xs text-slate-500">
                    Format: you@company.com
                  </span>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    inputMode="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value)
                      if (invalidFields.email) syncFieldValidity(e.currentTarget)
                    }}
                    onBlur={(e) => syncFieldValidity(e.currentTarget)}
                    aria-invalid={invalidFields.email ? 'true' : 'false'}
                    aria-describedby={
                      invalidFields.email ? 'email-hint email-error' : 'email-hint'
                    }
                    placeholder="ananya@company.com"
                    className={`portfolio-input mt-2 w-full rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:border-violet-500/70 focus:outline-none ${
                      invalidFields.email ? 'user-invalid-fallback' : ''
                    }`}
                  />
                  <div
                    id="email-error"
                    className="portfolio-error-msg mt-1.5 items-center gap-1.5 text-xs text-red-400"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Enter an email address in the format you@company.com.</span>
                  </div>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold tracking-wide text-slate-200 uppercase"
                >
                  Topic
                </label>
                <span id="subject-hint" className="mt-1 block text-xs text-slate-500">
                  Internship role, project discussion, or general inquiry
                </span>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  minLength={3}
                  value={subject}
                  onChange={(e) => {
                    setSubject(e.target.value)
                    if (invalidFields.subject) syncFieldValidity(e.currentTarget)
                  }}
                  onBlur={(e) => syncFieldValidity(e.currentTarget)}
                  aria-invalid={invalidFields.subject ? 'true' : 'false'}
                  aria-describedby={
                    invalidFields.subject ? 'subject-hint subject-error' : 'subject-hint'
                  }
                  placeholder="SWE / AI Engineering Internship Opportunity"
                  className={`portfolio-input mt-2 w-full rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:border-violet-500/70 focus:outline-none ${
                    invalidFields.subject ? 'user-invalid-fallback' : ''
                  }`}
                />
                <div
                  id="subject-error"
                  className="portfolio-error-msg mt-1.5 items-center gap-1.5 text-xs text-red-400"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Please include a short topic (at least 3 characters).</span>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold tracking-wide text-slate-200 uppercase"
                >
                  Message
                </label>
                <span id="message-hint" className="mt-1 block text-xs text-slate-500">
                  Share context, role details, or links
                </span>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  minLength={10}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value)
                    if (invalidFields.message) syncFieldValidity(e.currentTarget)
                  }}
                  onBlur={(e) => syncFieldValidity(e.currentTarget)}
                  aria-invalid={invalidFields.message ? 'true' : 'false'}
                  aria-describedby={
                    invalidFields.message ? 'message-hint message-error' : 'message-hint'
                  }
                  placeholder="Hi Vibha, we reviewed your GeoNova & IntelliSolve projects and would love to connect..."
                  className={`portfolio-input mt-2 w-full resize-y rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:border-violet-500/70 focus:outline-none ${
                    invalidFields.message ? 'user-invalid-fallback' : ''
                  }`}
                />
                <div
                  id="message-error"
                  className="portfolio-error-msg mt-1.5 items-center gap-1.5 text-xs text-red-400"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Please enter a message of at least 10 characters.</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_12px_28px_-10px_rgba(99,102,241,0.65)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{status === 'sending' ? 'Sending...' : 'Send Message'}</span>
                </button>

                <span className="font-mono text-[11px] text-slate-500">
                  Powered by EmailJS · End-to-end validated
                </span>
              </div>

              {status !== 'idle' && statusMessage && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-xs leading-relaxed ${
                    status === 'error'
                      ? 'border-red-500/35 bg-red-500/10 text-red-200'
                      : 'border-emerald-500/35 bg-emerald-500/10 text-emerald-200'
                  }`}
                >
                  {status === 'error' ? (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" aria-hidden="true" />
                  ) : (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                  )}
                  <span>{statusMessage}</span>
                </div>
              )}
            </form>
          </SpotlightCard>
        </div>
      </div>
    </section>
  )
}
