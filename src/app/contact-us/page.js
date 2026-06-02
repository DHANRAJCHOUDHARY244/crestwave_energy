import ContactForm from '@/components/ContactForm'
import PageHero from '@/components/PageHero'

export const metadata = {
  title: 'Contact Us — Aussieenergreen Solar Victoria',
  description:
    'Get your free solar quote. Call 1300 786 266 or fill out our form.',
}

const info = [
  {
    icon: '📞',
    title: 'Phone',
    value: '0433996262',
    href: 'tel:0433996262',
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
    value: '44/2 Fastline Road Truganina VIC 3029',
  },
  { icon: '🕐', title: 'Hours', value: 'Mon–Fri: 8am–6pm' },
]

export default function ContactUsPage() {
  return (
    <>
      <PageHero
        tag="Contact Us"
        title="Get Your Free Quote"
        description="Ready to switch? Fill out the form and we'll get back to you within 24 hours."
      />
      <section className="py-20 bg-green-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2">
              <ContactForm />
            </div>
            <div className="space-y-6">
              {info.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-green-200 bg-white p-5"
                >
                  <div className="text-2xl mb-2">{item.icon}</div>
                  <h3 className="text-sm font-semibold text-gray-500 mb-1">
                    {item.title}
                  </h3>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-sm text-gray-900 hover:text-green-600 transition-colors"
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
