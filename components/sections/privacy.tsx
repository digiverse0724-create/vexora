import Link from 'next/link'

export const metadata = {
  title: 'Privacy Policy — Vexora',
}

const sections = [
  {
    title: '1. Introduction',
    content: `Vexora ("we", "us", "our") is committed to protecting your personal information and your right to privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or engage our services. Please read this policy carefully. If you disagree with its terms, please discontinue use of our site.`,
  },
  {
    title: '2. Information We Collect',
    content: `We may collect the following types of information: (a) Personal identification information such as name, email address, phone number, and company name when you fill out contact forms or engage our services; (b) Technical data including IP address, browser type, pages visited, and time spent on our site via cookies and analytics tools; (c) Project-related information you provide during discovery calls, briefs, or onboarding; (d) Payment information processed securely through third-party payment providers — we do not store card details.`,
  },
  {
    title: '3. How We Use Your Information',
    content: `We use collected information to: respond to inquiries and deliver our services; send project updates, invoices, and relevant communications; improve our website and user experience; analyze site traffic and usage patterns; comply with legal obligations; and prevent fraudulent or unauthorized activity. We do not sell your personal information to third parties.`,
  },
  {
    title: '4. Cookies & Tracking Technologies',
    content: `Our website uses cookies to enhance your browsing experience. Cookies are small data files stored on your device. We use session cookies (deleted when you close your browser) and persistent cookies (stored until expiry or deletion). You can instruct your browser to refuse all cookies, but this may limit certain website features. We may use third-party analytics tools such as Google Analytics to understand site usage.`,
  },
  {
    title: '5. Data Sharing & Disclosure',
    content: `We do not sell, trade, or rent your personal information to third parties. We may share data with: trusted service providers who assist in operations (under strict confidentiality agreements); legal authorities when required by law or to protect our rights; business successors in the event of a merger, acquisition, or sale of assets. Any third parties we work with are contractually obligated to protect your data.`,
  },
  {
    title: '6. Data Retention',
    content: `We retain personal data only as long as necessary to fulfill the purposes outlined in this policy or as required by law. Project files and client communications are typically retained for 3 years after project completion. You may request deletion of your data at any time (subject to legal retention requirements) by contacting us.`,
  },
  {
    title: '7. Data Security',
    content: `We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. These include SSL encryption, secure servers, and access controls. However, no internet transmission is 100% secure and we cannot guarantee absolute security.`,
  },
  {
    title: '8. Your Rights',
    content: `Depending on your location, you may have rights to: access personal data we hold about you; request correction of inaccurate data; request deletion of your data; object to or restrict processing; data portability (receiving your data in a structured format); and withdraw consent at any time. To exercise any of these rights, please contact us at privacy@vexora.com.`,
  },
  {
    title: '9. Third-Party Links',
    content: `Our website may contain links to third-party websites. We are not responsible for the privacy practices or content of those sites. We encourage you to read the privacy policies of any external sites you visit.`,
  },
  {
    title: '10. Children\'s Privacy',
    content: `Our services are not directed to individuals under the age of 18. We do not knowingly collect personal information from minors. If we become aware that a minor has provided us with personal data, we will delete it promptly.`,
  },
  {
    title: '11. Changes to This Policy',
    content: `We may update this Privacy Policy from time to time. The updated version will be indicated by a revised "Last updated" date. We encourage you to review this policy periodically. Continued use of our services after changes are posted constitutes acceptance of the updated policy.`,
  },
  {
    title: '12. Contact Us',
    content: `If you have questions, concerns, or requests regarding this Privacy Policy or your personal data, please contact us at: privacy@vexora.com — or through our contact form. We aim to respond to all privacy-related inquiries within 5 business days.`,
  },
]

export default function PrivacyPage() {
  return (
    <main className="min-h-screen pt-28 pb-24 px-4 sm:px-6"
      style={{ background: 'radial-gradient(ellipse at top, #0d0520, #050608 60%)' }}
    >
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="mb-14">
          <div className="flex items-center gap-3 mb-5">
            <span className="block w-8 h-px bg-cyan-500" />
            <span className="text-cyan-400 text-xs font-bold tracking-[0.2em] uppercase">Legal</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Privacy Policy
          </h1>
          <p className="text-purple-300/60 text-lg">
            Last updated: January 2025
          </p>
          <div className="mt-6 p-4 rounded-xl border border-cyan-500/20 bg-cyan-500/5 text-cyan-200/70 text-sm leading-relaxed">
            Your privacy matters to us. This policy explains exactly how we handle your data — no jargon, no surprises.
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

        {/* Footer */}
        <div className="mt-12 p-8 rounded-2xl border border-cyan-500/20 bg-cyan-500/5 text-center">
          <p className="text-white font-semibold mb-2">Questions about your data?</p>
          <p className="text-purple-300/60 text-sm mb-5">Reach out and we'll respond within 5 business days.</p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm text-black transition-all hover:scale-105"
            style={{ background: 'linear-gradient(135deg, #00f0ff, #9333ea)' }}
          >
            Contact Us →
          </Link>
        </div>

        <p className="text-center text-purple-300/30 text-xs mt-8">
          © 2025 Vexora. All rights reserved. ·{' '}
          <Link href="/terms" className="hover:text-purple-300 transition-colors">Terms & Conditions</Link>
        </p>
      </div>
    </main>
  )
}