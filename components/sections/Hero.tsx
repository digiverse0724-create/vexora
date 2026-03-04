'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Play } from 'lucide-react'
import { useRef } from 'react'


const MARQUEE = [
  'Web Engineering', 'App Development', 'Growth Systems',
  'Custom Software', 'UI/UX Design', 'Automation',
  'Digital Transformation', 'SEO & Performance',
]

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const yParallax = useTransform(scrollYProgress, [0, 1], [0, 100])

  return (
    <section ref={ref} className="relative min-h-screen bg-hero overflow-hidden">
      {/* ── Atmospheric orbs ── */}
      <motion.div
        style={{ y: yParallax }}
        className="absolute inset-0 pointer-events-none"
        aria-hidden
      >
        <div
          className="absolute rounded-full blur-[130px]"
          style={{
            top: '5%', left: '0%',
            width: 'clamp(300px, 45vw, 600px)',
            height: 'clamp(300px, 45vw, 600px)',
            background: 'radial-gradient(circle, rgba(0,80,170,0.55), transparent 70%)',
          }}
        />
        <div
          className="absolute rounded-full blur-[90px]"
          style={{
            top: '20%', right: '3%',
            width: 'clamp(180px, 28vw, 380px)',
            height: 'clamp(180px, 28vw, 380px)',
            background: 'radial-gradient(circle, rgba(0,200,240,0.25), transparent 70%)',
          }}
        />
        <div
          className="absolute rounded-full blur-[100px]"
          style={{
            bottom: '10%', left: '30%',
            width: 'clamp(200px, 30vw, 400px)',
            height: 'clamp(200px, 30vw, 400px)',
            background: 'radial-gradient(circle, rgba(0,110,200,0.2), transparent 70%)',
          }}
        />
      </motion.div>

      {/* ── Subtle dot grid ── */}
      <div className="absolute inset-0 dot-grid opacity-30 pointer-events-none" aria-hidden />

      {/* ── Content ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 pb-16">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center min-h-[78vh]">

          {/* ── Left: Text ── */}
          <div className="flex flex-col">

            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22,1,0.36,1] }}
              className="inline-flex items-center gap-2 self-start mb-6 sm:mb-8 px-4 py-2 rounded-full"
              style={{
                background: 'rgba(0,80,170,0.15)',
                border: '1px solid rgba(0,200,240,0.18)',
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#00c8f0' }} />
              <span
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '10px',
                  fontWeight: 600,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'rgba(0,200,240,0.8)',
                }}
              >
                Technology &amp; Growth Engineering
              </span>
            </motion.div>

            {/* Headline — serif for luxury feel */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.07, ease: [0.22,1,0.36,1] }}
            >
              <h1
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(2.6rem, 6.5vw, 5.8rem)',
                  fontWeight: 600,
                  lineHeight: 1.0,
                  letterSpacing: '-0.01em',
                  color: '#eef6ff',
                  marginBottom: '0.15em',
                }}
              >
                We Engineer
              </h1>
              <h1
                className="grad-main"
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(2.6rem, 6.5vw, 5.8rem)',
                  fontWeight: 600,
                  lineHeight: 1.0,
                  letterSpacing: '-0.01em',
                  marginBottom: '0.15em',
                  display: 'block',
                  filter: 'drop-shadow(0 0 30px rgba(0,200,240,0.3))',
                }}
              >
                Digital Systems
              </h1>
              <h1
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(2.6rem, 6.5vw, 5.8rem)',
                  fontWeight: 300,
                  fontStyle: 'italic',
                  lineHeight: 1.0,
                  letterSpacing: '0',
                  color: 'rgba(238,246,255,0.65)',
                }}
              >
                That Scale
              </h1>
            </motion.div>

            {/* Body copy */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22, ease: [0.22,1,0.36,1] }}
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'clamp(0.95rem, 1.5vw, 1.1rem)',
                fontWeight: 400,
                lineHeight: 1.72,
                color: 'rgba(140,195,225,0.6)',
                maxWidth: '490px',
                marginTop: '1.5rem',
                marginBottom: '2.2rem',
              }}
            >
              We build end-to-end digital systems that help businesses{' '}
              <span style={{ color: 'rgba(238,246,255,0.88)', fontWeight: 500 }}>
                launch, scale, automate,
              </span>{' '}
              and convert attention into{' '}
              <span style={{ color: 'rgba(238,246,255,0.88)', fontWeight: 500 }}>
                measurable revenue.
              </span>
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.34 }}
              className="flex flex-wrap gap-3 mb-8 sm:mb-10"
            >
              <Link href="/contact" className="btn-main">
                Start a Project <ArrowRight size={15} strokeWidth={2} />
              </Link>
              <Link href="/services" className="btn-ghost">
                <Play size={12} fill="currentColor" /> View Services
              </Link>
            </motion.div>

            {/* Social proof row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="flex items-center gap-3 flex-wrap"
            >
              {/* Avatars */}
              <div className="flex -space-x-2.5">
                {[
                  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=56&q=80',
                  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=56&q=80',
                  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=56&q=80',
                  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=56&q=80',
                ].map((src, i) => (
                  <img
                    key={i} src={src} alt="client avatar"
                    className="w-7 h-7 rounded-full border-2 object-cover"
                    style={{ borderColor: 'var(--bg)' }}
                  />
                ))}
              </div>
              {/* Stars */}
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} width="11" height="11" viewBox="0 0 12 12" fill="#f5c842">
                    <path d="M6 1l1.3 2.7 3 .4-2.2 2.1.5 3L6 7.8 3.4 9.2l.5-3L1.7 4.1l3-.4z"/>
                  </svg>
                ))}
              </div>
              <span
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '12px',
                  color: 'rgba(140,195,225,0.45)',
                }}
              >
                <strong style={{ color: 'rgba(238,246,255,0.75)', fontWeight: 500 }}>12+ clients</strong>
                {' '}trust Vexora
              </span>
            </motion.div>
          </div>

          {/* ── Right: Visual ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22,1,0.36,1] }}
            className="relative hidden lg:block"
          >
            {/* Main image */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="relative rounded-2xl overflow-hidden"
              style={{
                boxShadow: '0 0 55px rgba(0,80,170,0.4), 0 28px 75px rgba(0,0,0,0.5)',
                border: '1px solid rgba(0,200,240,0.1)',
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=700&q=90&auto=format"
                alt="Digital systems dashboard"
                className="w-full object-cover"
                style={{ height: '340px' }}
              />
              {/* Subtle color overlay */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{ background: 'linear-gradient(135deg, rgba(0,80,170,0.28) 0%, rgba(0,200,240,0.08) 100%)', mixBlendMode: 'color' }}
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{ background: 'linear-gradient(to bottom, transparent 50%, rgba(2,12,23,0.8) 100%)' }}
              />
            </motion.div>

            {/* Floating card — ROI */}
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, delay: 0.6, ease: 'easeInOut' }}
              className="absolute -bottom-5 -left-6 card-glass flex items-center gap-3 px-4 py-3.5"
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
                style={{ background: 'rgba(0,200,240,0.1)', border: '1px solid rgba(0,200,240,0.18)' }}
              >
                📈
              </div>
              <div>
                <div
                  className="text-stat leading-none mb-0.5"
                  style={{ fontSize: '22px', color: '#00c8f0', filter: 'drop-shadow(0 0 6px rgba(0,200,240,0.45))' }}
                >
                  +320%
                </div>
                <div style={{ fontFamily: 'var(--font-sans)', fontSize: '11px', color: 'rgba(140,195,225,0.5)' }}>
                  Average ROI
                </div>
              </div>
            </motion.div>

            {/* Floating card — Launched */}
            <motion.div
              animate={{ y: [0, -9, 0] }}
              transition={{ duration: 5, repeat: Infinity, delay: 0.2, ease: 'easeInOut' }}
              className="absolute -top-4 -right-5 card-glass flex items-center gap-3 px-4 py-3.5"
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
                style={{ background: 'rgba(0,200,240,0.1)', border: '1px solid rgba(0,200,240,0.18)' }}
              >
                🚀
              </div>
              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '13px',
                    fontWeight: 600,
                    color: '#eef6ff',
                    letterSpacing: '-0.01em',
                  }}
                >
                  12+ Launched
                </div>
                <div style={{ fontFamily: 'var(--font-sans)', fontSize: '11px', color: 'rgba(140,195,225,0.5)' }}>
                  Systems &amp; growing
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>


      </div>

      {/* ── Marquee strip ── */}
      <div
        className="mt-10 overflow-hidden py-3 border-y"
        style={{
          borderColor: 'rgba(0,200,240,0.08)',
          background: 'rgba(0,80,170,0.04)',
        }}
      >
        <div className="flex mq whitespace-nowrap">
          {[...MARQUEE, ...MARQUEE].map((item, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-2.5 px-6"
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '11px',
                fontWeight: 500,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: i % 2 === 0 ? 'rgba(0,200,240,0.55)' : 'rgba(100,170,210,0.35)',
              }}
            >
              <span
                style={{
                  width: 3, height: 3, borderRadius: '50%', flexShrink: 0,
                  background: 'rgba(0,200,240,0.4)',
                  display: 'inline-block',
                }}
              />
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}