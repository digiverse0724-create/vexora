"use client"

import { useState } from "react"

const services = [
  {
    number: "01",
    tag: "WEB",
    icon: "⚡",
    title: "Web Engineering Systems",
    desc: "We engineer high-performance websites that are fast, scalable, SEO-ready, and conversion-focused. This is not visual decoration. This is engineering for growth.",
    items: [
      "Frontend engineering (React / Next / MERN)",
      "SEO-optimized architecture & Core Web Vitals",
      "Conversion-focused layouts & CTAs",
      "Secure backend & API integrations",
      "CMS or admin dashboards (if required)",
    ],
    outcome: "A website that works as a business asset, not a brochure.",
    color: "from-cyan-500/20 to-blue-500/10",
    accent: "#00e5ff",
  },
  {
    number: "02",
    tag: "APP",
    icon: "📱",
    title: "Application & Product Engineering",
    desc: "We build mobile apps, web apps, and digital products designed to scale from MVP to production-ready platforms.",
    items: [
      "Android, iOS & web application development",
      "Scalable backend systems",
      "Authentication, payments & dashboards",
      "MVP → full product roadmap",
      "Deployment & store launch support",
    ],
    outcome: "A real product — not a fragile app that breaks under growth.",
    color: "from-violet-500/20 to-purple-500/10",
    accent: "#a855f7",
  },
  {
    number: "03",
    tag: "PLATFORM",
    icon: "🔧",
    title: "Custom Software Platforms",
    desc: "When off-the-shelf tools stop working, we build custom systems that replace manual chaos with automation.",
    items: [
      "Internal business software",
      "CRM, ERP & workflow systems",
      "Analytics & admin dashboards",
      "Third-party API integrations",
      "Cloud deployment & security setup",
    ],
    outcome: "Custom software that fits the business — not the business forced to fit software.",
    color: "from-orange-500/20 to-amber-500/10",
    accent: "#f97316",
  },
  {
    number: "04",
    tag: "DESIGN",
    icon: "✦",
    title: "Interface & Experience Architecture",
    desc: "We design interfaces that reduce friction, improve usability, and increase conversions. This is experience engineering.",
    items: [
      "User research & journey mapping",
      "Design systems & UI architecture",
      "Mobile-first & accessibility standards",
      "Conversion-focused interfaces",
      "Developer-ready design handoff",
    ],
    outcome: "Interfaces that feel premium and keep users engaged.",
    color: "from-pink-500/20 to-rose-500/10",
    accent: "#ec4899",
  },
  {
    number: "05",
    tag: "AUTOMATION",
    icon: "⚙️",
    title: "Digital Transformation & Automation",
    desc: "We help businesses modernize operations by replacing manual processes with automated systems.",
    items: [
      "Business process analysis",
      "Workflow automation",
      "CRM, marketing & operations integration",
      "Software modernization",
      "Tool & system optimization",
    ],
    outcome: "Faster operations, fewer errors, and scalable workflows.",
    color: "from-green-500/20 to-emerald-500/10",
    accent: "#22c55e",
  },
  {
    number: "06",
    tag: "GROWTH",
    icon: "📈",
    title: "Growth, Acquisition & Conversion Systems",
    desc: "We don't chase likes. We engineer funnels that turn traffic into predictable revenue.",
    items: [
      "Social channel optimization & CTA architecture",
      "Meta Ads & Google Ads funnel setup",
      "Landing page & lead form optimization",
      "Pixel, event & conversion tracking",
      "Retargeting, CRM & automation integration",
      "Lead quality & ROI analytics",
    ],
    outcome: "A predictable system that converts attention into business.",
    color: "from-yellow-500/20 to-orange-500/10",
    accent: "#eab308",
  },
]

export default function Services() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  return (
    <section className="py-20 md:py-32 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-16 md:mb-24 max-w-3xl">
        <div className="flex items-center gap-3 mb-6">
          <span className="block w-8 h-px bg-accent" />
          <span className="text-accent text-xs font-semibold tracking-[0.2em] uppercase">
            What We Build
          </span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
          What We Build at{" "}
          <span className="text-accent">Vexora</span>
        </h2>
        <p className="text-gray-400 text-base sm:text-lg leading-relaxed max-w-2xl">
          We don&apos;t sell isolated services. We build end-to-end digital systems
          that help businesses launch, scale, automate, and convert attention
          into measurable revenue.
        </p>
      </div>

      {/* Services Grid — 1 col mobile, 2 col desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 md:gap-6">
        {services.map((service, i) => (
          <ServiceCard
            key={i}
            service={service}
            isActive={activeIndex === i}
            onToggle={() => setActiveIndex(activeIndex === i ? null : i)}
          />
        ))}
      </div>
    </section>
  )
}

function ServiceCard({
  service,
  isActive,
  onToggle,
}: {
  service: (typeof services)[0]
  isActive: boolean
  onToggle: () => void
}) {
  return (
    <div
      className={`
        relative rounded-2xl border transition-all duration-300 overflow-hidden cursor-pointer
        ${isActive
          ? "border-white/20 bg-white/5"
          : "border-white/5 bg-white/[0.02] hover:border-white/10 hover:bg-white/[0.04]"
        }
      `}
      onClick={onToggle}
    >
      {/* Color gradient overlay when active */}
      {isActive && (
        <div
          className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-60 pointer-events-none`}
        />
      )}

      <div className="relative p-6 sm:p-8">
        {/* Top row: tag + number + toggle */}
        <div className="flex items-start justify-between gap-4 mb-5">
          <div className="flex items-center gap-3">
            <span
              className="flex items-center justify-center w-10 h-10 rounded-xl text-lg"
              style={{ background: `${service.accent}18`, border: `1px solid ${service.accent}30` }}
            >
              {service.icon}
            </span>
            <span
              className="text-xs font-bold tracking-[0.15em] px-2.5 py-1 rounded-full"
              style={{
                background: `${service.accent}15`,
                color: service.accent,
                border: `1px solid ${service.accent}25`,
              }}
            >
              {service.tag}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-white/20 text-sm font-mono hidden sm:block">{service.number}</span>
            <div
              className="w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 flex-shrink-0"
              style={{ background: isActive ? service.accent : "rgba(255,255,255,0.05)" }}
            >
              <svg
                className={`w-3 h-3 transition-transform duration-300 ${isActive ? "rotate-45" : ""}`}
                style={{ color: isActive ? "#000" : "#fff" }}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
            </div>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-xl sm:text-2xl font-semibold mb-3 leading-snug">
          {service.title}
        </h3>

        {/* Description */}
        <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-4">
          {service.desc}
        </p>

        {/* Tap hint when collapsed */}
        {!isActive && (
          <p className="text-xs font-medium" style={{ color: service.accent }}>
            Tap to explore →
          </p>
        )}

        {/* Expandable section */}
        <div
          className={`overflow-hidden transition-all duration-500 ${
            isActive ? "max-h-[700px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="border-t border-white/10 pt-5 mt-4">
            <p className="text-xs font-semibold tracking-widest uppercase text-white/30 mb-4">
              What&apos;s included
            </p>
            <ul className="space-y-2.5 mb-6">
              {service.items.map((item, j) => (
                <li key={j} className="flex items-start gap-3 text-sm text-gray-300">
                  <span
                    className="mt-[5px] w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{ background: service.accent }}
                  />
                  {item}
                </li>
              ))}
            </ul>

            {/* Outcome box */}
            <div
              className="rounded-xl px-5 py-4"
              style={{
                background: `${service.accent}10`,
                border: `1px solid ${service.accent}20`,
              }}
            >
              <p
                className="text-xs font-semibold tracking-widest uppercase mb-1.5"
                style={{ color: service.accent }}
              >
                Outcome
              </p>
              <p className="text-gray-200 text-sm leading-relaxed">{service.outcome}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}