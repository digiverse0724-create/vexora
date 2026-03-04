import Link from 'next/link'

export const metadata = {
  title: 'Terms & Conditions — Vexora',
}

const sections = [
  {
    title: '1. Acceptance of Terms',
    content: `By accessing or using Vexora's services, website, or products, you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, you may not use our services. These terms apply to all visitors, clients, and others who access or use our services.`,
  },
  {
    title: '2. Services Provided',
    content: `Vexora provides technology and digital growth engineering services including but not limited to: web engineering, application development, custom software platforms, UI/UX design, digital transformation, automation, and growth & conversion systems. Specific deliverables, timelines, and pricing are defined in individual project agreements or proposals signed by both parties.`,
  },
  {
    title: '3. Client Responsibilities',
    content: `Clients are responsible for providing accurate information, timely feedback, necessary access, and materials required for project completion. Delays caused by insufficient client input may affect delivery timelines. Clients must ensure they hold rights to all content, assets, and materials submitted to Vexora for use in projects.`,
  },
  {
    title: '4. Payment Terms',
    content: `Payment schedules are outlined in individual project proposals. Unless otherwise agreed, a non-refundable deposit is required before project commencement. Final deliverables are released upon receipt of full payment. Late payments may result in work suspension. Vexora reserves the right to charge interest on overdue invoices at 1.5% per month.`,
  },
  {
    title: '5. Intellectual Property',
    content: `Upon full payment, clients receive ownership of final deliverables produced specifically for them. Vexora retains ownership of all pre-existing code, frameworks, tools, and methodologies used in the development process. Vexora reserves the right to display work in its portfolio unless the client requests confidentiality in writing.`,
  },
  {
    title: '6. Confidentiality',
    content: `Both parties agree to maintain the confidentiality of proprietary information shared during the engagement. Vexora will not disclose client business information, trade secrets, or confidential data to third parties without explicit written consent, except as required by law.`,
  },
  {
    title: '7. Limitation of Liability',
    content: `Vexora is not liable for indirect, incidental, or consequential damages arising from the use of delivered products or services. Our liability is limited to the total amount paid by the client for the specific service in question. We do not guarantee specific business outcomes such as revenue growth, search rankings, or conversion rates.`,
  },
  {
    title: '8. Revisions & Change Requests',
    content: `Revisions within the agreed scope are included in the project price. Out-of-scope changes will be quoted separately and require written approval before implementation. Scope changes may affect project timelines and pricing.`,
  },
  {
    title: '9. Termination',
    content: `Either party may terminate the engagement with 14 days written notice. In case of termination, the client owes payment for all work completed to the termination date. Non-refundable deposits will not be returned. Vexora may terminate immediately if the client engages in fraudulent, harmful, or illegal activity.`,
  },
  {
    title: '10. Governing Law',
    content: `These Terms are governed by the laws of India. Any disputes arising under these terms shall be resolved through negotiation in good faith. If resolution cannot be reached, disputes shall be subject to the jurisdiction of competent courts in Hyderabad, Telangana, India.`,
  },
  {
    title: '11. Changes to Terms',
    content: `Vexora reserves the right to update these Terms at any time. Continued use of our services after changes are posted constitutes acceptance of the revised terms. We will make reasonable efforts to notify clients of significant changes via email or website notice.`,
  },
]

export default function TermsPage() {
  return (
    <main className="min-h-screen pt-28 pb-24 px-4 sm:px-6"
      style={{ background: 'radial-gradient(ellipse at top, #0d0520, #050608 60%)' }}
    >
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="mb-14">
          <div className="flex items-center gap-3 mb-5">
            <span className="block w-8 h-px bg-purple-500" />
            <span className="text-purple-400 text-xs font-bold tracking-[0.2em] uppercase">Legal</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Terms &amp; Conditions
          </h1>
          <p className="text-purple-300/60 text-lg">
            Last updated: January 2025
          </p>
          <div className="mt-6 p-4 rounded-xl border border-purple-500/20 bg-purple-500/5 text-purple-200/70 text-sm leading-relaxed">
            Please read these terms carefully before engaging with Vexora. By using our services, you agree to these terms.
          </div>
        </div>

        {/* Sections */}
        <div className="space-y-8">
          {sections.map((s, i) => (
            <div
              key={i}
              className="rounded-2xl border border-white/5 bg-white/[0.02] p-6 sm:p-8"
            >
              <h2 className="text-lg sm:text-xl font-bold text-white mb-3">{s.title}</h2>
              <p className="text-gray-400 leading-relaxed text-sm sm:text-base">{s.content}</p>
            </div>
          ))}
        </div>

        {/* Footer CTA */}
        <div className="mt-12 p-8 rounded-2xl border border-purple-500/20 bg-purple-500/5 text-center">
          <p className="text-white font-semibold mb-2">Have questions about our terms?</p>
          <p className="text-purple-300/60 text-sm mb-5">We're happy to clarify anything before you get started.</p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm text-white transition-all hover:scale-105"
            style={{ background: 'linear-gradient(135deg, #9333ea, #f43f8a)' }}
          >
            Contact Us →
          </Link>
        </div>

        <p className="text-center text-purple-300/30 text-xs mt-8">
          © 2025 Vexora. All rights reserved. ·{' '}
          <Link href="/privacy" className="hover:text-purple-300 transition-colors">Privacy Policy</Link>
        </p>
      </div>
    </main>
  )
}