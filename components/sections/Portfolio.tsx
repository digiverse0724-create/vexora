'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, ExternalLink, X, ArrowRight, User, Phone, ChevronDown, Send, CheckCircle2 } from 'lucide-react'

const SERVICES = [
  'Web Engineering & Development',
  'Mobile App Development (iOS & Android)',
  'Custom Software Platform',
  'UI/UX Design & Prototyping',
  'Digital Marketing & Growth',
  'E-commerce Development',
  'SEO & Performance Optimization',
  'Business Automation & Workflow',
  'API Integration & Backend',
  'Other / Not sure yet',
]

const PROJECTS = [
  {
    id: 1,
    category: 'Web Dev',
    tag: 'WEB DEV',
    title: 'Nikhitha Beauty Parlour',
    subtitle: 'Brand Website',
    client: 'Nikhitha Beauty Parlour, Nizamabad',
    year: '2025',
    desc: 'Complete brand website for a 25-year-old beauty parlour — founder story, service showcase, dual-location info, and a warm conversion-focused design.',
    longDesc: 'The client had zero digital presence despite 25 years in business. We designed and built a warm, elegant website that tells their founder story, showcases services, and helps customers find both Nizamabad locations. Mobile-first, fast-loading, deployed on GitHub Pages.',
    // Local screenshots from /public/portfolio/
    images: [
      '/portfolio/home.png',
      '/portfolio/services.png',
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'GitHub Pages'],
    metrics: [
      { label: 'Live Since',    value: '2025'  },
      { label: 'Years Brand',   value: '25+'   },
      { label: 'Happy Clients', value: '10K+'  },
    ],
    highlights: [
      'Founder biography & brand story',
      'Service showcase with category cards',
      'Dual-location contact & map info',
      'Bridal package feature section',
      'Mobile-first responsive layout',
      'Zero hosting cost — GitHub Pages',
    ],
    liveUrl: 'https://nikhitha-217.github.io/beauty-parlour-project/index.html',
    color: '#00d4ff',
  },
  {
    id: 2,
    category: 'App Dev',
    tag: 'APP DEV',
    title: 'Adventra',
    subtitle: 'Travel Membership App',
    client: 'Adventra Travel Platform',
    year: '2025',
    desc: 'Premium travel & lifestyle membership app. Members manage holiday bookings, gym access, and Aadhaar uploads — all in one polished Flutter experience.',
    longDesc: 'Adventra needed a polished app that unified holiday planning, gym access control, and membership management. We built a Flutter app with a premium dark aesthetic, Aadhaar upload flows, membership detail modals, destination explorer, and day-counter dashboards.',
    // Real Adventra app screenshots from /public/portfolio/
    images: [
      '/portfolio/adventra-home.png',
      '/portfolio/adventra-holiday.png',
      '/portfolio/adventra-gym.png',
      '/portfolio/adventra-modal.png',
    ],
    tech: ['Flutter', 'Dart', 'Firebase', 'REST API', 'Material 3'],
    metrics: [
      { label: 'Platforms',   value: 'iOS + Android' },
      { label: 'App Modules', value: '8+'            },
      { label: 'Membership',  value: 'Premium'       },
    ],
    highlights: [
      'Premium membership card with status badge',
      'Holiday & hotel booking request flow',
      'Gym access request with traveller selector',
      'Aadhaar document upload (JPG/PNG/PDF)',
      'Day counter: Total / Used / Remaining',
      'Destination explorer with photo cards',
      'Membership detail bottom sheet modal',
      'India + International trip type support',
    ],
    liveUrl: null,
    color: '#0099cc',
  },
  {
    id: 3,
    category: 'UI/UX',
    tag: 'UI / UX',
    title: 'Figma Design Systems',
    subtitle: 'UI/UX & Product Design',
    client: 'Multiple Clients',
    year: '2025',
    desc: 'End-to-end product design — wireframes, high-fidelity Figma prototypes, and scalable design systems built for web and mobile applications.',
    longDesc: 'We create complete design systems in Figma — from early wireframes to pixel-perfect high-fidelity screens. Every design is component-based, dev-hand-off-ready, and built with real user flows in mind. Covers web apps, mobile apps, dashboards, and landing pages.',
    images: [
      'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=900&q=85&auto=format',
      'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=900&q=85&auto=format',
      'https://images.unsplash.com/photo-1545235617-9465d2a55698?w=900&q=85&auto=format',
    ],
    tech: ['Figma', 'Auto Layout', 'Components', 'Prototyping', 'Dev Handoff'],
    metrics: [
      { label: 'Screens',       value: '100+'   },
      { label: 'Design System', value: 'Full'   },
      { label: 'Delivery',      value: '7 Days' },
    ],
    highlights: [
      'Full component libraries in Figma',
      'Wireframes → high-fidelity in one sprint',
      'Mobile app & web dashboard screens',
      'Interactive prototype flows',
      'Dev-ready with exact spacing & tokens',
      'Dark mode + light mode variants',
    ],
    liveUrl: null,
    color: '#a78bfa',
  },
]

// ─── Main section ─────────────────────────────────────────────────────────────
export default function Portfolio() {
  const [selected,      setSelected]      = useState<typeof PROJECTS[0] | null>(null)
  const [inquiryOpen,   setInquiryOpen]   = useState(false)
  const [inquiryProject, setInquiryProject] = useState<string>('')

  const openInquiry = (projectTitle?: string) => {
    setInquiryProject(projectTitle ?? '')
    setInquiryOpen(true)
  }

  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6 relative overflow-hidden">
      {/* Ambient */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full blur-[140px]"
          style={{ background: 'radial-gradient(circle, rgba(0,87,184,0.18), transparent 70%)' }} />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full blur-[120px]"
          style={{ background: 'radial-gradient(circle, rgba(0,212,255,0.12), transparent 70%)' }} />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="block w-8 h-px" style={{ background: '#00d4ff' }} />
              <span className="text-xs font-bold tracking-[0.2em] uppercase" style={{ color: '#00d4ff' }}>
                Our Work
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight">
              Projects That{' '}
              <span style={{
                background: 'linear-gradient(135deg, #7eeeff, #00d4ff, #0057b8)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}>
                Delivered Results
              </span>
            </h2>
            <p className="mt-3 text-base max-w-xl" style={{ color: 'rgba(180,220,240,0.55)' }}>
              Real systems. Real clients. Every project built from scratch.
            </p>
          </div>
          <Link href="/portfolio"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-sm text-white transition-all hover:scale-105 self-start sm:self-auto flex-shrink-0"
            style={{ border: '1px solid rgba(0,212,255,0.3)', background: 'rgba(0,212,255,0.07)' }}>
            View All Work <ArrowUpRight size={14} />
          </Link>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {PROJECTS.map((project, i) => (
            <motion.div key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}>
              <ProjectCard
                project={project}
                onView={() => setSelected(project)}
                onInquiry={() => openInquiry(`Similar to "${project.title}"`)}
              />
            </motion.div>
          ))}
        </div>

        {/* CTA strip */}
        <div className="mt-14 rounded-2xl p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left"
          style={{
            background: 'linear-gradient(135deg, rgba(0,87,184,0.15), rgba(0,212,255,0.08))',
            border: '1px solid rgba(0,212,255,0.18)',
          }}>
          <div>
            <h3 className="text-xl sm:text-2xl font-black text-white mb-2">Want results like these?</h3>
            <p className="text-sm" style={{ color: 'rgba(180,220,240,0.55)' }}>
              Every great project starts with a conversation. Let's build yours.
            </p>
          </div>
          <button
            onClick={() => openInquiry()}
            className="inline-flex items-center gap-2 px-7 py-4 rounded-full font-bold text-base text-white transition-all hover:scale-105 active:scale-95 flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, #0057b8, #00d4ff)', boxShadow: '0 0 30px rgba(0,212,255,0.4)' }}>
            Start a Project <ArrowUpRight size={16} />
          </button>
        </div>
      </div>

      {/* Project detail modal */}
      <AnimatePresence>
        {selected && (
          <ProjectModal
            project={selected}
            onClose={() => setSelected(null)}
            onInquiry={() => { setSelected(null); openInquiry(`Similar to "${selected.title}"`) }}
          />
        )}
      </AnimatePresence>

      {/* Inquiry / lead modal */}
      <AnimatePresence>
        {inquiryOpen && (
          <InquiryModal
            defaultService={inquiryProject}
            onClose={() => setInquiryOpen(false)}
          />
        )}
      </AnimatePresence>
    </section>
  )
}

// ─── Project Card ─────────────────────────────────────────────────────────────
function ProjectCard({
  project, onView, onInquiry,
}: {
  project: typeof PROJECTS[0]
  onView: () => void
  onInquiry: () => void
}) {
  const [hovered, setHovered] = useState(false)
  const [imgIdx,  setImgIdx]  = useState(0)

  return (
    <div
      className="rounded-2xl overflow-hidden transition-all duration-500 cursor-pointer"
      style={{
        border:    `1px solid ${hovered ? project.color + '50' : 'rgba(0,212,255,0.1)'}`,
        transform: hovered ? 'translateY(-5px)' : 'translateY(0)',
        boxShadow: hovered ? `0 28px 70px ${project.color}20` : 'none',
      }}
      onMouseEnter={() => { setHovered(true); setImgIdx(1) }}
      onMouseLeave={() => { setHovered(false); setImgIdx(0) }}
      onClick={onView}
    >
      {/* Image */}
      <div className="relative overflow-hidden" style={{ height: '260px' }}>
        <img src={project.images[imgIdx % project.images.length]} alt={project.title}
          className="w-full h-full object-cover transition-all duration-700"
          style={{ transform: hovered ? 'scale(1.06)' : 'scale(1)' }} />
        <div className="absolute inset-0 transition-opacity duration-500"
          style={{ background: `linear-gradient(to bottom, rgba(2,13,24,${hovered ? '0.2' : '0.45'}) 0%, rgba(2,13,24,0.97) 100%)` }} />
        <div className="absolute inset-0 transition-opacity duration-500"
          style={{ background: `radial-gradient(circle at 20% 20%, ${project.color}20, transparent 55%)`, opacity: hovered ? 1 : 0 }} />

        {/* Top badges */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
          <span className="text-xs font-bold tracking-widest px-3 py-1.5 rounded-full"
            style={{ background: `${project.color}22`, border: `1px solid ${project.color}45`, color: project.color, backdropFilter: 'blur(8px)' }}>
            {project.tag}
          </span>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono" style={{ color: 'rgba(180,220,240,0.4)' }}>{project.year}</span>
            <div className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300"
              style={{ background: hovered ? project.color : 'rgba(255,255,255,0.07)', backdropFilter: 'blur(8px)' }}>
              <ExternalLink size={13} style={{ color: hovered ? '#020d18' : 'rgba(255,255,255,0.5)' }} />
            </div>
          </div>
        </div>

        {/* Hover metrics */}
        <div className="absolute bottom-4 left-4 right-4 flex gap-2 transition-all duration-400"
          style={{ opacity: hovered ? 1 : 0, transform: hovered ? 'translateY(0)' : 'translateY(8px)' }}>
          {project.metrics.map((m, i) => (
            <div key={i} className="flex-1 text-center px-2 py-2 rounded-xl"
              style={{ background: 'rgba(2,13,24,0.9)', border: `1px solid ${project.color}28`, backdropFilter: 'blur(12px)' }}>
              <div className="font-black text-xs sm:text-sm" style={{ color: project.color }}>{m.value}</div>
              <div style={{ fontSize: '10px', color: 'rgba(180,220,240,0.45)' }}>{m.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-5 sm:p-6" style={{ background: 'rgba(4,21,37,0.98)' }}>
        <p className="text-xs mb-0.5 uppercase tracking-wide" style={{ color: 'rgba(180,220,240,0.35)' }}>{project.client}</p>
        <h3 className="text-xl font-black text-white mb-1">{project.title}</h3>
        <p className="text-xs mb-3" style={{ color: `${project.color}88` }}>{project.subtitle}</p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: 'rgba(180,220,240,0.5)' }}>{project.desc}</p>

        <div className="flex items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {project.tech.map((t, i) => (
              <span key={i} className="text-xs px-2.5 py-1 rounded-full font-medium"
                style={{ background: `${project.color}10`, border: `1px solid ${project.color}22`, color: `${project.color}cc` }}>
                {t}
              </span>
            ))}
          </div>
          {/* Start project button */}
          <button
            onClick={e => { e.stopPropagation(); onInquiry() }}
            className="flex-shrink-0 flex items-center gap-1.5 text-xs font-bold px-3 py-2 rounded-full transition-all hover:scale-105 text-white"
            style={{ background: 'linear-gradient(135deg, #0057b8, #00d4ff)', boxShadow: '0 0 12px rgba(0,212,255,0.3)' }}>
            <ArrowRight size={11} /> Build Similar
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── Project Detail Modal ─────────────────────────────────────────────────────
function ProjectModal({
  project, onClose, onInquiry,
}: {
  project: typeof PROJECTS[0]
  onClose: () => void
  onInquiry: () => void
}) {
  const [imgIdx, setImgIdx] = useState(0)

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 modal-backdrop"
      onClick={onClose}>
      <motion.div
        initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }}
        transition={{ type: 'spring', damping: 26, stiffness: 280 }}
        className="relative w-full sm:max-w-2xl rounded-t-3xl sm:rounded-3xl overflow-hidden"
        style={{ border: `1px solid ${project.color}30`, maxHeight: '92vh', overflowY: 'auto', background: '#041525' }}
        onClick={e => e.stopPropagation()}>

        {/* Carousel */}
        <div className="relative" style={{ height: '240px' }}>
          <img src={project.images[imgIdx]} alt={project.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0"
            style={{ background: 'linear-gradient(to bottom, rgba(2,13,24,0.15) 0%, rgba(2,13,24,0.97) 100%)' }} />
          <button onClick={onClose} className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center font-bold text-white text-lg"
            style={{ background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(8px)' }}>
            <X size={16} />
          </button>
          {project.images.length > 1 && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {project.images.map((_, i) => (
                <button key={i} onClick={() => setImgIdx(i)} className="transition-all duration-200 rounded-full"
                  style={{ width: i === imgIdx ? '20px' : '8px', height: '8px', background: i === imgIdx ? project.color : 'rgba(255,255,255,0.3)' }} />
              ))}
            </div>
          )}
        </div>

        <div className="p-6 sm:p-8">
          <p className="text-xs uppercase tracking-widest mb-1" style={{ color: 'rgba(180,220,240,0.4)' }}>{project.client} · {project.year}</p>
          <h2 className="text-2xl font-black text-white mb-1">{project.title}</h2>
          <p className="text-sm mb-4" style={{ color: `${project.color}99` }}>{project.subtitle}</p>
          <p className="leading-relaxed mb-6" style={{ color: 'rgba(180,220,240,0.6)' }}>{project.longDesc}</p>

          {/* Metrics */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            {project.metrics.map((m, i) => (
              <div key={i} className="text-center p-4 rounded-xl"
                style={{ background: `${project.color}0d`, border: `1px solid ${project.color}20` }}>
                <div className="font-black text-lg mb-1" style={{ color: project.color }}>{m.value}</div>
                <div className="text-xs" style={{ color: 'rgba(180,220,240,0.4)' }}>{m.label}</div>
              </div>
            ))}
          </div>

          {/* Highlights */}
          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: 'rgba(180,220,240,0.3)' }}>What We Built</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {project.highlights.map((h, i) => (
                <div key={i} className="flex items-start gap-2.5 text-sm" style={{ color: 'rgba(180,220,240,0.6)' }}>
                  <span className="mt-1 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: project.color }} />
                  {h}
                </div>
              ))}
            </div>
          </div>

          {/* Tech */}
          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: 'rgba(180,220,240,0.3)' }}>Tech Stack</p>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t, i) => (
                <span key={i} className="text-sm px-3 py-1.5 rounded-full font-medium"
                  style={{ background: `${project.color}12`, border: `1px solid ${project.color}28`, color: `${project.color}cc` }}>
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="flex gap-3">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold text-sm transition-all hover:scale-[1.02]"
                style={{ background: `${project.color}18`, border: `1px solid ${project.color}35`, color: project.color }}>
                View Live Site <ExternalLink size={14} />
              </a>
            )}
            <button onClick={onInquiry}
              className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold text-sm text-white transition-all hover:scale-[1.02]"
              style={{ background: 'linear-gradient(135deg, #0057b8, #00d4ff)', boxShadow: '0 0 24px rgba(0,212,255,0.35)' }}>
              Build Similar <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

// ─── Inquiry / Lead Capture Modal ─────────────────────────────────────────────
function InquiryModal({
  defaultService, onClose,
}: {
  defaultService: string
  onClose: () => void
}) {
  const [form, setForm] = useState({
    name:    '',
    phone:   '',
    email:   '',
    service: defaultService || '',
    message: '',
  })
  const [sent,    setSent]    = useState(false)
  const [loading, setLoading] = useState(false)
  const [errors,  setErrors]  = useState<Record<string, string>>({})

  const validate = () => {
    const e: Record<string, string> = {}
    if (!form.name.trim())    e.name    = 'Name is required'
    if (!form.phone.trim())   e.phone   = 'Phone number is required'
    else if (!/^\+?[\d\s\-]{7,15}$/.test(form.phone.trim())) e.phone = 'Enter a valid phone number'
    if (!form.service)        e.service = 'Please select a service'
    return e
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setLoading(true)
    await new Promise(r => setTimeout(r, 1200)) // replace with your API call
    setLoading(false)
    setSent(true)
  }

  const set = (field: string, val: string) => {
    setForm(f => ({ ...f, [field]: val }))
    setErrors(e => ({ ...e, [field]: '' }))
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-0 sm:p-4 modal-backdrop"
      onClick={onClose}>
      <motion.div
        initial={{ y: 80, scale: 0.96 }} animate={{ y: 0, scale: 1 }} exit={{ y: 50, scale: 0.97 }}
        transition={{ type: 'spring', damping: 28, stiffness: 300 }}
        className="relative w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl overflow-hidden"
        style={{ background: '#041525', border: '1px solid rgba(0,212,255,0.2)', maxHeight: '95vh', overflowY: 'auto' }}
        onClick={e => e.stopPropagation()}>

        {/* Header */}
        <div className="relative p-6 pb-4" style={{ borderBottom: '1px solid rgba(0,212,255,0.1)' }}>
          {/* Circuit texture */}
          <div className="absolute inset-0 circuit-bg opacity-30 pointer-events-none" />
          <div className="absolute inset-0 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(0,87,184,0.3), transparent 70%)' }} />
          <div className="relative z-10 flex items-start justify-between">
            <div>
              {/* Mini VEXORA logo in modal */}
              <div className="flex items-center gap-2 mb-3">
                <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
                  <defs>
                    <linearGradient id="mvg" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#7eeeff"/>
                      <stop offset="100%" stopColor="#0057b8"/>
                    </linearGradient>
                  </defs>
                  <polygon points="2,3 12,21 12,12 7,3" fill="url(#mvg)" opacity="0.95"/>
                  <polygon points="22,3 12,21 12,12 17,3" fill="#0057b8" opacity="0.85"/>
                  <polygon points="12,12 9,6 12,3 15,6" fill="#7eeeff" opacity="0.6"/>
                </svg>
                <span className="vexora-text text-sm" style={{
                  background: 'linear-gradient(135deg, #7eeeff, #00d4ff)',
                  WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                }}>VEXORA</span>
              </div>
              <h3 className="text-xl font-black text-white">Start Your Project</h3>
              <p className="text-sm mt-1" style={{ color: 'rgba(180,220,240,0.5)' }}>
                Tell us about your project — we'll reply within 24 hours.
              </p>
            </div>
            <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-full flex-shrink-0 ml-3"
              style={{ background: 'rgba(0,212,255,0.08)', border: '1px solid rgba(0,212,255,0.2)' }}>
              <X size={15} style={{ color: '#00d4ff' }} />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-6">
          {sent ? (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
              className="text-center py-10">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{ background: 'rgba(0,212,255,0.12)', border: '1px solid rgba(0,212,255,0.3)' }}>
                <CheckCircle2 size={32} style={{ color: '#00d4ff' }} />
              </div>
              <h4 className="text-xl font-black text-white mb-2">Request Sent!</h4>
              <p className="text-sm mb-6" style={{ color: 'rgba(180,220,240,0.55)' }}>
                Thanks, <span className="text-white font-semibold">{form.name}</span>!<br />
                Our team will contact you on <span className="text-white font-semibold">{form.phone}</span> within 24 hours.
              </p>
              <button onClick={onClose} className="px-6 py-3 rounded-full font-bold text-sm text-white"
                style={{ background: 'linear-gradient(135deg, #0057b8, #00d4ff)' }}>
                Close
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">

              {/* Name */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest mb-1.5" style={{ color: 'rgba(180,220,240,0.45)' }}>
                  Your Name <span style={{ color: '#00d4ff' }}>*</span>
                </label>
                <div className="relative">
                  <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: 'rgba(0,212,255,0.4)' }} />
                  <input
                    type="text"
                    placeholder="Full name"
                    value={form.name}
                    onChange={e => set('name', e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-xl text-sm text-white outline-none transition-all"
                    style={{
                      background: errors.name ? 'rgba(255,80,80,0.06)' : 'rgba(0,212,255,0.05)',
                      border: `1px solid ${errors.name ? 'rgba(255,80,80,0.4)' : 'rgba(0,212,255,0.15)'}`,
                    }}
                  />
                </div>
                {errors.name && <p className="text-xs mt-1" style={{ color: '#ff6b6b' }}>{errors.name}</p>}
              </div>

              {/* Phone */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest mb-1.5" style={{ color: 'rgba(180,220,240,0.45)' }}>
                  Phone Number <span style={{ color: '#00d4ff' }}>*</span>
                </label>
                <div className="relative">
                  <Phone size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: 'rgba(0,212,255,0.4)' }} />
                  <input
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={form.phone}
                    onChange={e => set('phone', e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-xl text-sm text-white outline-none transition-all"
                    style={{
                      background: errors.phone ? 'rgba(255,80,80,0.06)' : 'rgba(0,212,255,0.05)',
                      border: `1px solid ${errors.phone ? 'rgba(255,80,80,0.4)' : 'rgba(0,212,255,0.15)'}`,
                    }}
                  />
                </div>
                {errors.phone && <p className="text-xs mt-1" style={{ color: '#ff6b6b' }}>{errors.phone}</p>}
              </div>

              {/* Email (optional) */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest mb-1.5" style={{ color: 'rgba(180,220,240,0.45)' }}>
                  Email <span style={{ color: 'rgba(180,220,240,0.3)' }}>(optional)</span>
                </label>
                <input
                  type="email"
                  placeholder="you@company.com"
                  value={form.email}
                  onChange={e => set('email', e.target.value)}
                  className="w-full px-4 py-3 rounded-xl text-sm text-white outline-none transition-all"
                  style={{ background: 'rgba(0,212,255,0.05)', border: '1px solid rgba(0,212,255,0.15)' }}
                />
              </div>

              {/* Service dropdown */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest mb-1.5" style={{ color: 'rgba(180,220,240,0.45)' }}>
                  Service Required <span style={{ color: '#00d4ff' }}>*</span>
                </label>
                <div className="relative">
                  <select
                    value={form.service}
                    onChange={e => set('service', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl text-sm text-white outline-none transition-all appearance-none cursor-pointer"
                    style={{
                      background: errors.service ? 'rgba(255,80,80,0.06)' : 'rgba(0,212,255,0.05)',
                      border: `1px solid ${errors.service ? 'rgba(255,80,80,0.4)' : 'rgba(0,212,255,0.15)'}`,
                      color: form.service ? '#fff' : 'rgba(180,220,240,0.4)',
                    }}
                  >
                    <option value="" style={{ background: '#041525', color: 'rgba(180,220,240,0.5)' }}>
                      Select a service...
                    </option>
                    {SERVICES.map((s, i) => (
                      <option key={i} value={s} style={{ background: '#041525', color: '#e8f4ff' }}>{s}</option>
                    ))}
                  </select>
                  <ChevronDown size={15} className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    style={{ color: 'rgba(0,212,255,0.5)' }} />
                </div>
                {errors.service && <p className="text-xs mt-1" style={{ color: '#ff6b6b' }}>{errors.service}</p>}
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest mb-1.5" style={{ color: 'rgba(180,220,240,0.45)' }}>
                  Project Details <span style={{ color: 'rgba(180,220,240,0.3)' }}>(optional)</span>
                </label>
                <textarea
                  rows={3}
                  placeholder="Brief description of your project, goals, or any specific requirements..."
                  value={form.message}
                  onChange={e => set('message', e.target.value)}
                  className="w-full px-4 py-3 rounded-xl text-sm text-white outline-none transition-all resize-none"
                  style={{ background: 'rgba(0,212,255,0.05)', border: '1px solid rgba(0,212,255,0.15)' }}
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2.5 py-4 rounded-xl font-black text-base text-white transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70"
                style={{
                  background: loading ? 'rgba(0,87,184,0.5)' : 'linear-gradient(135deg, #0057b8, #00d4ff)',
                  boxShadow: loading ? 'none' : '0 0 30px rgba(0,212,255,0.4)',
                }}>
                {loading ? (
                  <>
                    <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                    </svg>
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={16} /> Send Request
                  </>
                )}
              </button>

              <p className="text-center text-xs" style={{ color: 'rgba(180,220,240,0.3)' }}>
                We reply within 24 hours · No spam, ever
              </p>
            </form>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}