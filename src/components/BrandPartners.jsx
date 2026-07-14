'use client'

import { motion } from 'framer-motion'

const brands = [
  { name: 'Fox ESS', logo: '/FoxESS_logo.jpeg' },
  { name: 'GoodWe', logo: '/Goodwe_logo.jpeg' },
  { name: 'Growwatt', logo: '/growwatt_logo.png' },
  { name: 'Sofar', logo: '/sofar_logo.png' },
  { name: 'Pylontech', logo: '/pylontech_logo.png' },
  { name: 'Tesla', logo: '/tesla_logo.png' },
  { name: 'Neovolt', logo: '/neovolt_logo.png' },
  { name: 'Anker Solis', logo: '/Anker_logo.jpeg' },
  { name: 'Solax', logo: '/solax_logo.jpeg' },
  { name: 'Hiconics', logo: '/hiconics_logo.png' },
  { name: 'Alpha ESS', logo: '/AlphaEss_logo.jpeg' },
  { name: 'Longii', logo: '/longii_logo.png' },
  { name: 'Suntech', logo: '/suntech_logo.png' },
  { name: 'Jinko Solar', logo: '/Jinko_Solar_logo.jpeg' },
  { name: 'Hanersun', logo: '/hanersun_logo.jpeg' },
  { name: 'Canadian Solar', logo: '/Canadian_Solar_logo.jpeg' },
]

export default function BrandPartners() {
  return (
    <section className="py-16 lg:py-20 bg-[#101A28] border-t border-[#2A3A4C]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="text-xs font-semibold tracking-[0.2em] text-[#00C8F8] uppercase">
            Trusted Partners
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Brands We Work With
          </h2>
          <p className="mt-3 text-[#7E8B99] max-w-lg mx-auto">
            We partner with the worlds leading solar and energy brands to bring
            you the best quality products.
          </p>
        </motion.div>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-4 sm:gap-6">
          {brands.map((brand, i) => (
            <motion.div
              key={brand.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              className="group"
            >
              <div className="aspect-[3/2] rounded-xl bg-[#fff] border border-[#2A3A4C] flex items-center justify-center p-4 hover:border-[#2A3A4C] hover:shadow-sm transition-all duration-300">
                <img
                  src={brand.logo}
                  alt={brand.name}
                  className="max-w-full max-h-full object-contain  transition-all duration-300"
                />
              </div>
              <p className="text-xs text-center text-[#7E8B99] mt-2 group-hover:text-[#B8C4D4] transition-colors">
                {brand.name}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
