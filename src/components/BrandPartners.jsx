'use client'

import { motion } from 'framer-motion'

const brands = [
  { name: 'AE Solar', logo: '/AESolar_logo.jpeg' },
  { name: 'Alpha ESS', logo: '/AlphaEss_logo.jpeg' },
  { name: 'Anker', logo: '/Anker_logo.jpeg' },
  { name: 'Antalis', logo: '/Antalis_img.jpeg' },
  { name: 'Canadian Solar', logo: '/Canadian_Solar_logo.jpeg' },
  { name: 'Fox ESS', logo: '/FoxESS_logo.jpeg' },
  { name: 'GoodWe', logo: '/Goodwe_logo.jpeg' },
  { name: 'JA Solar', logo: '/Jasolar_logo.jpeg' },
  { name: 'Jinko Solar', logo: '/Jinko_Solar_logo.jpeg' },
  { name: 'Panasonic', logo: '/Panasonic_logo.jpg' },
  { name: 'Sungrow', logo: '/Sungrow_logo.jpeg' },
]

export default function BrandPartners() {
  return (
    <section className="py-16 lg:py-20 bg-white border-t border-green-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="text-xs font-semibold tracking-[0.2em] text-green-600 uppercase">
            Trusted Partners
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
            Brands We Work With
          </h2>
          <p className="mt-3 text-gray-500 max-w-lg mx-auto">
            We partner with the world's leading solar and energy brands to bring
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
              <div className="aspect-[3/2] rounded-xl bg-green-50/50 border border-green-100 flex items-center justify-center p-4 hover:border-green-300 hover:shadow-sm transition-all duration-300">
                <img
                  src={brand.logo}
                  alt={brand.name}
                  className="max-w-full max-h-full object-contain  transition-all duration-300"
                />
              </div>
              <p className="text-xs text-center text-gray-400 mt-2 group-hover:text-gray-600 transition-colors">
                {brand.name}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
