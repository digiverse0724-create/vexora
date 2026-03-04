'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'

const STEPS = [
  { num: '01', title: 'Discovery & Strategy',       icon: '🔍', desc: 'We start with a deep-dive into your business, goals, audience, and existing systems. We define the problem clearly before proposing any solution.' },
  { num: '02', title: 'Architecture & Planning',    icon: '📐', desc: 'We design the technical architecture, define the stack, plan sprints, and create wireframes or system diagrams before writing a single line of code.' },
  { num: '03', title: 'Engineering & Build',        icon: '⚡', desc: 'Our engineers build your system iteratively with regular check-ins. Clean code, documented APIs, and tested components at every stage.' },
  { num: '04', title: 'QA & Optimisation',          icon: '✅', desc: 'We rigorously test across devices, browsers, and load conditions. Performance tuning, SEO checks, and security audits before any launch.' },
  { num: '05', title: 'Launch & Deploy',            icon: '🚀', desc: 'We handle deployment, DNS, CDN setup, monitoring, and go-live. Zero-downtime launches with rollback plans in place from the start.' },
  { num: '06', title: 'Growth & Iteration',         icon: '📈', desc: 'Post-launch we analyse data, run experiments, and continuously improve. Your system evolves and scales as your business grows.' },
]

const WHY = [
  { icon: '📋', title: 'Weekly Updates',  desc: 'Regular progress reports and demos — you\'re always in the loop.' },
  { icon: '💬', title: 'Direct Access',   desc: 'You talk directly to the engineers building your product.'         },
  { icon: '🔄', title: 'Agile Delivery',  desc: 'Two-week sprints with working software at every checkpoint.'       },
]

export default function ProcessPage() {
  return (
    <main className="min-h-screen relative overflow-hidden" style={{ background: 'var(--bg)' }}>
      <div className="absolute inset-0 bg-hero pointer-events-none" />
      <div className="absolute inset-0 dot-grid opacity-20 pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full blur-[130px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(0,80,170,0.2), transparent 70%)' }} />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 sm:pt-36 pb-24">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22,1,0.36,1] }} className="mb-14">
          <div className="sec-label">How We Work</div>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2.4rem, 5.5vw, 4.8rem)',
            fontWeight: 600, lineHeight: 1.0, letterSpacing: '-0.01em', color: '#eef6ff', marginBottom: '0.15em' }}>
            Our Process.
          </h1>
          <h1 className="grad-main" style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2.4rem, 5.5vw, 4.8rem)',
            fontWeight: 300, fontStyle: 'italic', lineHeight: 1.0, letterSpacing: '0', marginBottom: '1.4rem', display: 'block',
            filter: 'drop-shadow(0 0 28px rgba(0,200,240,0.28))' }}>
            No Surprises.
          </h1>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: 'clamp(1rem, 1.5vw, 1.1rem)',
            lineHeight: 1.75, color: 'rgba(140,195,225,0.6)', maxWidth: '520px' }}>
            Every project follows a proven engineering process — transparent, collaborative,
            and always outcome-focused. You always know exactly where things stand.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-[26px] top-2 bottom-16 w-px hidden sm:block"
            style={{ background: 'linear-gradient(to bottom, rgba(0,200,240,0.35), rgba(0,80,170,0.2), transparent)' }} />

          <div className="flex flex-col gap-5">
            {STEPS.map((step, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.08, ease: [0.22,1,0.36,1] }}
                className="flex gap-5 sm:gap-7">
                {/* Icon */}
                <div className="flex-shrink-0 w-[52px] h-[52px] rounded-2xl flex items-center justify-center text-xl relative z-10"
                  style={{ background: 'rgba(0,200,240,0.07)', border: '1px solid rgba(0,200,240,0.18)' }}>
                  {step.icon}
                </div>
                {/* Card */}
                <div className="flex-1 rounded-2xl p-5 sm:p-6 card-v">
                  <div className="flex items-center gap-3 mb-2">
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 500,
                      color: '#00c8f0', filter: 'drop-shadow(0 0 6px rgba(0,200,240,0.5))' }}>
                      {step.num}
                    </span>
                    <div style={{ height: '1px', width: '20px', background: 'rgba(0,200,240,0.25)', flexShrink: 0 }} />
                    <h3 style={{ fontFamily: 'var(--font-sans)', fontSize: 'clamp(15px, 1.5vw, 17px)',
                      fontWeight: 600, color: '#eef6ff', letterSpacing: '-0.01em', margin: 0 }}>
                      {step.title}
                    </h3>
                  </div>
                  <p style={{ fontFamily: 'var(--font-sans)', fontSize: '13px', lineHeight: 1.68,
                    color: 'rgba(140,195,225,0.48)', margin: 0 }}>
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Why it works */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} className="mt-12 rounded-2xl p-6 sm:p-8"
          style={{ background: 'linear-gradient(135deg, rgba(0,80,170,0.14), rgba(0,200,240,0.06))',
            border: '1px solid rgba(0,200,240,0.14)', backdropFilter: 'blur(20px)' }}>
          <div className="sec-label">Why It Works</div>
          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.4rem, 2.5vw, 2rem)',
            fontWeight: 600, color: '#eef6ff', letterSpacing: '-0.01em', marginBottom: '1.2rem' }}>
            No Black Boxes. No Surprises.
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {WHY.map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="text-xl flex-shrink-0">{item.icon}</span>
                <div>
                  <div style={{ fontFamily: 'var(--font-sans)', fontSize: '13px', fontWeight: 600,
                    color: '#eef6ff', marginBottom: '3px' }}>{item.title}</div>
                  <div style={{ fontFamily: 'var(--font-sans)', fontSize: '12px',
                    color: 'rgba(140,195,225,0.4)', lineHeight: 1.55 }}>{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <div className="mt-14 text-center">
          <p style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.3rem, 2.5vw, 2rem)',
            fontWeight: 500, fontStyle: 'italic', color: 'rgba(238,246,255,0.6)', marginBottom: '1.5rem' }}>
            Ready to start your project?
          </p>
          <Link href="/contact" className="btn-main px-10 py-4 text-sm">
            Start Your Project <ArrowRight size={15} strokeWidth={2} />
          </Link>
        </div>
      </div>
    </main>
  )
}