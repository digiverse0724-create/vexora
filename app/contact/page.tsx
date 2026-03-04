'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, MapPin, Clock, ArrowRight, CheckCircle2, Phone } from 'lucide-react'

const SERVICES = [
  'Web Engineering & Development',
  'Application & Product Engineering',
  'Custom Software Platform',
  'UI/UX Design & Prototyping',
  'Digital Transformation & Automation',
  'Growth, Ads & Conversion Systems',
  'Other / Not sure yet',
]

const BUDGETS = [
  '₹30,000 – ₹70,000',
  '₹70,000 – ₹1,50,000',
  '₹1,50,000 – ₹5,00,000',
  '₹5,00,000+',
  'Not sure yet',
]

const CONTACT_INFO = [
  { icon: Mail,   label: 'Email',            val: 'info@vexorasystem.com', href: 'mailto:info@vexorasystem.com' },
  { icon: Phone,  label: 'Phone / WhatsApp', val: '+91 93921 29930',       href: 'tel:+919392129930'            },
  { icon: MapPin, label: 'Location',         val: 'Hyderabad, India',      href: '#'                            },
  { icon: Clock,  label: 'Response Time',    val: 'Within 24 hours',       href: '#'                            },
]

/* ─── Field helpers ─────────────────────────────────────────── */
function FieldLabel({ children, focused }: { children: React.ReactNode; focused: boolean }) {
  return (
    <label style={{
      display: 'block', fontFamily: 'var(--font-sans)', fontSize: '10px',
      fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase' as const,
      color: focused ? 'rgba(0,200,240,0.75)' : 'rgba(140,195,225,0.4)',
      marginBottom: '8px', transition: 'color 0.2s',
    }}>{children}</label>
  )
}

const fieldBase: React.CSSProperties = {
  fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 400,
  color: '#eef6ff', borderRadius: '12px', padding: '13px 16px',
  width: '100%', outline: 'none', transition: 'all 0.22s ease', lineHeight: '1.5',
}

function PremiumInput({ label, req, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { label: string; req?: boolean }) {
  const [focused, setFocused] = useState(false)
  return (
    <div>
      <FieldLabel focused={focused}>
        {label}{req && <span style={{ color: '#00c8f0', marginLeft: 3 }}>*</span>}
      </FieldLabel>
      <input {...props}
        style={{ ...fieldBase,
          border: `1px solid ${focused ? 'rgba(0,200,240,0.4)' : 'rgba(0,200,240,0.12)'}`,
          boxShadow: focused ? '0 0 0 3px rgba(0,200,240,0.07)' : 'none',
          background: focused ? 'rgba(0,200,240,0.06)' : 'rgba(0,200,240,0.04)',
        }}
        onFocus={e => { setFocused(true); props.onFocus?.(e) }}
        onBlur={e => { setFocused(false); props.onBlur?.(e) }}
      />
    </div>
  )
}

function PremiumSelect({ label, req, children, ...props }: React.SelectHTMLAttributes<HTMLSelectElement> & { label: string; req?: boolean }) {
  const [focused, setFocused] = useState(false)
  return (
    <div>
      <FieldLabel focused={focused}>
        {label}{req && <span style={{ color: '#00c8f0', marginLeft: 3 }}>*</span>}
      </FieldLabel>
      <div className="relative">
        <select {...props}
          style={{ ...fieldBase, appearance: 'none', cursor: 'pointer',
            color: props.value ? '#eef6ff' : 'rgba(140,195,225,0.35)',
            border: `1px solid ${focused ? 'rgba(0,200,240,0.4)' : 'rgba(0,200,240,0.12)'}`,
            boxShadow: focused ? '0 0 0 3px rgba(0,200,240,0.07)' : 'none',
            background: focused ? 'rgba(0,200,240,0.06)' : 'rgba(0,200,240,0.04)',
            paddingRight: '40px',
          }}
          onFocus={e => { setFocused(true); props.onFocus?.(e) }}
          onBlur={e => { setFocused(false); props.onBlur?.(e) }}
        >{children}</select>
        <svg className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M3 5l4 4 4-4" stroke="rgba(0,200,240,0.5)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </div>
  )
}

function PremiumTextarea({ label, req, ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string; req?: boolean }) {
  const [focused, setFocused] = useState(false)
  return (
    <div>
      <FieldLabel focused={focused}>
        {label}{req && <span style={{ color: '#00c8f0', marginLeft: 3 }}>*</span>}
      </FieldLabel>
      <textarea {...props}
        style={{ ...fieldBase, resize: 'none',
          border: `1px solid ${focused ? 'rgba(0,200,240,0.4)' : 'rgba(0,200,240,0.12)'}`,
          boxShadow: focused ? '0 0 0 3px rgba(0,200,240,0.07)' : 'none',
          background: focused ? 'rgba(0,200,240,0.06)' : 'rgba(0,200,240,0.04)',
        }}
        onFocus={e => { setFocused(true); props.onFocus?.(e) }}
        onBlur={e => { setFocused(false); props.onBlur?.(e) }}
      />
    </div>
  )
}

/* ─── Page ──────────────────────────────────────────────────── */
export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', service: '', budget: '', message: '' })
  const [sent, setSent]       = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState('')
  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.service || !form.message) {
      setError('Please fill in all required fields.')
      return
    }
    setError('')
    setLoading(true)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('failed')
      setSent(true)
    } catch {
      setError('Something went wrong. Please email us at info@vexorasystem.com')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen relative overflow-hidden" style={{ background: 'var(--bg)' }}>
      <div className="absolute inset-0 bg-hero pointer-events-none" />
      <div className="absolute inset-0 dot-grid opacity-20 pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full blur-[140px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,80,170,0.2), transparent 70%)' }} />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 sm:pt-36 pb-20">
        <div className="grid lg:grid-cols-[1fr_520px] gap-10 xl:gap-16 items-start">

          {/* LEFT */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.22,1,0.36,1] }}>
            <div className="sec-label">Get In Touch</div>
            <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2.2rem, 5vw, 3.8rem)',
              fontWeight: 600, lineHeight: 1.05, letterSpacing: '-0.01em', color: '#eef6ff', marginBottom: '1.2rem' }}>
              Let's Build<br />
              <span className="grad-main" style={{ filter: 'drop-shadow(0 0 24px rgba(0,200,240,0.28))' }}>
                Something Exceptional
              </span>
            </h1>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '15px', lineHeight: 1.72,
              color: 'rgba(140,195,225,0.55)', maxWidth: '400px', marginBottom: '2.5rem' }}>
              Tell us about your project. We'll get back to you within 24 hours with a clear plan and pricing.
            </p>
            <div className="flex flex-col gap-3.5">
              {CONTACT_INFO.map(({ icon: Icon, label, val, href }, i) => (
                <a key={i} href={href} className="flex items-center gap-3.5 group w-fit" style={{ textDecoration: 'none' }}>
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-250 group-hover:scale-110"
                    style={{ background: 'rgba(0,200,240,0.07)', border: '1px solid rgba(0,200,240,0.16)' }}>
                    <Icon size={15} style={{ color: '#00c8f0' }} strokeWidth={1.8} />
                  </div>
                  <div>
                    <div style={{ fontFamily: 'var(--font-sans)', fontSize: '10px', fontWeight: 600,
                      letterSpacing: '0.16em', textTransform: 'uppercase', color: 'rgba(0,200,240,0.4)', marginBottom: '2px' }}>
                      {label}
                    </div>
                    <div style={{ fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, color: 'rgba(238,246,255,0.8)' }}>
                      {val}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>

          {/* RIGHT — Form */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22,1,0.36,1] }}
            className="rounded-2xl overflow-hidden"
            style={{ background: 'rgba(5,24,40,0.8)', border: '1px solid rgba(0,200,240,0.13)',
              backdropFilter: 'blur(32px)', boxShadow: '0 0 60px rgba(0,80,170,0.15), inset 0 1px 0 rgba(0,200,240,0.06)' }}>
            <div className="px-6 sm:px-7 pt-6 pb-5 border-b" style={{ borderColor: 'rgba(0,200,240,0.08)' }}>
              <div className="flex items-center gap-2 mb-3">
                <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 flex-shrink-0">
                  <defs><linearGradient id="cVgX" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#60e0ff"/><stop offset="100%" stopColor="#0050aa"/>
                  </linearGradient></defs>
                  <polygon points="2,3 12,21 12,12 7,3"  fill="url(#cVgX)" opacity="0.95"/>
                  <polygon points="22,3 12,21 12,12 17,3" fill="#0050aa" opacity="0.85"/>
                  <polygon points="12,12 9,6 12,3 15,6"  fill="#60e0ff" opacity="0.48"/>
                </svg>
                <span className="vexora-text" style={{ fontSize: '11px', background: 'linear-gradient(135deg, #60e0ff, #00c8f0)',
                  WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>VEXORA</span>
              </div>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '22px', fontWeight: 600,
                color: '#eef6ff', letterSpacing: '-0.01em', marginBottom: '4px' }}>Start Your Project</h3>
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: '12px', color: 'rgba(140,195,225,0.4)' }}>
                Fill in the details — we'll reach out within 24 hours.
              </p>
            </div>

            <div className="px-6 sm:px-7 py-6">
              {sent ? (
                <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-10">
                  <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
                    style={{ background: 'rgba(0,200,240,0.1)', border: '1px solid rgba(0,200,240,0.25)' }}>
                    <CheckCircle2 size={28} style={{ color: '#00c8f0' }} />
                  </div>
                  <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '24px', fontWeight: 600, color: '#eef6ff', marginBottom: '10px' }}>
                    Message Sent!
                  </h4>
                  <p style={{ fontFamily: 'var(--font-sans)', fontSize: '13px', color: 'rgba(140,195,225,0.5)', lineHeight: 1.65 }}>
                    Thanks, <strong style={{ color: 'rgba(238,246,255,0.85)' }}>{form.name}</strong>!{' '}
                    We'll reach out to <strong style={{ color: 'rgba(238,246,255,0.85)' }}>{form.email}</strong> within 24 hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <PremiumInput label="Your Name" req placeholder="Full name"
                      value={form.name} onChange={e => set('name', e.target.value)} />
                    <PremiumInput label="Email Address" req type="email" placeholder="you@company.com"
                      value={form.email} onChange={e => set('email', e.target.value)} />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* No placeholder phone number — user must enter their own */}
                    <PremiumInput label="Phone Number" type="tel" placeholder="Your mobile number"
                      value={form.phone} onChange={e => set('phone', e.target.value)} />
                    <PremiumInput label="Company / Business" placeholder="Your company name"
                      value={form.company} onChange={e => set('company', e.target.value)} />
                  </div>
                  <PremiumSelect label="Service Required" req value={form.service} onChange={e => set('service', e.target.value)}>
                    <option value="" style={{ background: '#041525' }}>Select a service…</option>
                    {SERVICES.map(s => <option key={s} value={s} style={{ background: '#041525' }}>{s}</option>)}
                  </PremiumSelect>
                  <PremiumSelect label="Estimated Budget" value={form.budget} onChange={e => set('budget', e.target.value)}>
                    <option value="" style={{ background: '#041525' }}>Select a range…</option>
                    {BUDGETS.map(b => <option key={b} value={b} style={{ background: '#041525' }}>{b}</option>)}
                  </PremiumSelect>
                  <PremiumTextarea label="Tell Us About Your Project" req rows={4}
                    placeholder="Describe what you're building, your goals, timeline, and requirements…"
                    value={form.message} onChange={e => set('message', e.target.value)} />

                  {error && (
                    <p style={{ fontFamily: 'var(--font-sans)', fontSize: '12px', color: '#ff6b6b', textAlign: 'center' }}>
                      {error}
                    </p>
                  )}

                  <button type="submit" disabled={loading}
                    className="w-full flex items-center justify-center gap-2.5 py-4 rounded-xl text-sm text-white transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60 mt-1 relative overflow-hidden"
                    style={{ fontFamily: 'var(--font-sans)', fontWeight: 600, letterSpacing: '0.01em', border: 'none',
                      background: loading ? 'rgba(0,80,170,0.45)' : 'linear-gradient(135deg, #0050aa 0%, #007acc 55%, #00c8f0 100%)',
                      boxShadow: loading ? 'none' : '0 0 28px rgba(0,200,240,0.35)', cursor: loading ? 'wait' : 'pointer' }}>
                    {!loading && <span className="absolute inset-0 pointer-events-none"
                      style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.12) 0%, transparent 55%)' }} />}
                    {loading
                      ? <><svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                        </svg>Sending…</>
                      : <>Send Message <ArrowRight size={15} strokeWidth={2} /></>}
                  </button>
                  <p className="text-center" style={{ fontFamily: 'var(--font-sans)', fontSize: '11px', color: 'rgba(140,195,225,0.28)' }}>
                    Your details go directly to info@vexorasystem.com · No spam, ever.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  )
}