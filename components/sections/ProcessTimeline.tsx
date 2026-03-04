'use client'

import { motion } from 'framer-motion'
import { Search, PenTool, Code2, CheckCircle, Rocket, TrendingUp } from 'lucide-react'

const STEPS = [
  { num: '01', icon: Search, title: 'Discovery & Strategy', desc: 'Deep understanding of your business, goals, and market. We map your exact needs before a single line of code is written.', color: '#00f0ff', emoji: '🔍' },
  { num: '02', icon: PenTool, title: 'Design & Architecture', desc: 'Every layout, component, and flow is engineered for usability, conversions, and scalability.', color: '#9333ea', emoji: '🎨' },
  { num: '03', icon: Code2, title: 'Development & Engineering', desc: 'Clean code. Scalable architecture. React, Next.js, Node, and modern stacks — built to perform.', color: '#b8ff3f', emoji: '⚡' },
  { num: '04', icon: CheckCircle, title: 'Quality Assurance', desc: 'Rigorous testing across devices, browsers, and edge cases. We ship only when it\'s truly ready.', color: '#ffd60a', emoji: '✅' },
  { num: '05', icon: Rocket, title: 'Launch & Deployment', desc: 'Zero-downtime deployments, cloud infrastructure, and full go-live support. We own the launch.', color: '#f43f8a', emoji: '🚀' },
  { num: '06', icon: TrendingUp, title: 'Optimization & Growth', desc: 'Post-launch, we optimize for performance, conversions, and SEO. Your system is a living asset.', color: '#ff6d3b', emoji: '📈' },
]

export default function ProcessTimeline() {
  return (
    <section className="py-28 px-6 bg-section-3 relative overflow-hidden">
      {/* BG decoration */}
      <div className="absolute inset-0 dot-grid opacity-30 pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="sec-label justify-center">How We Work</div>
          <h2 className="font-black leading-tight mb-5" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
            A Proven Process For<br />
            <span className="grad-cool">Digital Excellence</span>
          </h2>
          <p className="text-purple-300/55 max-w-md mx-auto">
            Structured execution focused on clarity, scalability, and results.
          </p>
        </motion.div>

        {/* Steps grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {STEPS.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="card-v p-6 group relative overflow-hidden"
            >
              {/* BG accent */}
              <div className="absolute top-0 right-0 w-32 h-32 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `radial-gradient(circle, ${step.color}12, transparent 70%)` }} />

              {/* Number + emoji */}
              <div className="flex items-start justify-between mb-5">
                <span className="text-6xl font-black leading-none" style={{
                  background: `linear-gradient(135deg, ${step.color}40, ${step.color}10)`,
                  WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
                }}>
                  {step.num}
                </span>
                <span className="text-2xl">{step.emoji}</span>
              </div>

              {/* Icon + Title */}
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: `${step.color}15`, border: `1px solid ${step.color}30` }}>
                  <step.icon size={14} style={{ color: step.color }} />
                </div>
                <h3 className="font-bold text-sm text-white">{step.title}</h3>
              </div>

              <p className="text-purple-300/55 text-sm leading-relaxed">{step.desc}</p>

              {/* Bottom bar */}
              <div className="mt-5 h-0.5 rounded-full" style={{ background: `linear-gradient(90deg, ${step.color}60, ${step.color}10)` }} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}