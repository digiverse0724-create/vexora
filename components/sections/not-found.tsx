import Link from 'next/link'
import { ArrowRight, Home } from 'lucide-react'

export default function NotFound() {
  return (
    <main
      className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden"
      style={{ background: 'radial-gradient(ellipse at top, #0d0520, #050608 60%)' }}
    >
      {/* Background orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-[120px]"
          style={{ background: 'radial-gradient(circle, rgba(147,51,234,0.3), transparent 70%)' }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full blur-[100px]"
          style={{ background: 'radial-gradient(circle, rgba(244,63,138,0.25), transparent 70%)' }}
        />
      </div>

      {/* Dot grid */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(rgba(147,51,234,0.5) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      <div className="relative z-10 text-center max-w-lg">
        {/* 404 number */}
        <div
          className="text-[8rem] sm:text-[10rem] font-black leading-none mb-4 select-none"
          style={{
            background: 'linear-gradient(135deg, #9333ea 0%, #f43f8a 50%, #00f0ff 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            filter: 'drop-shadow(0 0 40px rgba(147,51,234,0.5))',
          }}
        >
          404
        </div>

        {/* Label */}
        <div className="flex items-center justify-center gap-3 mb-5">
          <span className="block w-8 h-px bg-purple-500" />
          <span className="text-purple-400 text-xs font-bold tracking-[0.2em] uppercase">
            Page Not Found
          </span>
          <span className="block w-8 h-px bg-purple-500" />
        </div>

        <h1 className="text-2xl sm:text-3xl font-black text-white mb-4">
          This page doesn't exist
        </h1>
        <p className="text-purple-300/60 text-base leading-relaxed mb-10">
          The page you're looking for may have been moved, deleted, or never existed.
          Let's get you back on track.
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-7 py-4 rounded-full font-bold text-base text-white transition-all hover:scale-105 active:scale-95 w-full sm:w-auto justify-center"
            style={{
              background: 'linear-gradient(135deg, #9333ea, #f43f8a)',
              boxShadow: '0 0 30px rgba(147,51,234,0.45)',
            }}
          >
            <Home size={16} /> Go Home
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-7 py-4 rounded-full font-bold text-base text-white transition-all hover:scale-105 active:scale-95 w-full sm:w-auto justify-center"
            style={{
              border: '1px solid rgba(147,51,234,0.4)',
              background: 'rgba(147,51,234,0.1)',
            }}
          >
            Contact Us <ArrowRight size={16} />
          </Link>
        </div>

        {/* Quick links */}
        <div className="mt-12 pt-8 border-t" style={{ borderColor: 'rgba(147,51,234,0.15)' }}>
          <p className="text-purple-300/40 text-xs uppercase tracking-widest mb-4">Quick links</p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { label: 'Services', href: '/services' },
              { label: 'Process',  href: '/process' },
              { label: 'About',    href: '/about' },
            ].map(link => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 rounded-full text-sm font-medium text-purple-300/60 hover:text-white transition-colors"
                style={{ border: '1px solid rgba(147,51,234,0.2)' }}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}