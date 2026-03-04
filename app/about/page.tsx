'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'

const VALUES = [
  { icon: '⚡', title: 'Engineering-First',  desc: 'Every decision is driven by performance, scalability, and long-term maintainability — not aesthetics alone.' },
  { icon: '🎯', title: 'Outcome-Driven',     desc: 'We measure success by your business results — revenue, retention, conversions — not deliverable checkboxes.' },
  { icon: '🔒', title: 'No Templates',       desc: 'Every system is built from the ground up for your specific business needs. Zero cookie-cutter solutions.' },
  { icon: '🚀', title: 'Built to Scale',     desc: 'We architect systems that grow with your business — from day 1 to 1M users without rebuilding from scratch.' },
]

const STATS = [
  { num: '12+',  label: 'Systems Built'    },
  { num: '98%',  label: 'Client Retention' },
  { num: '3M+',  label: 'Users Reached'    },
  { num: '24/7', label: 'Uptime SLA'       },
]

const SERVICES_LIST = [
  { title: 'Web Engineering',  desc: 'Fast, SEO-optimised, conversion-ready websites and web apps'  },
  { title: 'App Development',  desc: 'iOS & Android apps from MVP to full production platforms'      },
  { title: 'Custom Software',  desc: 'CRM, ERP, dashboards, automation built for your business'      },
  { title: 'UI/UX Design',     desc: 'Premium interfaces in Figma — wireframes to dev-ready screens' },
  { title: 'Growth Systems',   desc: 'Funnels, ads, SEO & analytics that drive measurable revenue'   },
  { title: 'Automation',       desc: 'Replace manual workflows with scalable automated pipelines'    },
]

export default function AboutPage() {
  return (
    <main className="min-h-screen relative overflow-hidden" style={{ background: 'var(--bg)' }}>
      <div className="absolute inset-0 bg-hero pointer-events-none" />
      <div className="absolute inset-0 dot-grid opacity-20 pointer-events-none" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full blur-[130px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,80,170,0.28), transparent 70%)' }} />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 sm:pt-36 pb-24">

        {/* Hero */}
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22,1,0.36,1] }} className="mb-16">
          <div className="sec-label">About Us</div>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2.4rem, 5.5vw, 4.8rem)',
            fontWeight: 600, lineHeight: 1.0, letterSpacing: '-0.01em', color: '#eef6ff', marginBottom: '0.15em' }}>
            We're Not an Agency.
          </h1>
          <h1 className="grad-main" style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2.4rem, 5.5vw, 4.8rem)',
            fontWeight: 600, lineHeight: 1.0, letterSpacing: '-0.01em', marginBottom: '1.5rem', display: 'block',
            filter: 'drop-shadow(0 0 28px rgba(0,200,240,0.28))' }}>
            We're an Engineering Studio.
          </h1>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: 'clamp(1rem, 1.5vw, 1.1rem)',
            lineHeight: 1.75, color: 'rgba(140,195,225,0.6)', maxWidth: '620px' }}>
            Vexora is a technology and growth engineering studio based in Hyderabad. We build end-to-end
            digital systems — web platforms, mobile apps, custom software, and growth funnels.
            We don't do templates. We engineer custom solutions that actually scale.
          </p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-16">
          {STATS.map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              className="rounded-2xl p-5 text-center card-v">
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)',
                fontWeight: 500, color: '#00c8f0', lineHeight: 1, marginBottom: '6px',
                filter: 'drop-shadow(0 0 10px rgba(0,200,240,0.45))' }}>{s.num}</div>
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: '11px', fontWeight: 600,
                letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(140,195,225,0.4)' }}>
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Values */}
        <div className="mb-16">
          <div className="sec-label">Our Values</div>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.8rem, 3.5vw, 3rem)',
            fontWeight: 600, letterSpacing: '-0.01em', color: '#eef6ff', marginBottom: '2rem' }}>
            How We Think
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {VALUES.map((v, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                className="rounded-2xl p-6 card-v">
                <span className="text-2xl mb-3 block">{v.icon}</span>
                <h3 style={{ fontFamily: 'var(--font-sans)', fontSize: '16px', fontWeight: 600,
                  color: '#eef6ff', marginBottom: '8px', letterSpacing: '-0.01em' }}>{v.title}</h3>
                <p style={{ fontFamily: 'var(--font-sans)', fontSize: '13px', lineHeight: 1.68, color: 'rgba(140,195,225,0.45)' }}>
                  {v.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* What we build */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} className="rounded-2xl p-6 sm:p-8 mb-16 card-v">
          <div className="sec-label">What We Build</div>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.5rem, 3vw, 2.4rem)',
            fontWeight: 600, color: '#eef6ff', letterSpacing: '-0.01em', marginBottom: '1.5rem' }}>
            End-to-End Digital Systems
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-6 gap-y-5">
            {SERVICES_LIST.map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{ background: '#00c8f0', boxShadow: '0 0 6px rgba(0,200,240,0.6)' }} />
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
        <div className="text-center">
          <p style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.3rem, 2.5vw, 2rem)',
            fontWeight: 500, fontStyle: 'italic', color: 'rgba(238,246,255,0.6)', marginBottom: '1.5rem' }}>
            Ready to work with a studio that delivers?
          </p>
          <Link href="/contact" className="btn-main px-10 py-4 text-sm">
            Work With Us <ArrowRight size={15} strokeWidth={2} />
          </Link>
        </div>
      </div>
    </main>
  )
}