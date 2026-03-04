'use client'

import Link from 'next/link'
import { Mail, Twitter, Linkedin, Instagram, Github, ArrowUpRight } from 'lucide-react'

const NAV = {
  Company: [
    { label: 'About',     href: '/about'     },
    { label: 'Services',  href: '/services'  },
    { label: 'Portfolio', href: '/portfolio' },
    { label: 'Process',   href: '/process'   },
    { label: 'Contact',   href: '/contact'   },
  ],
  Services: [
    { label: 'Web Engineering',  href: '/services' },
    { label: 'App Development',  href: '/services' },
    { label: 'Custom Software',  href: '/services' },
    { label: 'Growth Systems',   href: '/services' },
  ],
  Legal: [
    { label: 'Privacy Policy',   href: '/privacy' },
    { label: 'Terms of Service', href: '/terms'   },
    { label: 'Refund Policy',    href: '/refund'  },
  ],
}

const SOCIALS = [
  { icon: Twitter,   href: '#',                      title: 'Twitter'   },
  { icon: Linkedin,  href: '#',                      title: 'LinkedIn'  },
  { icon: Instagram, href: '#',                      title: 'Instagram' },
  { icon: Github,    href: '#',                      title: 'GitHub'    },
  { icon: Mail,      href: 'mailto:hello@vexora.in', title: 'Email'     },
]

export default function Footer() {
  return (
    <footer
      className="relative overflow-hidden border-t"
      style={{ borderColor: 'rgba(0,200,240,0.08)', background: '#020c17' }}
    >
      {/* Top accent */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-[600px]"
        style={{ background: 'linear-gradient(90deg, transparent, #0050aa, #00c8f0, #0050aa, transparent)' }}
      />
      {/* Ambient */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-52 rounded-full blur-[110px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(0,80,170,0.12), transparent 70%)' }}
      />
      {/* Subtle circuit */}
      <div className="absolute inset-0 circuit-bg opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10 relative z-10">

        {/* CTA Banner */}
        <div
          className="mb-14 rounded-2xl px-6 sm:px-10 py-7 sm:py-9 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5"
          style={{
            background: 'linear-gradient(135deg, rgba(0,80,170,0.16), rgba(0,200,240,0.06))',
            border: '1px solid rgba(0,200,240,0.12)',
          }}
        >
          <div>
            <h3
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(1.2rem, 2.2vw, 1.7rem)',
                fontWeight: 600,
                color: '#eef6ff',
                letterSpacing: '-0.01em',
                lineHeight: 1.2,
                marginBottom: '6px',
              }}
            >
              Ready to build something exceptional?
            </h3>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '13px', color: 'rgba(140,195,225,0.45)' }}>
              Let's engineer a system that actually delivers results.
            </p>
          </div>
          <Link href="/contact" className="btn-main text-sm flex-shrink-0">
            Start a Project <ArrowUpRight size={14} strokeWidth={2} />
          </Link>
        </div>

        {/* Main grid */}
        <div className="grid grid-cols-2 md:grid-cols-[2.2fr_1fr_1fr_1fr] gap-8 md:gap-10 mb-10">

          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2.5 mb-5 group">
              <svg viewBox="0 0 34 34" fill="none" className="w-8 h-8 transition-transform duration-300 group-hover:scale-110 flex-shrink-0">
                <defs>
                  <linearGradient id="ftVg1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%"   stopColor="#60e0ff"/>
                    <stop offset="45%"  stopColor="#00c8f0"/>
                    <stop offset="100%" stopColor="#0050aa"/>
                  </linearGradient>
                  <linearGradient id="ftVg2" x1="100%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%"   stopColor="#0090bb"/>
                    <stop offset="100%" stopColor="#003880"/>
                  </linearGradient>
                </defs>
                <polygon points="2,4 17,30 17,17 9,4"  fill="url(#ftVg1)" opacity="0.95"/>
                <polygon points="32,4 17,30 17,17 25,4" fill="url(#ftVg2)" opacity="0.88"/>
                <polygon points="17,17 12,8 17,4 22,8"  fill="#60e0ff"    opacity="0.48"/>
              </svg>
              <div className="flex flex-col leading-none">
                <span
                  className="vexora-text"
                  style={{
                    fontSize: '15px',
                    background: 'linear-gradient(135deg, #60e0ff 0%, #00c8f0 50%, #0080cc 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    filter: 'drop-shadow(0 0 5px rgba(0,200,240,0.35))',
                  }}
                >
                  VEXORA
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '8px',
                    fontWeight: 500,
                    letterSpacing: '0.22em',
                    textTransform: 'uppercase',
                    color: 'rgba(0,200,240,0.35)',
                    marginTop: '2px',
                  }}
                >
                  Digital Innovation Solutions
                </span>
              </div>
            </Link>

            <p
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '13px',
                lineHeight: 1.72,
                color: 'rgba(120,175,210,0.4)',
                maxWidth: '255px',
                marginBottom: '20px',
              }}
            >
              Technology &amp; growth engineering. We build end-to-end digital systems that turn technology into measurable business outcomes.
            </p>

            {/* Socials */}
            <div className="flex gap-2">
              {SOCIALS.map(({ icon: Icon, href, title }, i) => (
                <a
                  key={i} href={href} title={title}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-250"
                  style={{ background: 'rgba(0,200,240,0.05)', border: '1px solid rgba(0,200,240,0.09)' }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLElement
                    el.style.background = 'rgba(0,200,240,0.1)'
                    el.style.borderColor = 'rgba(0,200,240,0.3)'
                    el.style.transform = 'translateY(-2px)'
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLElement
                    el.style.background = 'rgba(0,200,240,0.05)'
                    el.style.borderColor = 'rgba(0,200,240,0.09)'
                    el.style.transform = 'translateY(0)'
                  }}
                >
                  <Icon size={13} style={{ color: 'rgba(0,200,240,0.5)' }} />
                </a>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          {Object.entries(NAV).map(([cat, items]) => (
            <div key={cat}>
              <p
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '10px',
                  fontWeight: 600,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: '#00c8f0',
                  marginBottom: '14px',
                }}
              >
                {cat}
              </p>
              <ul className="flex flex-col gap-2.5">
                {items.map(item => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '13px',
                        fontWeight: 400,
                        color: 'rgba(120,175,210,0.42)',
                        transition: 'color 0.18s',
                        display: 'inline-block',
                      }}
                      onMouseEnter={e => (e.currentTarget.style.color = '#eef6ff')}
                      onMouseLeave={e => (e.currentTarget.style.color = 'rgba(120,175,210,0.42)')}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="divider mb-6" />

        {/* Bottom row */}
        <div
          className="flex flex-col sm:flex-row justify-between items-center gap-3"
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '12px',
            fontWeight: 400,
            color: 'rgba(120,175,210,0.28)',
          }}
        >
          <span>© {new Date().getFullYear()} Vexora Digital Innovation Solutions.</span>
          <div className="flex items-center gap-4">
            {([['Privacy', '/privacy'], ['Terms', '/terms'], ['Refund', '/refund']] as const).map(([l, h]) => (
              <Link
                key={h} href={h}
                style={{ color: 'rgba(120,175,210,0.28)', transition: 'color 0.18s' }}
                onMouseEnter={e => (e.currentTarget.style.color = '#eef6ff')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(120,175,210,0.28)')}
              >
                {l}
              </Link>
            ))}
          </div>
          <span className="hidden sm:block">
            Engineered for growth.{' '}
            <span style={{ color: '#00c8f0' }}>Built to scale.</span>
          </span>
        </div>
      </div>
    </footer>
  )
}