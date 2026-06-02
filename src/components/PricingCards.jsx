'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { pricingPlans } from '@/data/pricing'

export default function PricingCards() {
  return (
    <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
      {pricingPlans.map((plan, i) => (
        <motion.div
          key={plan.name}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, delay: i * 0.12 }}
          className={`relative rounded-2xl border p-8 flex flex-col ${
            plan.highlighted
              ? 'border-green-500/40 bg-green-950/20 shadow-lg shadow-green-500/5 scale-[1.02]'
              : 'border-green-200 bg-white/50'
          }`}
        >
          {plan.highlighted && (
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-green-500 text-gray-900 text-xs font-semibold">
              Most Popular
            </div>
          )}

          <h3 className="text-xl font-bold text-gray-900 mb-1">{plan.name}</h3>
          <p className="text-sm text-gray-500 mb-6">{plan.description}</p>

          <div className="mb-8">
            <span className="text-4xl font-bold text-gray-900">
              ${plan.price}
            </span>
            <span className="text-sm text-gray-500 ml-1">AUD</span>
          </div>

          <ul className="space-y-3 mb-8 flex-1">
            {plan.features.map((f) => (
              <li
                key={f}
                className="flex items-start gap-3 text-sm text-gray-600"
              >
                <span className="text-[#0a3926] mt-0.5 shrink-0">✓</span>
                {f}
              </li>
            ))}
          </ul>

          <Link
            href="/contact-us"
            className={`block text-center py-3.5 rounded-full text-sm font-semibold transition-all duration-200 ${
              plan.highlighted
                ? 'bg-[#2b8f52] text-white hover:bg-green-400 hover:shadow-lg hover:shadow-green-500/25'
                : 'border border-green-300 text-gray-900 hover:bg-green-100'
            }`}
          >
            {plan.cta}
          </Link>
        </motion.div>
      ))}
    </div>
  )
}
