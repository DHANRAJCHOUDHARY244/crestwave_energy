import FAQ from '@/components/FAQ'
import CTASection from '@/components/CTASection'
import PageHero from '@/components/PageHero'
import AnimatedCard from '@/components/AnimatedCard'
import Link from 'next/link'

const resourceCards = [
  {
    icon: '📋',
    title: 'Rebate Guide',
    desc: 'Everything about STCs and Victorian solar rebates.',
    href: '/faq',
  },
  {
    icon: '📊',
    title: 'Savings Calculator',
    desc: 'Estimate your potential energy savings.',
    href: '/services',
  },
  {
    icon: '📖',
    title: 'Installation Process',
    desc: 'What to expect from quote to power-on.',
    href: '/about-us',
  },
  {
    icon: '🛡️',
    title: 'Warranty Info',
    desc: '5 year panel warranty and workmanship guarantees.',
    href: '/faq',
  },
  {
    icon: '📰',
    title: 'Blog & Articles',
    desc: 'Expert guides and energy-saving tips.',
    href: '/blog',
  },
  {
    icon: '📞',
    title: 'Free Consultation',
    desc: 'Speak with an energy expert today.',
    href: '/contact-us',
  },
]

export const metadata = {
  title: 'Resources — CrestWave Energy Solar Guides',
  description:
    'Solar rebates, savings calculator, installation guides, and warranty information.',
}

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        tag="Resources"
        title="Helpful Guides & Tools"
        description="Everything you need to make an informed decision about solar energy."
      />
      <section className="py-20 bg-[#08121E]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {resourceCards.map((r, i) => (
              <AnimatedCard
                key={r.title}
                delay={i * 0.07}
                className="p-6 bg-white"
              >
                <div className="text-3xl mb-4">{r.icon}</div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {r.title}
                </h3>
                <p className="text-sm text-[#7E8B99] mb-4">{r.desc}</p>
                <Link
                  href={r.href}
                  className="text-sm font-semibold text-[#00C8F8] hover:text-[#00C8F8]/100"
                >
                  Learn More &rarr;
                </Link>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>
      <FAQ />
      <CTASection />
    </>
  )
}
