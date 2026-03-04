import Link from 'next/link'

export const metadata = {
  title: 'Refund Policy - Vexora',
}

export default function RefundPage() {
  return (
    <main className="min-h-screen pt-28 pb-24 px-4 sm:px-6" style={{ background: 'radial-gradient(ellipse at top, #0d0520, #050608 60%)' }}>
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl sm:text-5xl font-black text-white mb-4">Refund Policy</h1>
        <p className="text-purple-300/60 text-lg mb-8">Last updated: January 2025</p>

        <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-6 sm:p-8">
          <p className="text-gray-400 leading-relaxed">
            For refund-related questions, contact us with your project and invoice details.
            Refund terms depend on your signed proposal or service agreement.
          </p>
        </div>

        <div className="mt-8">
          <Link href="/contact" className="text-cyan-300 hover:text-cyan-200 transition-colors">
            Contact Support {'->'}
          </Link>
        </div>
      </div>
    </main>
  )
}
