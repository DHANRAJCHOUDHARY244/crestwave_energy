'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'

export default function CTASection() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden"
        >
          <Image
            fill
            className="absolute inset-0 w-full h-full object-cover"
            src="/Logo_Blue/battery_banner.jpg"
            alt="CrestWave Energy battery storage"
            sizes="(max-width: 768px) 100vw, 896px"
          />
          <div className="absolute inset-0 bg-black/50" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.15),transparent_50%)]" />

          <div className="relative px-8 py-14 lg:px-12 lg:py-20 text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#B8C4D4] tracking-tight mb-4">
              Ready to make the switch?
            </h2>
            <p className="text-lg text-[#B8C4D4] max-w-xl mx-auto mb-8">
              Join thousands of Victorians saving money with clean, renewable
              energy. Get your free personalised quote today.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact-us"
                className="inline-flex items-center px-8 py-3.5 text-base font-semibold rounded-full bg-[#101A28] text-white hover:bg-[#08121E] transition-all duration-200 hover:shadow-lg hover:shadow-white/20"
              >
                Get a Free Quote
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center px-8 py-3.5 text-base font-semibold rounded-full border border-white/30 text-[#B8C4D4] hover:bg-white/10 transition-all duration-200"
              >
                View Pricing
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
