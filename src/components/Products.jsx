'use client'

import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { productCategories, products } from '@/data/products'

const GRADIENTS = [
  'linear-gradient(135deg, #1a4a2e 0%, #2d7a4f 40%, #3da864 70%, #a8e6c1 100%)',
  'linear-gradient(135deg, #1a4a2e 0%, #2d7a4f 40%, #3da864 70%, #a8e6c1 100%)',
  'linear-gradient(135deg, #1a4a2e 0%, #2d7a4f 40%, #3da864 70%, #a8e6c1 100%)',
]

const BTN_COLORS = ['#1a4a2e', '#0f3d5c', '#3d1f5c']

export default function Products() {
  const [active, setActive] = useState('batteries')

  return (
    <section className="py-20 lg:py-28 bg-[#08121E]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] text-[#00C8F8] uppercase">
            Our Premium Products
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-[#00C8F8] tracking-tight">
            High-Quality Solar Products
          </h2>
          <p className="mt-4 text-base text-[#B8C4D4] max-w-xl mx-auto">
            Top-tier solar solutions from the world&apos;s leading manufacturers
          </p>
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {productCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActive(cat.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 ${
                active === cat.id
                  ? 'bg-[#00C8F8] text-[#fff] shadow-lg shadow-[#00C8F8]/20'
                  : 'border border-[#00C8F8] text-[#B8C4D4] hover:text-white hover:border-[#27E1FF] hover:cursor-pointer'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <AnimatePresence mode="wait">
            {products[active].map((product, i) => (
              <motion.div
                key={product.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, delay: i * 0.07 }}
                className="group relative rounded-[20px] overflow-hidden cursor-pointer
                  transition-[transform,box-shadow] duration-300 ease-out
                  hover:-translate-y-1 hover:shadow-[0_24px_48px_rgba(0,0,0,0.22)]"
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
                {/* Video background — plays on hover */}
                {product.video && (
                  <video
                    className="absolute inset-0 w-full h-full object-cover z-0"
                    src={product.video}
                    muted
                    playsInline
                  />
                )}

                <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
                  <div
                    className="absolute top-[-60%] left-[-60%] w-[60%] h-[200%] -skew-x-12
                    bg-gradient-to-r from-transparent via-white/[0.18] to-transparent
                    -translate-x-full group-hover:translate-x-[400%]
                    transition-transform duration-700 ease-in-out"
                  />
                </div>

                <div className="absolute top-0 left-0 right-0 p-5 z-10">
                  <span
                    className="inline-block text-[10px] font-semibold uppercase tracking-widest
                    text-white/65 bg-white/10 border border-white/25 rounded-full px-2.5 py-1 mb-3"
                  >
                    {product.category ?? 'Product'}
                  </span>
                  <h3 className="text-[20px] font-bold text-white leading-snug mb-1">
                    {product.name}
                  </h3>
                  <p className="text-[12px] text-white/65 leading-relaxed">
                    {product.description}
                  </p>
                </div>

                {/* <div
                  className="absolute bottom-[60px] left-0 right-0 h-[130px]
                  flex items-end justify-center gap-3 px-4 z-20 pointer-events-none"
                >
                  <div
                    className="flex-1 h-[110px] rounded-2xl overflow-hidden
                    rotate-[-3deg] translate-y-0
                    group-hover:rotate-[-6deg] group-hover:-translate-y-4
                    transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
                  >
                    {product.image1 ? (
                      <img
                        src={product.image1}
                        alt={`${product.name} view 1`}
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <PlaceholderBox label="View 1" />
                    )}
                  </div>
                  <div
                    className="flex-1 h-[100px] rounded-2xl overflow-hidden
                    rotate-[3deg] translate-y-0
                    group-hover:rotate-[6deg] group-hover:-translate-y-2
                    transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
                  >
                    {product.image2 ? (
                      <img
                        src={product.image2}
                        alt={`${product.name} view 2`}
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <PlaceholderBox label="View 2" />
                    )}
                  </div>
                </div> */}

                <div
                  className="absolute bottom-0 left-0 right-0 z-30 px-4 pb-4
                  translate-y-full opacity-0
                  group-hover:translate-y-0 group-hover:opacity-100
                  transition-all duration-300 ease-[cubic-bezier(0.34,1.4,0.64,1)]"
                >
                  <button
                    className="w-full flex items-center justify-center gap-2
                      bg-[#101A28]/95 backdrop-blur-sm hover:bg-white
                      text-[13px] font-semibold py-3 rounded-xl
                      transition-all duration-200 hover:scale-[1.02]"
                    style={{ color: '#00C8F8'[i % BTN_COLORS.length] }}
                  >
                    Find out more
                    <svg
                      className="w-3.5 h-3.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2.5"
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

/* Frosted glass placeholder when no image is provided */
function PlaceholderBox({ label }) {
  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center gap-1.5
      bg-white/15 backdrop-blur-md border border-white/25"
    >
      <svg
        className="w-7 h-7 text-white/70"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <rect x="3" y="3" width="18" height="18" rx="2" strokeWidth="1.5" />
        <path
          d="M3 9l4-4 4 4 4-6 4 6"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="text-[10px] text-white/50">{label}</span>
    </div>
  )
}
