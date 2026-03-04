'use client'

import { motion } from 'framer-motion'

const STATS = [
  { num: '12+',  label: 'Systems Delivered',  desc: 'End-to-end digital systems shipped' },
  { num: '98%',  label: 'Client Retention',   desc: 'Clients who come back and refer'    },
  { num: '3M+',  label: 'Users Reached',      desc: 'Across all platforms we\'ve built'  },
  { num: '24/7', label: 'System Uptime',      desc: 'Infrastructure engineered to last'  },
]

/* Tech stack with brand-accurate SVG logos + real brand colors */
const TECH = [
  {
    name: 'React',
    color: '#61dafb',
    bg: 'rgba(97,218,251,0.1)',
    border: 'rgba(97,218,251,0.25)',
    logo: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="16" height="16">
        <circle cx="12" cy="12" r="2.5" fill="#61dafb"/>
        <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61dafb" strokeWidth="1.2" fill="none"/>
        <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61dafb" strokeWidth="1.2" fill="none" transform="rotate(60 12 12)"/>
        <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61dafb" strokeWidth="1.2" fill="none" transform="rotate(120 12 12)"/>
      </svg>
    ),
  },
  {
    name: 'Next.js',
    color: '#ffffff',
    bg: 'rgba(255,255,255,0.08)',
    border: 'rgba(255,255,255,0.18)',
    logo: (
      <svg viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg" width="16" height="16">
        <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm3.5 13.5L8 8h1.5l6.5 9H14l-4-5.5V17h-1.5V8H10v5.5L7 8H5.5L12 17.5l3.5-2z"/>
      </svg>
    ),
  },
  {
    name: 'Flutter',
    color: '#54c5f8',
    bg: 'rgba(84,197,248,0.1)',
    border: 'rgba(84,197,248,0.25)',
    logo: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="16" height="16">
        <path d="M14.5 2L5 11.5l3 3L20.5 2H14.5z" fill="#54c5f8"/>
        <path d="M14.5 12.5L8 19l3 3 3-3-3-3 6.5-6.5-3 3z" fill="#54c5f8"/>
        <path d="M8 19l3 3 3-3-3-3-3 3z" fill="#01579b"/>
      </svg>
    ),
  },
  {
    name: 'Node.js',
    color: '#68d391',
    bg: 'rgba(104,211,145,0.1)',
    border: 'rgba(104,211,145,0.25)',
    logo: (
      <svg viewBox="0 0 24 24" fill="#68d391" xmlns="http://www.w3.org/2000/svg" width="16" height="16">
        <path d="M12 2L3 7v10l9 5 9-5V7L12 2zm0 2.18L19 8v8l-7 3.87L5 16V8l7-3.82z"/>
      </svg>
    ),
  },
  {
    name: 'TypeScript',
    color: '#60a5fa',
    bg: 'rgba(96,165,250,0.1)',
    border: 'rgba(96,165,250,0.25)',
    logo: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="16" height="16">
        <rect x="2" y="2" width="20" height="20" rx="3" fill="#3178c6"/>
        <text x="5" y="17" fontSize="10" fontWeight="bold" fill="white" fontFamily="sans-serif">TS</text>
      </svg>
    ),
  },
  {
    name: 'AWS',
    color: '#fb923c',
    bg: 'rgba(251,146,60,0.1)',
    border: 'rgba(251,146,60,0.25)',
    logo: (
      <svg viewBox="0 0 24 24" fill="#fb923c" xmlns="http://www.w3.org/2000/svg" width="16" height="16">
        <path d="M6.5 14c-.3 0-.5.1-.7.3l-1.5 1.5c-.2.2-.3.5-.3.7 0 .6.4 1 1 1h9c.6 0 1-.4 1-1 0-.3-.1-.5-.3-.7l-1.5-1.5c-.2-.2-.4-.3-.7-.3H6.5zM12 4L8 10h8L12 4z"/>
      </svg>
    ),
  },
  {
    name: 'Python',
    color: '#facc15',
    bg: 'rgba(250,204,21,0.1)',
    border: 'rgba(250,204,21,0.25)',
    logo: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="16" height="16">
        <path d="M12 2C9.5 2 8 3 8 5v2h4v1H6C4 8 2 9.5 2 12s1.5 4 4 4h1v-2H6c-1 0-2-.9-2-2s.9-2 2-2h6V8H8V5c0-1 .9-2 2-2h4c1 0 2 .9 2 2v1h2V5c0-2-1.5-3-4-3h-2z" fill="#facc15"/>
        <path d="M12 22c2.5 0 4-1 4-3v-2h-4v-1h6c2 0 4-1.5 4-4s-1.5-4-4-4h-1v2h1c1 0 2 .9 2 2s-.9 2-2 2h-6v2h4v3c0 1-.9 2-2 2H8c-1 0-2-.9-2-2v-1H4v1c0 2 1.5 3 4 3h4z" fill="#3b82f6"/>
      </svg>
    ),
  },
  {
    name: 'PostgreSQL',
    color: '#a78bfa',
    bg: 'rgba(167,139,250,0.1)',
    border: 'rgba(167,139,250,0.25)',
    logo: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="16" height="16">
        <ellipse cx="12" cy="8" rx="8" ry="4" stroke="#a78bfa" strokeWidth="1.5" fill="none"/>
        <path d="M4 8v8c0 2.2 3.6 4 8 4s8-1.8 8-4V8" stroke="#a78bfa" strokeWidth="1.5" fill="none"/>
        <path d="M4 12c0 2.2 3.6 4 8 4s8-1.8 8-4" stroke="#a78bfa" strokeWidth="1.5" fill="none"/>
      </svg>
    ),
  },
  {
    name: 'MongoDB',
    color: '#4ade80',
    bg: 'rgba(74,222,128,0.1)',
    border: 'rgba(74,222,128,0.25)',
    logo: (
      <svg viewBox="0 0 24 24" fill="#4ade80" xmlns="http://www.w3.org/2000/svg" width="16" height="16">
        <path d="M12 2C8 2 6 6 6 10c0 3 1.5 5.5 3.5 7L12 22l2.5-5c2-1.5 3.5-4 3.5-7 0-4-2-8-6-8z"/>
      </svg>
    ),
  },
  {
    name: 'Figma',
    color: '#f472b6',
    bg: 'rgba(244,114,182,0.1)',
    border: 'rgba(244,114,182,0.25)',
    logo: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="16" height="16">
        <rect x="4" y="2" width="7" height="7" rx="2" fill="#f472b6"/>
        <rect x="13" y="2" width="7" height="7" rx="2" fill="#a78bfa"/>
        <rect x="4" y="10" width="7" height="7" rx="2" fill="#fb923c"/>
        <circle cx="16.5" cy="13.5" r="3.5" fill="#4ade80"/>
        <rect x="4" y="18" width="7" height="4" rx="2" fill="#60a5fa"/>
      </svg>
    ),
  },
  {
    name: 'Tailwind',
    color: '#22d3ee',
    bg: 'rgba(34,211,238,0.1)',
    border: 'rgba(34,211,238,0.25)',
    logo: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="16" height="16">
        <path d="M12 6c-3 0-4.5 1.5-4.5 4.5C9 9 10.5 8.25 12 9c.75.375 1.125 1.125 1.875 1.5C15 11.25 16.5 12 18 12c3 0 4.5-1.5 4.5-4.5C21 9 19.5 9.75 18 9c-.75-.375-1.125-1.125-1.875-1.5C15 6.75 13.5 6 12 6zM6 13.5C3 13.5 1.5 15 1.5 18c1.5-1.5 3-2.25 4.5-1.5.75.375 1.125 1.125 1.875 1.5 1.125.75 2.625 1.5 4.125 1.5 3 0 4.5-1.5 4.5-4.5-1.5 1.5-3 2.25-4.5 1.5-.75-.375-1.125-1.125-1.875-1.5C9 13.5 7.5 13.5 6 13.5z" fill="#22d3ee"/>
      </svg>
    ),
  },
  {
    name: 'Docker',
    color: '#38bdf8',
    bg: 'rgba(56,189,248,0.1)',
    border: 'rgba(56,189,248,0.25)',
    logo: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="16" height="16">
        <rect x="2" y="11" width="4" height="3" rx="0.5" fill="#38bdf8"/>
        <rect x="7" y="11" width="4" height="3" rx="0.5" fill="#38bdf8"/>
        <rect x="7" y="7" width="4" height="3" rx="0.5" fill="#38bdf8"/>
        <rect x="12" y="11" width="4" height="3" rx="0.5" fill="#38bdf8"/>
        <rect x="12" y="7" width="4" height="3" rx="0.5" fill="#38bdf8"/>
        <path d="M22 12s-1-2-4-2H4c-.5 2 0 4 2 5h12c2 0 3.5-1.5 4-3z" stroke="#38bdf8" strokeWidth="1" fill="none"/>
      </svg>
    ),
  },
  {
    name: 'GraphQL',
    color: '#e879f9',
    bg: 'rgba(232,121,249,0.1)',
    border: 'rgba(232,121,249,0.25)',
    logo: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="16" height="16">
        <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" stroke="#e879f9" strokeWidth="1.5" fill="none"/>
        <circle cx="12" cy="2"  r="1.5" fill="#e879f9"/>
        <circle cx="21" cy="7"  r="1.5" fill="#e879f9"/>
        <circle cx="21" cy="17" r="1.5" fill="#e879f9"/>
        <circle cx="12" cy="22" r="1.5" fill="#e879f9"/>
        <circle cx="3"  cy="17" r="1.5" fill="#e879f9"/>
        <circle cx="3"  cy="7"  r="1.5" fill="#e879f9"/>
        <circle cx="12" cy="12" r="2"   fill="#e879f9"/>
      </svg>
    ),
  },
  {
    name: 'Stripe',
    color: '#818cf8',
    bg: 'rgba(129,140,248,0.1)',
    border: 'rgba(129,140,248,0.25)',
    logo: (
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="16" height="16">
        <rect x="2" y="2" width="20" height="20" rx="4" fill="#818cf8" opacity="0.2"/>
        <path d="M11 9c0-.8.7-1 1.5-1 1.3 0 2.5.5 3.5 1.2V6.2C15 5.5 13.8 5 12.5 5 9.7 5 8 6.5 8 9c0 4 5 3.2 5 5.5 0 .9-.8 1.2-1.8 1.2-1.4 0-2.7-.6-3.7-1.5v3.2c1 .6 2.2.9 3.7.9C14 18.3 16 16.7 16 14c0-4.2-5-3.5-5-5z" fill="#818cf8"/>
      </svg>
    ),
  },
]

export default function Stats() {
  return (
    <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="max-w-6xl mx-auto">

        {/* ── Stats — single grid, no duplicate ── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20">
          {STATS.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.09, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden rounded-2xl p-5 sm:p-6 text-center group cursor-default"
              style={{
                background: 'rgba(5,24,40,0.75)',
                border: '1px solid rgba(0,200,240,0.1)',
                backdropFilter: 'blur(20px)',
                transition: 'all 0.35s cubic-bezier(0.22,1,0.36,1)',
              }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLElement
                el.style.borderColor = 'rgba(0,200,240,0.3)'
                el.style.transform = 'translateY(-4px)'
                el.style.boxShadow = '0 18px 50px rgba(0,200,240,0.12)'
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLElement
                el.style.borderColor = 'rgba(0,200,240,0.1)'
                el.style.transform = 'translateY(0)'
                el.style.boxShadow = 'none'
              }}
            >
              {/* Glow */}
              <div
                className="absolute -top-4 left-1/2 -translate-x-1/2 w-28 h-28 rounded-full blur-[45px] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: 'rgba(0,200,240,0.2)' }}
              />
              {/* Number */}
              <div
                className="relative leading-none mb-2"
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 'clamp(2rem, 4vw, 3rem)',
                  fontWeight: 500,
                  color: '#00c8f0',
                  filter: 'drop-shadow(0 0 14px rgba(0,200,240,0.55))',
                }}
              >
                {s.num}
              </div>
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: '12px', fontWeight: 600, color: 'rgba(238,246,255,0.8)', marginBottom: '4px' }}>
                {s.label}
              </div>
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: '11px', color: 'rgba(140,195,225,0.35)', lineHeight: 1.5 }}>
                {s.desc}
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── Tech Stack with logos ── */}
        <div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-7"
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '10px',
              fontWeight: 600,
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: 'rgba(0,200,240,0.5)',
            }}
          >
            Tech Stack We Use
          </motion.p>

          {/* Fade edges */}
          <div
            className="overflow-hidden"
            style={{
              maskImage: 'linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%)',
            }}
          >
            <div className="flex mq-r whitespace-nowrap gap-3" style={{ paddingBottom: '4px' }}>
              {[...TECH, ...TECH, ...TECH].map((t, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full flex-shrink-0"
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '12px',
                    fontWeight: 600,
                    color: t.color,
                    background: t.bg,
                    border: `1px solid ${t.border}`,
                    whiteSpace: 'nowrap',
                    boxShadow: `0 0 12px ${t.color}14`,
                  }}
                >
                  {/* Brand logo SVG */}
                  <span className="flex-shrink-0 flex items-center">{t.logo}</span>
                  {t.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}