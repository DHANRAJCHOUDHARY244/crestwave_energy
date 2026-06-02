'use client'

import { motion } from 'framer-motion'
// color
// 0b3a27

export default function PageHero({ tag, title, description }) {
  return (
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
        <img
          src="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1200&q=80"
          alt=""
          className="absolute bottom-0 right-0 w-1/2 h-1/2 object-cover opacity-[0.05] mix-blend-soft-light"
        />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="inline-block text-xs font-semibold tracking-[0.2em] text-[#0a3926] uppercase mb-4"
        >
          {tag}
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl sm:text-4xl lg:text-6xl font-bold text-gray-900 tracking-tight"
        >
          {title}
        </motion.h1>
        {description && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto"
          >
            {description}
          </motion.p>
        )}
      </div>
    </section>
  )
}
