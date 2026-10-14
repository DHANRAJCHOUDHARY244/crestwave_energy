'use client'

import { useRef } from 'react'
import { motion } from 'framer-motion'
import { products } from '@/data/products'
import CTASection from '@/components/CTASection'

const batteryProducts = products.batteries

const GRADIENTS = [
  'linear-gradient(135deg, #1a4a2e 0%, #2d7a4f 40%, #3da864 70%, #a8e6c1 100%)',
  'linear-gradient(135deg, #1a4a2e 0%, #2d7a4f 40%, #3da864 70%, #a8e6c1 100%)',
  'linear-gradient(135deg, #1a4a2e 0%, #2d7a4f 40%, #3da864 70%, #a8e6c1 100%)',
]

const sections = [
  {
    heading: 'Store Your Energy, Power Your Future.',
    product: batteryProducts[0],
    brands: [
      {
        name: 'Fox ESS',
        desc: 'High-voltage storage with intelligent energy management.',
      },
      { name: 'BYD', desc: 'Lithium iron phosphate, unmatched cycle life.' },
      {
        name: 'Alpha ESS',
        desc: 'Modular design, seamless solar integration.',
      },
      {
        name: 'Sungrow',
        desc: 'All-in-one hybrid inverter and battery solution.',
      },
      {
        name: 'Pylontech',
        desc: 'Stackable, scalable, built for Australian homes.',
      },
    ],
  },
  {
    heading: 'Modular Storage, Maximum Flexibility.',
    product: batteryProducts[1],
    brands: [
      {
        name: 'Sofar',
        desc: 'Stackable lithium battery with remote monitoring.',
      },
      {
        name: 'Goodwe',
        desc: 'Weatherproof IP65, smart load shifting technology.',
      },
      {
        name: 'Growatt',
        desc: 'Affordable storage with real-time energy analytics.',
      },
      { name: 'SolaX', desc: 'Triple inverter for solar, battery, and grid.' },
      { name: 'Huawei', desc: 'AI-optimised charging for maximum savings.' },
    ],
  },
  {
    heading: 'Rugged Performance, Any Weather.',
    product: batteryProducts[2],
    brands: [
      { name: 'Goodwe', desc: 'IP65 rated, smart load shifting, 5–30kWh.' },
      {
        name: 'Tesla',
        desc: 'Powerwall 2 — seamless backup and time-based control.',
      },
      { name: 'Sonnen', desc: 'German-engineered, 10,000 cycle warranty.' },
      {
        name: 'Enphase',
        desc: 'Microinverter-based AC battery, modular to 40kWh.',
      },
      {
        name: 'LG Chem',
        desc: 'Compact, high-density lithium with 5 year warranty.',
      },
    ],
  },
]

export default function BatteriesPage() {
  return (
    <>
      <section className="relative h-[60vh] min-h-[400px] overflow-hidden">
        <video
          className="absolute inset-0 w-full h-full object-cover"
          src="/main/banner_video.mp4"
          autoPlay
          muted
          loop
          playsInline
        />
      </section>

      <div className="bg-[#08121E]">
        {sections.map((section, i) => (
          <SliderSection
            key={i}
            heading={section.heading}
            product={section.product}
            brands={section.brands}
          />
        ))}
      </div>

      <CTASection />
    </>
  )
}

function SliderSection({ heading, product, brands }) {
  const scrollRef = useRef(null)

  const scroll = (dir) => {
    if (!scrollRef.current) return
    scrollRef.current.scrollBy({
      left: dir === 'left' ? -400 : 400,
      behavior: 'smooth',
    })
  }

  return (
    <section className="py-24 overflow-hidden">
      <div className="mx-auto max-w-[1850px] pl-5 md:pl-10">
        <div className="pr-5 md:pr-10 mb-8 md:mb-14">
          <h2 className="text-3xl sm:text-4xl md:text-[48px] leading-[0.95] tracking-[-0.055em] font-[500] text-[#1a1a1a] max-w-[1200px]">
            {heading}
          </h2>
        </div>

        <div className="relative">
          <button
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 z-30 flex h-11 w-11 md:h-[72px] md:w-[72px] -translate-y-1/2 items-center justify-center rounded-full bg-[#101A28]/95 backdrop-blur-md shadow-[0_10px_40px_rgba(0,0,0,0.08)] transition-all duration-300 hover:scale-105"
          >
            <svg
              className="h-5 w-5 md:h-7 md:w-7"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.4"
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <button
            onClick={() => scroll('right')}
            className="absolute right-5 top-1/2 z-30 flex h-11 w-11 md:h-[72px] md:w-[72px] -translate-y-1/2 items-center justify-center rounded-full bg-[#101A28]/95 backdrop-blur-md shadow-[0_10px_40px_rgba(0,0,0,0.08)] transition-all duration-300 hover:scale-105"
          >
            <svg
              className="h-5 w-5 md:h-7 md:w-7"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.4"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>

          <div
            ref={scrollRef}
            className="flex gap-4 md:gap-8 overflow-x-auto scrollbar-hide scroll-smooth pr-10"
          >
            {brands.map((brand, i) => (
              <motion.div
                key={brand.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                className="group relative shrink-0 w-[85vw] sm:w-[420px] rounded-[20px] overflow-hidden cursor-pointer transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_24px_48px_rgba(0,0,0,0.22)]"
                onMouseEnter={(e) => {
                  const v = e.currentTarget.querySelector('video')
                  if (v) v.play()
                }}
                onMouseLeave={(e) => {
                  const v = e.currentTarget.querySelector('video')
                  v?.pause()
                }}
                style={{
                  height: '320px',
                  background: product.video
                    ? undefined
                    : GRADIENTS[i % GRADIENTS.length],
                }}
              >
                {product.video && (
                  <video
                    className="absolute inset-0 w-full h-full object-cover z-0"
                    src={product.video}
                    muted
                    playsInline
                  />
                )}
                <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
                  <div className="absolute top-[-60%] left-[-60%] w-[60%] h-[200%] -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.18] to-transparent -translate-x-full group-hover:translate-x-[400%] transition-transform duration-700 ease-in-out" />
                </div>
                <div className="absolute top-0 left-0 right-0 p-5 z-10">
                  <span className="inline-block text-[10px] font-semibold uppercase tracking-widest text-white/25 bg-white/10 border border-white/25 rounded-full px-2.5 py-1 mb-3">
                    {brand.name}
                  </span>
                  <h3 className="text-[20px] font-bold text-white/25 leading-snug mb-1">
                    {brand.name} - {product.name}
                  </h3>
                  <p className="text-[12px] text-white/25 leading-relaxed">
                    {brand.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
