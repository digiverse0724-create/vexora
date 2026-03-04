'use client'

import { motion } from 'framer-motion'
import { Target, Cpu, BarChart3, Shield } from 'lucide-react'

const PILLARS = [
  { icon: Target, title: 'Outcome-Driven', desc: 'We measure success by business results, not deliverables.', color: '#00f0ff' },
  { icon: Cpu, title: 'Engineering-First', desc: 'Clean architecture, scalable systems, zero shortcuts.', color: '#9333ea' },
  { icon: BarChart3, title: 'Growth-Oriented', desc: 'Systems that compound over time, not stagnate at launch.', color: '#f43f8a' },
  { icon: Shield, title: 'Full Accountability', desc: 'One team. End-to-end ownership from strategy to deployment.', color: '#ffd60a' },
]

export default function Philosophy() {
  return (
    <section className="py-28 px-6 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 80% 80% at 30% 50%, rgba(147,51,234,0.12) 0%, transparent 60%)' }} />

      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT — Image collage */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative h-[520px] hidden lg:block"
          >
            {/* Main image */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-0 rounded-2xl overflow-hidden"
              style={{ boxShadow: '0 0 80px rgba(147,51,234,0.35), 0 40px 80px rgba(0,0,0,0.5)' }}
            >
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=700&q=90&auto=format"
                alt="Vexora team"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(147,51,234,0.4) 0%, rgba(244,63,138,0.2) 100%)', mixBlendMode: 'color' }} />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(7,2,15,0.8) 0%, transparent 50%)' }} />
            </motion.div>

            {/* Floating stats card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              viewport={{ once: true }}
              animate={{ y: [0, -8, 0] }}
              className="absolute -bottom-5 -right-6 card-v p-5 w-52"
              style={{ zIndex: 10 }}
            >
              <div className="text-xs text-purple-400/60 uppercase tracking-widest mb-3 font-bold">Our Results</div>
              {[
                { label: 'Client Retention', val: '98%', color: '#00f0ff' },
                { label: 'Systems Delivered', val: '50+', color: '#9333ea' },
                { label: 'Users Reached', val: '3M+', color: '#f43f8a' },
              ].map((r, i) => (
                <div key={i} className="flex justify-between items-center py-2 border-b last:border-0" style={{ borderColor: 'rgba(147,51,234,0.15)' }}>
                  <span className="text-xs text-purple-300/60">{r.label}</span>
                  <span className="text-sm font-black" style={{ color: r.color }}>{r.val}</span>
                </div>
              ))}
            </motion.div>

            {/* Small accent image */}
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute -top-4 -right-4 w-36 h-24 rounded-xl overflow-hidden"
              style={{ boxShadow: '0 0 30px rgba(0,240,255,0.35)' }}
            >
              <img src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=300&q=85&auto=format" alt="Office" className="w-full h-full object-cover" />
              <div className="absolute inset-0" style={{ background: 'rgba(0,240,255,0.25)', mixBlendMode: 'color' }} />
            </motion.div>
          </motion.div>

          {/* RIGHT — Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="sec-label">Our Philosophy</div>
            <h2 className="font-black leading-tight mb-6" style={{ fontSize: 'clamp(2rem, 4.5vw, 3.2rem)' }}>
              Technology Should<br />
              <span className="grad-warm">Drive Business.</span><br />
              Not The Other Way.
            </h2>
            <p className="text-purple-300/60 text-lg leading-relaxed mb-6">
              Vexora is a technology and growth engineering company. We build end-to-end digital systems — not isolated services.
            </p>
            <p className="text-purple-300/40 leading-relaxed mb-10">
              Every engagement is designed around one goal: turning technology and traffic into measurable business outcomes.
            </p>

            {/* Pillars grid */}
            <div className="grid grid-cols-2 gap-4">
              {PILLARS.map((p, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="card-v p-4 group"
                >
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform"
                    style={{ background: `${p.color}15`, border: `1px solid ${p.color}30` }}>
                    <p.icon size={16} style={{ color: p.color }} />
                  </div>
                  <h4 className="font-bold text-sm text-white mb-1">{p.title}</h4>
                  <p className="text-purple-300/50 text-xs leading-relaxed">{p.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}