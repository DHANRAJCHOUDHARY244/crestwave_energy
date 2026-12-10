'use client'

import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'

const slidesVideos = [
  '/home_videos/home_1.mp4',
  '/home_videos/home_2.mp4',
  '/home_videos/home_3.mp4',
]

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: 'easeOut' },
  }),
}

export default function Hero() {
  const [current, setCurrent] = useState(0)

  const next = useCallback(
    () => setCurrent((p) => (p + 1) % slidesVideos.length),
    [],
  )
  const prev = useCallback(
    () =>
      setCurrent((p) => (p - 1 + slidesVideos.length) % slidesVideos.length),
    [],
  )

  useEffect(() => {
    const t = setInterval(next, 4000)
    return () => clearInterval(t)
  }, [next])

  return (
    <section className="pt-20">
      {/* Slides Section — 60vh, full width */}
      <div className="relative w-full h-[60vh] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0"
          >
            <video
              src={slidesVideos[current]}
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {/* Arrows */}
        <button
          onClick={prev}
          className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#101A28]/90 hover:bg-[#101A28] shadow-lg flex items-center justify-center transition-all duration-200 group"
          aria-label="Previous slide"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="text-[#B8C4D4] group-hover:text-[#00C8F8] transition-colors"
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>
        <button
          onClick={next}
          className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#101A28]/90 hover:bg-[#101A28] shadow-lg flex items-center justify-center transition-all duration-200 group"
          aria-label="Next slide"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="text-[#B8C4D4] group-hover:text-[#00C8F8] transition-colors"
          >
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>

        {/* Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {slidesVideos.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                i === current
                  ? 'bg-[#101A28] w-6'
                  : 'bg-white/70 hover:bg-white'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Content Below */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24 text-center">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00C8F8]/10 border border-[#00C8F8]/20 text-[#00C8F8] text-sm font-medium mb-8"
        >
          <span>⚡</span>
          SWITCH TO SOLAR, STAY POWERED
        </motion.div>

        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.1}
          className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight text-white max-w-5xl mx-auto leading-[1.1]"
        >
          Generate, store, and use your own energy anytime you need it
        </motion.h1>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.2}
          className="mt-6 text-lg lg:text-xl text-[#B8C4D4] max-w-2xl mx-auto leading-relaxed"
        >
          Premium solar and energy-efficient solutions for Victorian homes and
          businesses. Save thousands while protecting the planet.
        </motion.p>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.3}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/pricing"
            className="inline-flex items-center px-8 py-3.5 text-base font-semibold rounded-full bg-[#00C8F8] text-white hover:bg-[#009DD9] transition-all duration-200 hover:shadow-lg hover:shadow-[#00C8F8]/25"
          >
            Explore Systems &rarr;
          </Link>
          <Link
            href="/contact-us"
            className="inline-flex items-center px-8 py-3.5 text-base font-semibold rounded-full border border-[#2A3A4C] text-white hover:bg-[#00C8F8]/10 transition-all duration-200"
          >
            Calculate Savings
          </Link>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.5}
          className="mt-12 sm:mt-16 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 sm:gap-8 text-sm text-[#7E8B99]"
        >
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#00C8F8]" />
            SAA Accredited
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#00C8F8]" />5 Year
            Warranty
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#00C8F8]" />
            Victoria Wide
          </div>
        </motion.div>
      </div>
    </section>
  )
}
