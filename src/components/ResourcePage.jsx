'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { CheckCircle, ChevronRight, ArrowRight } from 'lucide-react'

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
}

export default function ResourcePage({
  tag,
  title,
  description,
  sections,
  faqs,
  cta,
}) {
  return (
    <main className="bg-white">
      {/* HERO */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=1200&q=80"
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#050a08]/30" />
          <img
            src="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1200&q=80"
            alt=""
            className="absolute inset-0 w-full h-full object-cover opacity-[0.06] mix-blend-overlay"
          />
        </div>
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-block text-xs font-semibold tracking-[0.2em] text-[#00C8F8] uppercase mb-4"
          >
            {tag}
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white tracking-tight"
          >
            {title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-lg text-[#B8C4D4] max-w-2xl mx-auto"
          >
            {description}
          </motion.p>
        </div>
      </section>

      {/* CONTENT SECTIONS */}
      {sections.map((section, i) => (
        <motion.section
          key={i}
          {...fadeUp}
          transition={{ duration: 0.6, delay: i * 0.1 }}
          className={`py-20 lg:py-28 ${i % 2 === 0 ? 'bg-white' : 'bg-[#08121E]/50'}`}
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div
              className={`grid lg:grid-cols-2 gap-12 lg:gap-16 items-center ${i % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
            >
              <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                <span className="text-xs font-semibold tracking-[0.15em] text-[#00C8F8]/100 uppercase">
                  {section.kicker}
                </span>
                <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
                  {section.heading}
                </h2>
                <p className="mt-4 text-base text-[#B8C4D4] leading-relaxed">
                  {section.body}
                </p>
                {section.bullets && (
                  <ul className="mt-6 space-y-3">
                    {section.bullets.map((b, j) => (
                      <li
                        key={j}
                        className="flex items-start gap-3 text-sm text-[#B8C4D4]"
                      >
                        <CheckCircle className="h-5 w-5 text-[#00C8F8]/100 shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div className={i % 2 === 1 ? 'lg:order-1' : ''}>
                <div className="relative rounded-2xl overflow-hidden shadow-xl shadow-black/20 ring-1 ring-[#2A3A4C]">
                  <img
                    src={section.image}
                    alt={section.heading}
                    className="w-full h-[320px] lg:h-[400px] object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.section>
      ))}

      {/* FAQ */}
      {faqs && faqs.length > 0 && (
        <section className="py-20 lg:py-28 bg-[#08121E]/30">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <motion.div
              {...fadeUp}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <span className="text-xs font-semibold tracking-[0.15em] text-[#00C8F8]/100 uppercase">
                FAQ
              </span>
              <h2 className="mt-3 text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Common Questions
              </h2>
            </motion.div>
            <div className="mt-12 space-y-4">
              {faqs.map((faq, i) => (
                <motion.div
                  key={i}
                  {...fadeUp}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="rounded-2xl bg-[#101A28] p-6 shadow-sm ring-1 ring-[#2A3A4C]"
                >
                  <h3 className="text-base font-semibold text-white">
                    {faq.q}
                  </h3>
                  <p className="mt-2 text-sm text-[#B8C4D4] leading-relaxed">
                    {faq.a}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.5 }}
            className="rounded-3xl bg-[#d1c2f4] p-10 sm:p-14 shadow-xl shadow-purple-200/30"
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              {cta?.heading || 'Ready to get started?'}
            </h2>
            <p className="mt-3 text-base text-[#B8C4D4] max-w-lg mx-auto">
              {cta?.body ||
                'Get a free quote and start saving with solar today.'}
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href={cta?.primaryHref || '/request-a-quote'}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#101A28] px-8 py-3.5 text-sm font-semibold text-white hover:bg-[#009DD9] transition-all duration-200 hover:-translate-y-0.5"
              >
                {cta?.primaryLabel || 'Request a Quote'}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={cta?.secondaryHref || '/contact-us'}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#101A28] px-8 py-3.5 text-sm font-semibold text-white hover:bg-gray-50 transition-all duration-200 border border-[#2A3A4C]"
              >
                {cta?.secondaryLabel || 'Contact Us'}
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
