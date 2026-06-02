import { residentialSystems, commercialSystems } from '@/data/solar-content'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { CheckCircle, ArrowRight, Sun, Banknote, Clock, Ruler, Zap } from 'lucide-react'

const systems = {
  residential: residentialSystems,
  commercial: commercialSystems,
}

const titles = {
  residential: 'Residential',
  commercial: 'Commercial',
}

export async function generateStaticParams() {
  const params = []
  residentialSystems.forEach((s) => {
    const slug = s.size.toLowerCase().replace('.', '-').replace('kw', 'kw')
    params.push({ category: 'residential', slug })
  })
  commercialSystems.forEach((s) => {
    const slug = s.size.toLowerCase().replace('kw', 'kw')
    params.push({ category: 'commercial', slug })
  })
  params.push({ category: 'residential', slug: 'custom' })
  params.push({ category: 'commercial', slug: 'installation' })
  return params
}

export async function generateMetadata({ params }) {
  const { category, slug } = await params
  const system = findSystem(category, slug)
  if (!system) return { title: 'Not Found — Aussieenergreen' }
  return {
    title: `${system.size} ${titles[category]} Solar — Aussieenergreen`,
    description: `${system.size} ${titles[category]} solar system — ${system.panels}, ${system.dailyOutput} daily, ${system.annualSavings} annual savings.`,
  }
}

function findSystem(category, slug) {
  if (category === 'residential' && slug === 'custom') {
    return {
      size: 'Custom',
      price: 'Tailored to your needs',
      panels: 'Custom configuration',
      dailyOutput: 'Based on your usage',
      annualSavings: 'Custom projection',
      payback: '3–5 years',
      inverter: 'Custom recommendation',
      roofSpace: 'Site assessed',
      bestFor: 'Homes with unique roof layouts, shading challenges, or specific energy goals. We design a system around your exact needs.',
      features: [
        'Fully custom system design based on your roof',
        'Detailed shading analysis and production modelling',
        'Choose your preferred panel and inverter brands',
        'Scalable design — add battery or EV charging',
      ],
      image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&q=80',
    }
  }
  if (category === 'commercial' && slug === 'installation') {
    return {
      size: 'Commercial Installation',
      price: 'Custom project pricing',
      panels: 'Project-specific',
      dailyOutput: 'Engineered to your needs',
      annualSavings: 'Detailed ROI projection',
      payback: '2–4 years typical',
      inverter: 'Commercial-grade',
      roofSpace: 'Full site assessment',
      bestFor: 'Businesses requiring a fully managed commercial solar installation — from engineering and council approval through to grid connection and commissioning.',
      features: [
        'End-to-end project management',
        'Structural engineering and council approvals handled',
        'Commercial-grade mounting and electrical systems',
        'Performance monitoring and maintenance plans',
      ],
      image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&q=80',
    }
  }

  const list = systems[category]
  if (!list) return null

  return list.find((s) => {
    const sSlug = s.size.toLowerCase().replace('.', '-').replace('kw', 'kw')
    return sSlug === slug
  }) || null
}

export default async function PackagePage({ params }) {
  const { category, slug } = await params
  const system = findSystem(category, slug)
  if (!system) notFound()

  return (
    <main className="bg-white">
      {/* HERO */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={system.image}
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#050a08]/45" />
        </div>
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block text-xs font-semibold tracking-[0.2em] text-[#0a3926] bg-white/80 backdrop-blur-sm px-4 py-1.5 rounded-full uppercase mb-4">
            {titles[category]} Solar Package
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white tracking-tight">
            {system.size}{' '}
            <span className="text-green-300">{titles[category]} Solar System</span>
          </h1>
          <p className="mt-4 text-lg text-green-100 max-w-2xl mx-auto">
            {system.bestFor}
          </p>
        </div>
      </section>

      {/* DETAILS */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <div>
              <span className="text-xs font-semibold tracking-[0.15em] text-green-500 uppercase">
                System Overview
              </span>
              <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 tracking-tight">
                {system.size} Solar Package
              </h2>
              <p className="mt-4 text-2xl sm:text-3xl font-bold text-green-500">
                {system.price}
              </p>
              <p className="mt-1 text-sm text-gray-500">
                {category === 'commercial' ? 'Before tax incentives & instant asset write-off' : 'After government rebates'}
              </p>

              <div className="mt-10 grid grid-cols-2 gap-4">
                {[
                  { icon: Sun, label: 'Panels', value: system.panels },
                  { icon: Zap, label: 'Daily Output', value: system.dailyOutput },
                  { icon: Banknote, label: 'Annual Savings', value: system.annualSavings },
                  { icon: Clock, label: 'Payback', value: system.payback },
                  { icon: Zap, label: 'Inverter', value: system.inverter },
                  { icon: Ruler, label: 'Roof Space', value: system.roofSpace },
                ].map((stat) => (
                  <div key={stat.label} className="bg-green-50/50 rounded-xl p-4">
                    <stat.icon className="h-5 w-5 text-green-500 mb-2" />
                    <p className="text-xs text-gray-500 mb-0.5">{stat.label}</p>
                    <p className="text-sm font-semibold text-gray-900">{stat.value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <img
                src={system.image}
                alt={system.size}
                className="rounded-2xl shadow-xl shadow-green-900/5 ring-1 ring-green-100 w-full h-[400px] object-cover"
              />
              <div className="mt-8 space-y-3">
                {system.features.map((f, j) => (
                  <div key={j} className="flex items-start gap-3 text-sm text-gray-700">
                    <CheckCircle className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT'S INCLUDED */}
      <section className="py-20 lg:py-28 bg-green-50/30">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold tracking-[0.15em] text-green-500 uppercase">
              What's Included
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
              Your {system.size} Package Includes
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Premium Panels', desc: 'Tier-1 solar panels with 25-year performance warranty' },
              { title: 'Quality Inverter', desc: `${system.inverter} with WiFi monitoring and 10-year warranty` },
              { title: 'Full Installation', desc: 'CEC-accredited installation with 5-year workmanship warranty' },
              { title: 'Grid Connection', desc: 'All paperwork, metering, and grid connection handled for you' },
            ].map((inc, i) => (
              <div key={i} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-green-100">
                <CheckCircle className="h-6 w-6 text-green-500 mb-3" />
                <h4 className="font-semibold text-gray-900 mb-2">{inc.title}</h4>
                <p className="text-sm text-gray-600 leading-relaxed">{inc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold tracking-[0.15em] text-green-500 uppercase">FAQ</span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
              Common Questions
            </h2>
          </div>
          <div className="space-y-4">
            {[
              { q: 'How long does installation take?', a: category === 'commercial' ? 'Commercial installations typically take 3–7 days depending on system size and site complexity.' : 'Most residential installations are completed in a single day.' },
              { q: 'What warranties are included?', a: '25-year panel performance warranty, 10-year inverter warranty, and 5-year workmanship warranty on installation.' },
              { q: 'Are government rebates available?', a: `Yes — federal STCs reduce the upfront cost. ${category === 'commercial' ? 'Businesses also benefit from the instant asset write-off.' : 'Additional state rebates may apply in VIC, NSW, SA, and ACT.'}` },
              { q: 'Can I add a battery later?', a: 'Yes — all our systems are battery-ready. You can add storage anytime without replacing your inverter.' },
            ].map((faq, i) => (
              <div key={i} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-green-100">
                <h3 className="text-base font-semibold text-gray-900">{faq.q}</h3>
                <p className="mt-2 text-sm text-gray-600 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="rounded-3xl bg-[#d1c2f4] p-10 sm:p-14 shadow-xl shadow-purple-200/30">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
              Ready for your {system.size} system?
            </h2>
            <p className="mt-3 text-base text-gray-700 max-w-lg mx-auto">
              Get a free custom quote and start saving with solar today.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href={`/request-a-quote?system=${encodeURIComponent(system.size)}%20${titles[category]}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-green-500 px-8 py-3.5 text-sm font-semibold text-white hover:bg-green-400 transition-all duration-200 hover:-translate-y-0.5"
              >
                Request a Quote
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact-us"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-gray-900 hover:bg-gray-50 transition-all duration-200 border border-gray-200"
              >
                Talk to an Expert
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
