'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function CTA() {
  return (
    <section className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 90% 70% at 50% 50%, rgba(0,80,170,0.18) 0%, transparent 65%),
            radial-gradient(ellipse 55% 55% at 15% 20%, rgba(0,200,240,0.1) 0%, transparent 55%),
            radial-gradient(ellipse 55% 55% at 85% 80%, rgba(0,80,170,0.1) 0%, transparent 55%),
            #03111f
          `,
        }}
      />
      <div className="absolute inset-0 dot-grid opacity-20 pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22,1,0.36,1] }}
          viewport={{ once: true }}
        >
          {/* Badge */}
          <div
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-8"
            style={{ background: 'rgba(0,80,170,0.14)', border: '1px solid rgba(0,200,240,0.18)' }}
          >
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#00c8f0', opacity: 0.8 }} />
            <span
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '10px',
                fontWeight: 600,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'rgba(0,200,240,0.7)',
              }}
            >
              Ready to Scale?
            </span>
          </div>

          {/* Heading — serif */}
          <h2
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(2.2rem, 5.5vw, 4.5rem)',
              fontWeight: 600,
              lineHeight: 1.05,
              letterSpacing: '-0.01em',
              color: '#eef6ff',
              marginBottom: '0.2em',
            }}
          >
            Ready to Build<br />
            <span className="grad-main" style={{ filter: 'drop-shadow(0 0 28px rgba(0,200,240,0.28))' }}>
              Something Exceptional?
            </span>
          </h2>

          {/* Body */}
          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 'clamp(0.95rem, 1.4vw, 1.08rem)',
              fontWeight: 400,
              lineHeight: 1.72,
              color: 'rgba(140,195,225,0.55)',
              maxWidth: '480px',
              margin: '1.5rem auto 2.5rem',
            }}
          >
            Let's engineer systems that turn technology into measurable growth.
            Every great product starts with a conversation.
          </p>

          {/* Image strip */}
          <div className="flex gap-3 justify-center mb-10 overflow-hidden">
            {[
              'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=300&q=80&auto=format',
              'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=300&q=80&auto=format',
              'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=300&q=80&auto=format',
            ].map((src, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="overflow-hidden rounded-xl flex-shrink-0"
                style={{
                  width: 'clamp(90px, 12vw, 140px)',
                  height: 'clamp(60px, 8vw, 95px)',
                  border: '1px solid rgba(0,200,240,0.1)',
                  boxShadow: '0 0 18px rgba(0,80,170,0.25)',
                }}
              >
                <img src={src} alt="" className="w-full h-full object-cover" />
              </motion.div>
            ))}
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <Link href="/contact" className="btn-main px-9 py-3.5">
              Start a Project <ArrowRight size={15} strokeWidth={2} />
            </Link>
            <Link href="/services" className="btn-ghost px-9 py-3.5">
              View Services
            </Link>
          </div>

          {/* Trust badges */}
          <div
            className="mt-10 flex flex-wrap justify-center gap-5"
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '10px',
              fontWeight: 600,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
            }}
          >
            {[
              'No Templates',
              'Custom Solutions',
              'Outcome-Driven',
              '24/7 Uptime',
            ].map((item, i) => (
              <span
                key={i}
                className="flex items-center gap-2"
                style={{ color: 'rgba(0,200,240,0.45)' }}
              >
                <span
                  style={{
                    width: 4, height: 4, borderRadius: '50%',
                    background: 'rgba(0,200,240,0.5)',
                    display: 'inline-block',
                  }}
                />
                {item}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}