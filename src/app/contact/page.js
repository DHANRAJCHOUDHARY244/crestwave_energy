import ContactForm from '@/components/ContactForm'
import PageHero from '@/components/PageHero'

export const metadata = {
  title: 'Contact — Aussieenergreen Solar Victoria',
  description:
    'Get your free solar quote. Contact Aussieenergreen at 1300 786 266 or fill out our online form. Servicing all of Victoria.',
}

const info = [
  {
    icon: '📞',
    title: 'Phone',
    value: '+61433996262',
    href: 'tel:+61433996262',
  },
  {
    icon: '📧',
    title: 'Email',
    value: 'info@aussieenergreen.com.au',
    href: 'mailto:info@aussieenergreen.com.au',
  },
  {
    icon: '📍',
    title: 'Office',
    value: '44/2 Fastline Road Trunganina VIC 3029',
    href: null,
  },
  {
    icon: '🕐',
    title: 'Hours',
    value: 'Mon–Fri: 8am–6pm',
    href: null,
  },
]

export default function ContactPage() {
  return (
    <>
      <PageHero
        tag="Contact"
        title="Get Your Free Quote"
        description="Ready to switch to solar? Fill out the form below and we'll get back to you within 24 hours."
      />

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2">
              <ContactForm />
            </div>

            <div className="space-y-6">
              {info.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-green-200 bg-white/50 p-5"
                >
                  <div className="text-2xl mb-2">{item.icon}</div>
                  <h3 className="text-sm font-semibold text-gray-500 mb-1">
                    {item.title}
                  </h3>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-sm text-gray-900 hover:text-[#0a3926] transition-colors"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-sm text-gray-900">{item.value}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
