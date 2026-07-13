import ContactForm from '@/components/ContactForm'
import PageHero from '@/components/PageHero'

export const metadata = {
  title: 'Contact — CrestWave Energy Solar Victoria',
  description:
    'Get your free solar quote. Call +61466930804 or fill out our online form. Servicing all of Australia.',
}

const info = [
  {
    icon: '📞',
    title: 'Phone',
    value: '+61466930804',
    href: 'tel:+61466930804',
  },
  {
    icon: '📧',
    title: 'Email',
    value: 'info@crestwaveenergy.com.au',
    href: 'mailto:info@crestwaveenergy.com.au',
  },
  {
    icon: '📍',
    title: 'Office',
    value: 'Level 1, 11-17 Swanson Court, Belconnen ACT 2617',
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
                  className="rounded-xl border border-[#2A3A4C] bg-[#101A28]/80 p-5"
                >
                  <div className="text-2xl mb-2">{item.icon}</div>
                  <h3 className="text-sm font-semibold text-[#7E8B99] mb-1">
                    {item.title}
                  </h3>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-sm text-white hover:text-[#00C8F8] transition-colors"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-sm text-white">{item.value}</p>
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
