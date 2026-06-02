import { residentialSystems, commercialSystems } from '@/data/solar-content'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { CheckCircle, ArrowRight } from 'lucide-react'

const systems = {
  residential: residentialSystems,
  commercial: commercialSystems,
}

const titles = {
  residential: 'Residential Solar Packages',
  commercial: 'Commercial Solar Packages',
}

const extras = {
  residential: [{ size: 'Custom', slug: 'custom', price: 'Tailored to your needs', panels: 'Custom configuration', dailyOutput: 'Based on your usage', annualSavings: 'Custom projection', bestFor: 'Homes with unique requirements. Fully custom system design.' }],
  commercial: [{ size: 'Installation', slug: 'installation', price: 'Custom project pricing', panels: 'Project-specific', dailyOutput: 'Engineered to your needs', annualSavings: 'Detailed ROI projection', bestFor: 'Fully managed commercial installation from design to commissioning.' }],
}

export async function generateMetadata({ params }) {
  const { category } = await params
  return {
    title: `${titles[category] || 'Solar Packages'} — Aussieenergreen`,
    description: `Browse ${category} solar packages — compare system sizes, prices, and savings.`,
  }
}

export default async function CategoryPage({ params }) {
  const { category } = await params
  const list = systems[category]
  if (!list) notFound()

  const extraItems = extras[category] || []

  return (
    <main className="bg-white">
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1200&q=80"
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#050a08]/40" />
        </div>
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block text-xs font-semibold tracking-[0.2em] text-[#0a3926] bg-white/80 backdrop-blur-sm px-4 py-1.5 rounded-full uppercase mb-4">
            Solar Packages
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white tracking-tight">
            {titles[category]}
          </h1>
          <p className="mt-4 text-lg text-green-100 max-w-2xl mx-auto">
            Compare our {category} solar packages and find the perfect system for your needs.
          </p>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-green-50/30">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...list, ...extraItems].map((sys) => {
              const slug = sys.slug || sys.size.toLowerCase().replace('.', '-').replace('kw', 'kw')
              return (
                <Link
                  key={slug}
                  href={`/solar-packages/${category}/${slug}`}
                  className="group rounded-2xl bg-white p-6 shadow-sm ring-1 ring-green-100 hover:shadow-lg hover:ring-green-200 transition-all duration-300"
                >
                  <span className="inline-block text-xs font-semibold tracking-[0.15em] text-green-500 uppercase bg-green-50 px-3 py-1 rounded-full mb-4">
                    {sys.size}
                  </span>
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{sys.price}</h3>
                  <p className="text-sm text-gray-500 mb-4">
                    {sys.panels} · {sys.dailyOutput} daily
                  </p>
                  <p className="text-sm text-gray-600 leading-relaxed mb-4">{sys.bestFor}</p>
                  <div className="flex items-center gap-1 text-sm font-medium text-green-500 group-hover:text-green-600">
                    View Details <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>
    </main>
  )
}
