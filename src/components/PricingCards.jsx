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
              ? 'border-[#00C8F8]/40 bg-[#00C8F8]/10 shadow-lg shadow-[#00C8F8]/10 scale-[1.02]'
              : 'border-[#2A3A4C] bg-[#101A28]/80'
          }`}
        >
          {plan.highlighted && (
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#101A28] text-white text-xs font-semibold">
              Most Popular
            </div>
          )}

          <h3 className="text-xl font-bold text-white mb-1">{plan.name}</h3>
          <p className="text-sm text-[#7E8B99] mb-6">{plan.description}</p>

          <div className="mb-8">
            <span className="text-4xl font-bold text-white">
              ${plan.price}
            </span>
            <span className="text-sm text-[#7E8B99] ml-1">AUD</span>
          </div>

          <ul className="space-y-3 mb-8 flex-1">
            {plan.features.map((f) => (
              <li
                key={f}
                className="flex items-start gap-3 text-sm text-[#B8C4D4]"
              >
                <span className="text-[#00C8F8] mt-0.5 shrink-0">✓</span>
                {f}
              </li>
            ))}
          </ul>

          <Link
            href="/contact-us"
            className={`block text-center py-3.5 rounded-full text-sm font-semibold transition-all duration-200 ${
              plan.highlighted
                ? 'bg-[#00C8F8] text-white hover:bg-[#009DD9] hover:shadow-lg hover:shadow-[#00C8F8]/25'
                : 'border border-[#2A3A4C] text-white hover:bg-[#00C8F8]/10'
            }`}
          >
            {plan.cta}
          </Link>
        </motion.div>
      ))}
    </div>
  )
}
