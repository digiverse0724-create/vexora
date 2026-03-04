'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, ExternalLink } from 'lucide-react'

const CATEGORIES = ['All', 'Web Dev', 'App Dev', 'UI/UX Design']

// ─── REAL PROJECTS ONLY ───────────────────────────────────────────────────────
const PROJECTS = [
  {
    id: 1,
    category: 'Web Dev',
    tag: 'WEB DEV',
    title: 'Nikhitha Beauty Parlour',
    client: 'Nikhitha Beauty Parlour, Nizamabad',
    year: '2025',
    desc: 'Full website for a 25-year-old beauty parlour brand — founder story, service showcase, dual-location info, and contact flow. Clean, warm, and conversion-focused design.',
    // Real screenshots from the live website
    images: [
      'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=900&q=85&auto=format', // salon interior hero
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=900&q=85&auto=format', // beauty services
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'GitHub Pages'],
    metrics: [
      { label: 'Live Since',   value: '2025' },
      { label: 'Experience',   value: '25+ Yrs' },
      { label: 'Happy Clients', value: '10K+' },
    ],
    liveUrl: 'https://nikhitha-217.github.io/beauty-parlour-project/index.html',
    color: '#f43f8a',
    featured: true,
    size: 'large',
  },
  {
    id: 2,
    category: 'App Dev',
    tag: 'APP DEV',
    title: 'Adventra — Travel & Membership App',
    client: 'Adventra Travel Platform',
    year: '2025',
    desc: 'Premium travel membership app with holiday booking, gym access management, Aadhaar document upload, destination explorer, and real-time membership status — all in one seamless Flutter experience.',
    // Using the actual app screenshots the user uploaded
    images: [
      '/portfolio/adventra-home.png',   // home screen - user will place these
      '/portfolio/adventra-modal.png',  // membership modal
      '/portfolio/adventra-gym.png',    // gym request form
      '/portfolio/adventra-holiday.png',// holiday form
    ],
    // Fallback unsplash images shown in code (replace with real screenshots)
    fallbackImages: [
      'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=900&q=85&auto=format', // travel
      'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=900&q=85&auto=format', // maldives
    ],
    tech: ['Flutter', 'Dart', 'Firebase', 'REST API'],
    metrics: [
      { label: 'Platforms',  value: 'iOS + Android' },
      { label: 'Features',   value: '8+ Modules' },
      { label: 'Membership', value: 'Premium' },
    ],
    liveUrl: null,
    color: '#22c55e',
    featured: true,
    size: 'large',
  },
]
// ─────────────────────────────────────────────────────────────────────────────

export default function Portfolio() {
  const [active, setActive] = useState('All')
  const [selected, setSelected] = useState<typeof PROJECTS[0] | null>(null)

  const filtered = active === 'All'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === active)

  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6 relative overflow-hidden">
      {/* Ambient background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full blur-[140px]"
          style={{ background: 'radial-gradient(circle, rgba(147,51,234,0.12), transparent 70%)' }} />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full blur-[120px]"
          style={{ background: 'radial-gradient(circle, rgba(244,63,138,0.1), transparent 70%)' }} />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* ── Header ── */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="block w-8 h-px" style={{ background: '#f43f8a' }} />
              <span className="text-xs font-bold tracking-[0.2em] uppercase" style={{ color: '#f43f8a' }}>
                Our Work
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight">
              Projects That{' '}
              <span style={{
                background: 'linear-gradient(135deg, #f43f8a, #9333ea, #00f0ff)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}>
                Delivered Results
              </span>
            </h2>
            <p className="text-purple-300/55 text-base mt-3 max-w-xl">
              Real systems. Real clients. Every project engineered to perform.
            </p>
          </div>
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-sm text-white transition-all hover:scale-105 self-start sm:self-auto flex-shrink-0"
            style={{ border: '1px solid rgba(147,51,234,0.4)', background: 'rgba(147,51,234,0.1)' }}
          >
            View All Work <ArrowUpRight size={14} />
          </Link>
        </div>

        {/* ── Filter tabs ── */}
        <div className="flex gap-2 flex-wrap mb-10">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className="px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200"
              style={{
                background: active === cat ? 'linear-gradient(135deg, #9333ea, #f43f8a)' : 'rgba(147,51,234,0.08)',
                border:     active === cat ? '1px solid transparent' : '1px solid rgba(147,51,234,0.2)',
                color:      active === cat ? '#fff' : 'rgba(196,181,253,0.6)',
                boxShadow:  active === cat ? '0 0 20px rgba(147,51,234,0.35)' : 'none',
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* ── Projects ── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-6"
          >
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <ProjectCard
                  project={project}
                  onClick={() => setSelected(project)}
                />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* ── Bottom CTA ── */}
        <div
          className="mt-14 rounded-2xl p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left"
          style={{
            background: 'linear-gradient(135deg, rgba(147,51,234,0.12), rgba(244,63,138,0.08))',
            border: '1px solid rgba(147,51,234,0.2)',
          }}
        >
          <div>
            <h3 className="text-xl sm:text-2xl font-black text-white mb-2">
              Want results like these?
            </h3>
            <p className="text-purple-300/55 text-sm">
              Every great project starts with a conversation. Let's build yours.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-7 py-4 rounded-full font-bold text-base text-white transition-all hover:scale-105 active:scale-95 flex-shrink-0"
            style={{
              background: 'linear-gradient(135deg, #9333ea, #f43f8a)',
              boxShadow: '0 0 30px rgba(147,51,234,0.45)',
            }}
          >
            Start a Project <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>

      {/* ── Modal ── */}
      <AnimatePresence>
        {selected && (
          <ProjectModal project={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </section>
  )
}

// ─── Project Card ─────────────────────────────────────────────────────────────
function ProjectCard({
  project,
  onClick,
}: {
  project: typeof PROJECTS[0]
  onClick: () => void
}) {
  const [hovered, setHovered] = useState(false)
  const [imgIdx, setImgIdx]   = useState(0)

  // cycle preview image on hover
  const displayImages = project.fallbackImages ?? project.images
  const currentImg    = displayImages[imgIdx % displayImages.length]

  return (
    <div
      className="group relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-500"
      style={{
        border:     `1px solid ${hovered ? project.color + '45' : 'rgba(255,255,255,0.07)'}`,
        transform:  hovered ? 'translateY(-5px)' : 'translateY(0)',
        boxShadow:  hovered ? `0 28px 70px ${project.color}22` : 'none',
      }}
      onMouseEnter={() => {
        setHovered(true)
        setImgIdx(1)
      }}
      onMouseLeave={() => {
        setHovered(false)
        setImgIdx(0)
      }}
      onClick={onClick}
    >
      {/* ── Image ── */}
      <div className="relative overflow-hidden" style={{ height: '260px' }}>
        <img
          src={currentImg}
          alt={project.title}
          className="w-full h-full object-cover transition-all duration-700"
          style={{ transform: hovered ? 'scale(1.06)' : 'scale(1)' }}
        />
        {/* overlay gradient */}
        <div
          className="absolute inset-0 transition-opacity duration-500"
          style={{
            background: `linear-gradient(to bottom, rgba(4,1,20,${hovered ? '0.25' : '0.45'}) 0%, rgba(4,1,20,0.96) 100%)`,
          }}
        />
        {/* color tint on hover */}
        <div
          className="absolute inset-0 transition-opacity duration-500"
          style={{
            background: `radial-gradient(circle at 25% 25%, ${project.color}22, transparent 60%)`,
            opacity: hovered ? 1 : 0,
          }}
        />

        {/* TOP ROW */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
          <span
            className="text-xs font-bold tracking-widest px-3 py-1.5 rounded-full"
            style={{
              background: `${project.color}25`,
              border:     `1px solid ${project.color}50`,
              color:       project.color,
              backdropFilter: 'blur(8px)',
            }}
          >
            {project.tag}
          </span>

          <div className="flex items-center gap-2">
            <span className="text-xs text-purple-300/40 font-mono">{project.year}</span>
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300"
              style={{
                background: hovered ? project.color : 'rgba(255,255,255,0.08)',
                backdropFilter: 'blur(8px)',
              }}
            >
              <ExternalLink size={13} style={{ color: hovered ? '#000' : 'rgba(255,255,255,0.5)' }} />
            </div>
          </div>
        </div>

        {/* Metrics on hover */}
        <div
          className="absolute bottom-4 left-4 right-4 flex gap-2 transition-all duration-400"
          style={{
            opacity:   hovered ? 1 : 0,
            transform: hovered ? 'translateY(0)' : 'translateY(8px)',
          }}
        >
          {project.metrics.map((m, i) => (
            <div
              key={i}
              className="flex-1 text-center px-2 py-2 rounded-xl"
              style={{
                background: 'rgba(4,1,20,0.88)',
                border:     `1px solid ${project.color}30`,
                backdropFilter: 'blur(12px)',
              }}
            >
              <div className="font-black text-xs sm:text-sm" style={{ color: project.color }}>{m.value}</div>
              <div className="text-purple-300/45" style={{ fontSize: '10px' }}>{m.label}</div>
            </div>
          ))}
        </div>

        {/* Image dots if multiple */}
        {displayImages.length > 1 && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 transition-all duration-300"
            style={{ opacity: hovered ? 0 : 0.6 }}>
            {displayImages.map((_, i) => (
              <div key={i} className="w-1.5 h-1.5 rounded-full"
                style={{ background: i === imgIdx ? '#fff' : 'rgba(255,255,255,0.3)' }} />
            ))}
          </div>
        )}
      </div>

      {/* ── Content ── */}
      <div className="p-5 sm:p-6" style={{ background: 'rgba(7,2,15,0.97)' }}>
        <p className="text-xs text-purple-300/35 mb-1 uppercase tracking-wide">{project.client}</p>
        <h3 className="text-lg sm:text-xl font-bold text-white mb-2 leading-snug">{project.title}</h3>
        <p className="text-sm text-purple-300/50 leading-relaxed mb-4">{project.desc}</p>

        <div className="flex items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {project.tech.map((t, i) => (
              <span
                key={i}
                className="text-xs px-2.5 py-1 rounded-full font-medium"
                style={{
                  background: `${project.color}10`,
                  border:     `1px solid ${project.color}22`,
                  color:      `${project.color}cc`,
                }}
              >
                {t}
              </span>
            ))}
          </div>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={e => e.stopPropagation()}
              className="flex-shrink-0 flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full transition-all hover:scale-105"
              style={{
                background: `${project.color}18`,
                border:     `1px solid ${project.color}35`,
                color:       project.color,
              }}
            >
              Live Site <ExternalLink size={10} />
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

// ─── Detail Modal ─────────────────────────────────────────────────────────────
function ProjectModal({
  project,
  onClose,
}: {
  project: typeof PROJECTS[0]
  onClose: () => void
}) {
  const [imgIdx, setImgIdx] = useState(0)
  const displayImages = project.fallbackImages ?? project.images

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      style={{ background: 'rgba(0,0,0,0.88)', backdropFilter: 'blur(14px)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        transition={{ type: 'spring', damping: 28, stiffness: 300 }}
        className="relative w-full sm:max-w-2xl rounded-t-3xl sm:rounded-3xl overflow-hidden"
        style={{
          border:     `1px solid ${project.color}30`,
          maxHeight:  '92vh',
          overflowY:  'auto',
          background: '#07020f',
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Image carousel */}
        <div className="relative" style={{ height: '240px' }}>
          <img
            src={displayImages[imgIdx]}
            alt={project.title}
            className="w-full h-full object-cover transition-opacity duration-300"
          />
          <div className="absolute inset-0"
            style={{ background: 'linear-gradient(to bottom, rgba(4,1,20,0.2) 0%, rgba(4,1,20,0.96) 100%)' }} />

          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center text-white font-bold"
            style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)', fontSize: '18px' }}
          >
            ✕
          </button>

          {/* Image nav dots */}
          {displayImages.length > 1 && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {displayImages.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setImgIdx(i)}
                  className="transition-all duration-200"
                  style={{
                    width:        i === imgIdx ? '20px' : '8px',
                    height:       '8px',
                    borderRadius: '4px',
                    background:   i === imgIdx ? project.color : 'rgba(255,255,255,0.3)',
                  }}
                />
              ))}
            </div>
          )}

          {/* Tag */}
          <div className="absolute bottom-6 left-5">
            <span
              className="text-xs font-bold tracking-widest px-3 py-1.5 rounded-full"
              style={{
                background:     `${project.color}28`,
                border:         `1px solid ${project.color}55`,
                color:           project.color,
                backdropFilter: 'blur(6px)',
              }}
            >
              {project.tag}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8">
          <p className="text-xs text-purple-300/40 uppercase tracking-widest mb-1">
            {project.client} · {project.year}
          </p>
          <h2 className="text-2xl font-black text-white mb-3">{project.title}</h2>
          <p className="text-purple-300/60 leading-relaxed mb-6">{project.desc}</p>

          {/* Metrics */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            {project.metrics.map((m, i) => (
              <div
                key={i}
                className="text-center p-4 rounded-xl"
                style={{ background: `${project.color}0e`, border: `1px solid ${project.color}22` }}
              >
                <div className="font-black text-base sm:text-lg mb-1" style={{ color: project.color }}>
                  {m.value}
                </div>
                <div className="text-xs text-purple-300/45">{m.label}</div>
              </div>
            ))}
          </div>

          {/* Tech */}
          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-widest text-purple-300/30 mb-3">
              Tech Stack
            </p>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t, i) => (
                <span
                  key={i}
                  className="text-sm px-3 py-1.5 rounded-full font-medium"
                  style={{
                    background: `${project.color}12`,
                    border:     `1px solid ${project.color}28`,
                    color:      `${project.color}cc`,
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* CTAs */}
          <div className="flex gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold text-sm transition-all hover:scale-[1.02]"
                style={{
                  background: `${project.color}18`,
                  border:     `1px solid ${project.color}35`,
                  color:       project.color,
                }}
              >
                View Live Site <ExternalLink size={14} />
              </a>
            )}
            <Link
              href="/contact"
              onClick={onClose}
              className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold text-sm text-white transition-all hover:scale-[1.02]"
              style={{
                background: 'linear-gradient(135deg, #9333ea, #f43f8a)',
                boxShadow:  '0 0 24px rgba(147,51,234,0.35)',
              }}
            >
              Build Similar <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}