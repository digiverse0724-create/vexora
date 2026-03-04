'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Code2, Smartphone, Database, Layers, Zap, TrendingUp, ArrowUpRight } from 'lucide-react'

const SERVICES = [
  {
    icon: Code2,
    tag: 'Web Dev',
    title: 'Web Engineering Systems',
    shortDesc: 'High-performance websites that are fast, scalable, SEO-ready, and conversion-focused.',
    img: 'https://images.unsplash.com/photo-1547658719-da2b51169166?w=700&q=85&auto=format',
  },
  {
    icon: Smartphone,
    tag: 'App Dev',
    title: 'Application & Product Engineering',
    shortDesc: 'Mobile apps, web apps, and digital products designed to scale from MVP to production.',
    img: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=700&q=85&auto=format',
  },
  {
    icon: Database,
    tag: 'Platform',
    title: 'Custom Software Platforms',
    shortDesc: 'Custom systems that replace manual chaos with automation. CRM, ERP, dashboards.',
    img: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=700&q=85&auto=format',
  },
  {
    icon: Layers,
    tag: 'Design',
    title: 'Interface & Experience Architecture',
    shortDesc: 'Interfaces that reduce friction, improve usability, and increase conversions.',
    img: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=700&q=85&auto=format',
  },
  {
    icon: Zap,
    tag: 'Automation',
    title: 'Digital Transformation & Automation',
    shortDesc: 'Replace manual processes with automated systems. Modernize operations end-to-end.',
    img: 'https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=700&q=85&auto=format',
  },
  {
    icon: TrendingUp,
    tag: 'Growth',
    title: 'Growth & Conversion Systems',
    shortDesc: 'Funnels that convert traffic into revenue. Meta Ads, Google Ads, retargeting, and ROI analytics.',
    img: 'https://plus.unsplash.com/premium_photo-1742119207785-8948a2817848?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzJ8fGdyb3d0aCUyMHNhbGVzJTIwZ3JhcGhzfGVufDB8fDB8fHww',
  },
]

export default function ServicesGrid() {
  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-section-2">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22,1,0.36,1] }}
          >
            <div className="sec-label">What We Build</div>
            <h2
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(2rem, 4.5vw, 3.8rem)',
                fontWeight: 600,
                lineHeight: 1.05,
                letterSpacing: '-0.01em',
                color: '#eef6ff',
              }}
            >
              End-to-End{' '}
              <span
                className="grad-main"
                style={{ filter: 'drop-shadow(0 0 20px rgba(0,200,240,0.25))' }}
              >
                Digital Systems
              </span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
          >
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm transition-all hover:scale-105 flex-shrink-0"
              style={{
                fontFamily: 'var(--font-sans)',
                fontWeight: 500,
                color: '#00c8f0',
                border: '1px solid rgba(0,200,240,0.22)',
                background: 'rgba(0,200,240,0.06)',
              }}
            >
              View All Services <ArrowUpRight size={14} strokeWidth={2} />
            </Link>
          </motion.div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {SERVICES.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.07, ease: [0.22,1,0.36,1] }}
              className="group relative overflow-hidden rounded-2xl cursor-pointer"
              style={{
                background: 'rgba(5,24,40,0.8)',
                border: '1px solid rgba(0,200,240,0.09)',
                transition: 'all 0.4s cubic-bezier(0.22,1,0.36,1)',
              }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLElement
                el.style.borderColor = 'rgba(0,200,240,0.28)'
                el.style.transform = 'translateY(-5px)'
                el.style.boxShadow = '0 22px 60px rgba(0,200,240,0.1), inset 0 1px 0 rgba(0,200,240,0.06)'
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLElement
                el.style.borderColor = 'rgba(0,200,240,0.09)'
                el.style.transform = 'translateY(0)'
                el.style.boxShadow = 'none'
              }}
            >
              {/* Image */}
              <div className="relative overflow-hidden" style={{ height: '200px' }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={s.img}
                  alt={s.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.07]"
                  referrerPolicy="no-referrer"
                  crossOrigin="anonymous"
                />
                {/* Dark gradient overlay */}
                <div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(to bottom, rgba(2,12,23,0.15) 0%, rgba(2,12,23,0.9) 100%)' }}
                />
                {/* Subtle cyan tint on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ background: 'radial-gradient(ellipse at 25% 25%, rgba(0,200,240,0.18), transparent 55%)' }}
                />

                {/* Top bar: icon + tag + arrow */}
                <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {/* Icon box */}
                    <div
                      className="w-8 h-8 rounded-xl flex items-center justify-center transition-all duration-300"
                      style={{
                        background: 'rgba(2,12,23,0.7)',
                        border: '1px solid rgba(0,200,240,0.2)',
                        backdropFilter: 'blur(10px)',
                      }}
                    >
                      <s.icon size={14} style={{ color: '#00c8f0' }} strokeWidth={1.8} />
                    </div>
                    {/* Tag */}
                    <span
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '10px',
                        fontWeight: 700,
                        letterSpacing: '0.18em',
                        textTransform: 'uppercase',
                        color: '#00c8f0',
                        background: 'rgba(0,200,240,0.1)',
                        border: '1px solid rgba(0,200,240,0.22)',
                        backdropFilter: 'blur(10px)',
                        padding: '3px 10px',
                        borderRadius: '100px',
                      }}
                    >
                      {s.tag}
                    </span>
                  </div>
                  {/* Arrow — visible on hover */}
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100"
                    style={{ background: '#00c8f0' }}
                  >
                    <ArrowUpRight size={12} style={{ color: '#020c17' }} strokeWidth={2.5} />
                  </div>
                </div>
              </div>

              {/* Text content */}
              <div className="p-5">
                <h3
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '15px',
                    fontWeight: 600,
                    color: '#eef6ff',
                    letterSpacing: '-0.01em',
                    lineHeight: 1.3,
                    marginBottom: '8px',
                  }}
                >
                  {s.title}
                </h3>
                <p
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '13px',
                    fontWeight: 400,
                    color: 'rgba(140,195,225,0.45)',
                    lineHeight: 1.65,
                  }}
                >
                  {s.shortDesc}
                </p>
                {/* Hover underline */}
                <div
                  className="mt-4 h-px w-0 group-hover:w-full transition-all duration-500 rounded-full"
                  style={{ background: 'linear-gradient(90deg, rgba(0,200,240,0.5), transparent)' }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}