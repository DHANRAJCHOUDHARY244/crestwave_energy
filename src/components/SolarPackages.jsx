'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { solarPackages } from '@/data/packages'

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: 0.1 + i * 0.12, ease: 'easeOut' },
  }),
}

export default function SolarPackages() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-xs font-semibold tracking-[0.2em] text-[#00C8F8] uppercase">
            Explore Our Solar Packages
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-[#00C8F8] tracking-tight">
            Power your home with CrestWave Energy solar packages!
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {solarPackages.map((pkg, i) => (
            <motion.div
              key={pkg.size}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              custom={i}
              className={`relative rounded-2xl border p-6 lg:p-8 transition-all duration-300 hover:border-[#00C8F8]/50 ${
                pkg.popular
                  ? 'border-[#00C8F8]/40 bg-[#00C8F8]/10 shadow-lg shadow-[#00C8F8]/10'
                  : 'border-[#2A3A4C] bg-[#101A28]/80'
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#101A28] text-white text-xs font-semibold">
                  Most Popular
                </div>
              )}

              <div className="text-3xl font-bold text-white mb-1">
                {pkg.size}
              </div>
              <div className="text-sm font-semibold text-[#00C8F8] mb-6">
                {pkg.name} Package
              </div>

              <div className="space-y-4 mb-8">
                <div>
                  <div className="text-xs font-semibold text-[#7E8B99] uppercase tracking-wider mb-1">
                    Panel Configuration
                  </div>
                  <div className="text-sm text-[#B8C4D4]">{pkg.panels}</div>
                  <div className="text-sm text-[#00C8F8]">{pkg.totalPower}</div>
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#7E8B99] uppercase tracking-wider mb-1">
                    Panel Type
                  </div>
                  <div className="text-sm text-[#B8C4D4]">{pkg.panelType}</div>
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#7E8B99] uppercase tracking-wider mb-1">
                    Inverter
                  </div>
                  <div className="text-sm text-[#B8C4D4]">{pkg.inverter}</div>
                </div>
              </div>

              <div className="text-2xl font-bold text-white mb-6">
                {pkg.price}
              </div>

              <Link
                href="/contact-us"
                className={`block text-center py-3 rounded-full text-sm font-semibold transition-all duration-200 ${
                  pkg.popular
                    ? 'bg-[#101A28] text-white hover:bg-[#009DD9]'
                    : 'border border-[#2A3A4C] text-white hover:bg-[#00C8F8]/10'
                }`}
              >
                Get a free quote &rarr;
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
