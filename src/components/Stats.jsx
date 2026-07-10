'use client'

import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

const stats = [
  {
    icon: '🌍',
    value: 12500,
    suffix: '+',
    label: 'Tonnes Carbon Reduced',
    description: 'Making the planet greener, one upgrade at a time.',
  },
  {
    icon: '😊',
    value: 3200,
    suffix: '+',
    label: 'Satisfied Customers',
    description: 'Loving lower energy bills and comfort.',
  },
  {
    icon: '⚡',
    value: 8500,
    suffix: '+',
    label: 'Products Installed',
    description: 'Building a sustainable future across Victoria.',
  },
]

function Counter({ target, suffix }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const counted = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !counted.current) {
          counted.current = true
          const duration = 2000
          const steps = 60
          const increment = target / steps
          let current = 0
          const timer = setInterval(() => {
            current += increment
            if (current >= target) {
              setCount(target)
              clearInterval(timer)
            } else {
              setCount(Math.floor(current))
            }
          }, duration / steps)
        }
      },
      { threshold: 0.3 },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [target])

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  )
}

export default function Stats() {
  return (
    <section className="py-20 lg:py-28 bg-gradient-to-br from-[#08121E] via-[#101A28] to-[#0D1827] border-y border-[#2A3A4C]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-3 gap-10 lg:gap-16">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl mb-4">{stat.icon}</div>
              <div className="text-4xl lg:text-5xl font-bold text-white/80 mb-2 tracking-tight">
                <Counter target={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-sm font-semibold text-[#B8C4D4] mb-1">
                {stat.label}
              </div>
              <div className="text-xs text-[#7E8B99]">{stat.description}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
