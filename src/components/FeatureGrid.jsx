'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { features } from '@/data/features'

export default function FeatureGrid() {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {features.map((feature, i) => (
        <motion.div
          key={feature.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ duration: 0.4, delay: i * 0.07 }}
          className="rounded-xl border border-[#2b8f52] bg-white/50 p-6 hover:border-green-500/30 hover:bg-white transition-all duration-300"
        >
          <div className="text-3xl mb-4">{feature.icon}</div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            {feature.title}
          </h3>
          <p className="text-sm text-gray-500 leading-relaxed">
            {feature.description}
          </p>
        </motion.div>
      ))}
    </div>
  )
}

export function WhyChooseUs() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-semibold tracking-[0.2em] text-[#2b8f52] uppercase">
              Why Choose Us
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 tracking-tight">
              Why To Choose Aussieenergreen ?
            </h2>
            <p className="mt-6 text-base text-gray-600 leading-relaxed max-w-lg">
              Choose Aussieenergreen for a comfortable and sustainable home
              environment. We offer a variety of energy-efficient solutions,
              including heat pumps, commercial lighting and advanced air
              conditioning systems, expertly designed to keep you cool in summer
              and warm in winter — all while saving you money on your energy
              bills.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center mt-6 text-sm font-semibold text-[#0a3926] hover:text-green-300 transition-colors"
            >
              Read More &rarr;
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <Image
              src="/aussie_img.jpg"
              // src="/home_page_1.jpg"
              alt="Sustainable energy for a better future"
              width={800}
              height={600}
              className="w-full h-full object-cover rounded-lg border border-gray-50"
            />
          </motion.div>
        </div>

        <FeatureGrid />
      </div>
    </section>
  )
}
