'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ArrowRight } from 'lucide-react'

const links = [
  { href: '/',          label: 'Home' },
  { href: '/services',  label: 'Services' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/process',   label: 'Process' },
  { href: '/about',     label: 'About' },
  { href: '/contact',   label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open,     setOpen]     = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => { setOpen(false) }, [pathname])

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0,   opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background:    scrolled ? 'rgba(2,12,23,0.9)' : 'transparent',
          backdropFilter:scrolled ? 'blur(32px) saturate(160%)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(32px) saturate(160%)' : 'none',
          borderBottom:  scrolled ? '1px solid rgba(0,200,240,0.08)' : '1px solid transparent',
          padding:       scrolled ? '11px 0' : '20px 0',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">

          {/* ── Logo ── */}
          <Link href="/" className="flex items-center gap-2.5 group flex-shrink-0">
            {/* Crystal V */}
            <svg viewBox="0 0 34 34" fill="none" className="w-8 h-8 transition-transform duration-300 group-hover:scale-110 flex-shrink-0">
              <defs>
                <linearGradient id="nVg1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#60e0ff"/>
                  <stop offset="45%" stopColor="#00c8f0"/>
                  <stop offset="100%" stopColor="#0050aa"/>
                </linearGradient>
                <linearGradient id="nVg2" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#0090bb"/>
                  <stop offset="100%" stopColor="#003880"/>
                </linearGradient>
                <filter id="nGlow">
                  <feGaussianBlur stdDeviation="1" result="b"/>
                  <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
                </filter>
              </defs>
              <polygon points="2,4 17,30 17,17 9,4"   fill="url(#nVg1)" filter="url(#nGlow)" opacity="0.96"/>
              <polygon points="32,4 17,30 17,17 25,4"  fill="url(#nVg2)" opacity="0.88"/>
              <polygon points="17,17 12,8 17,4 22,8"   fill="#60e0ff"    opacity="0.5"/>
            </svg>

            <div className="flex flex-col leading-none">
              <span
                className="vexora-text leading-none"
                style={{
                  fontSize: '15px',
                  background: 'linear-gradient(135deg, #60e0ff 0%, #00c8f0 50%, #0080cc 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  filter: 'drop-shadow(0 0 5px rgba(0,200,240,0.4))',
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
                  color: 'rgba(0,200,240,0.38)',
                  marginTop: '2px',
                }}
              >
                Digital Innovation
              </span>
            </div>
          </Link>

          {/* ── Desktop nav ── */}
          <nav className="hidden md:flex items-center">
            {links.map(l => {
              const active = pathname === l.href
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className="relative px-3.5 py-2 text-sm transition-colors duration-200"
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontWeight: 400,
                    letterSpacing: '-0.005em',
                    color: active ? '#fff' : 'rgba(160,205,230,0.5)',
                  }}
                  onMouseEnter={e => { if (!active) (e.currentTarget as HTMLElement).style.color = 'rgba(238,246,255,0.9)' }}
                  onMouseLeave={e => { if (!active) (e.currentTarget as HTMLElement).style.color = 'rgba(160,205,230,0.5)' }}
                >
                  {l.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute bottom-0 left-3.5 right-3.5 h-px"
                      style={{ background: 'linear-gradient(90deg, transparent, #00c8f0, transparent)' }}
                      transition={{ type: 'spring', bounce: 0.15, duration: 0.4 }}
                    />
                  )}
                </Link>
              )
            })}
          </nav>

          {/* ── Desktop CTA ── */}
          <Link href="/contact" className="hidden md:inline-flex btn-main text-sm flex-shrink-0">
            Start a Project <ArrowRight size={14} strokeWidth={2} />
          </Link>

          {/* ── Mobile burger ── */}
          <button
            onClick={() => setOpen(o => !o)}
            aria-label="Toggle menu"
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-xl transition-all flex-shrink-0"
            style={{
              background:  'rgba(0,200,240,0.06)',
              border:      '1px solid rgba(0,200,240,0.15)',
            }}
          >
            <AnimatePresence mode="wait" initial={false}>
              {open
                ? <motion.span key="x"  initial={{ rotate:-80,opacity:0 }} animate={{ rotate:0,opacity:1 }} exit={{ rotate:80,opacity:0  }} transition={{ duration: 0.15 }}>
                    <X    size={16} style={{ color: '#00c8f0' }} />
                  </motion.span>
                : <motion.span key="hm" initial={{ rotate: 80,opacity:0 }} animate={{ rotate:0,opacity:1 }} exit={{ rotate:-80,opacity:0 }} transition={{ duration: 0.15 }}>
                    <Menu size={16} style={{ color: '#00c8f0' }} />
                  </motion.span>
              }
            </AnimatePresence>
          </button>
        </div>
      </motion.header>

      {/* ── Mobile Drawer ── */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 md:hidden"
              style={{ background: 'rgba(2,12,23,0.75)', backdropFilter: 'blur(8px)' }}
              onClick={() => setOpen(false)}
            />
            {/* Panel */}
            <motion.aside
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 32, stiffness: 340 }}
              className="fixed top-0 right-0 bottom-0 z-50 md:hidden w-[280px] flex flex-col"
              style={{
                background: 'rgba(3,14,26,0.98)',
                borderLeft: '1px solid rgba(0,200,240,0.1)',
                backdropFilter: 'blur(40px)',
              }}
            >
              {/* Header */}
              <div
                className="flex items-center justify-between px-5 py-4"
                style={{ borderBottom: '1px solid rgba(0,200,240,0.07)' }}
              >
                <span
                  className="vexora-text"
                  style={{
                    fontSize: '13px',
                    background: 'linear-gradient(135deg, #60e0ff, #00c8f0)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  VEXORA
                </span>
                <button
                  onClick={() => setOpen(false)}
                  className="w-8 h-8 flex items-center justify-center rounded-lg"
                  style={{ background: 'rgba(0,200,240,0.07)', border: '1px solid rgba(0,200,240,0.13)' }}
                >
                  <X size={14} style={{ color: '#00c8f0' }} />
                </button>
              </div>

              {/* Links */}
              <nav className="flex-1 flex flex-col gap-0.5 p-4">
                {links.map((l, i) => {
                  const active = pathname === l.href
                  return (
                    <motion.div
                      key={l.href}
                      initial={{ opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05, ease: [0.22,1,0.36,1] }}
                    >
                      <Link
                        href={l.href}
                        className="flex items-center px-4 py-3.5 rounded-xl text-[15px] transition-all"
                        style={{
                          fontFamily: 'var(--font-sans)',
                          fontWeight: active ? 500 : 400,
                          color: active ? '#fff' : 'rgba(160,205,230,0.6)',
                          background: active ? 'rgba(0,200,240,0.08)' : 'transparent',
                          borderLeft: `2px solid ${active ? '#00c8f0' : 'transparent'}`,
                        }}
                      >
                        {l.label}
                      </Link>
                    </motion.div>
                  )
                })}
              </nav>

              {/* CTA */}
              <div className="p-4 pt-0">
                <Link href="/contact" className="btn-main w-full justify-center text-sm py-3.5">
                  Start a Project <ArrowRight size={14} strokeWidth={2} />
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}