'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronDown, ChevronRight, Home, Building2 } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const packagesData = [
  {
    label: 'Residential Solar',
    icon: Home,
    category: 'residential',
    items: [
      { label: '6.6kW Solar System', slug: '6-6kw' },
      { label: '8kW Solar System', slug: '8kw' },
      { label: '10kW Solar System', slug: '10kw' },
      { label: '13kW Solar System', slug: '13kw' },
      { label: 'Custom Size Solution', slug: 'custom' },
    ],
  },
  {
    label: 'Commercial Solar',
    icon: Building2,
    category: 'commercial',
    items: [
      { label: '20kW Solar System', slug: '20kw' },
      { label: '30kW Solar System', slug: '30kw' },
      { label: '50kW Solar System', slug: '50kw' },
      { label: '100kW Solar System', slug: '100kw' },
      { label: 'Commercial Installation', slug: 'installation' },
    ],
  },
]

export default function MegaDropdown({ label }) {
  const [open, setOpen] = useState(false)
  const [activeTab, setActiveTab] = useState(packagesData[0])

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button className="flex items-center gap-1 text-sm font-medium text-gray-600 transition-colors duration-200 hover:text-[#1a2e1d]">
        {label}
        <ChevronDown
          className={`h-4 w-4 transition-transform duration-300 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            className="absolute left-1/2 top-full z-50 mt-5 w-[820px] -translate-x-1/2"
          >
            <div className="overflow-hidden rounded-[24px] border border-[#d9efe0] bg-white shadow-[0_20px_60px_rgba(0,0,0,0.08)]">
              {/* TOP GREEN BAR */}
              <div className="relative h-[8px] bg-[#22c55e]">
                <div className="absolute left-[58px] top-[-20px] h-[40px] w-[40px] rounded-full bg-[#22c55e]" />
              </div>

              <div className="p-6">
                {/* TABS */}
                <div className="grid grid-cols-2 gap-5">
                  {packagesData.map((tab, i) => {
                    const Icon = tab.icon
                    const active = activeTab.label === tab.label

                    return (
                      <button
                        key={i}
                        onMouseEnter={() => setActiveTab(tab)}
                        className={`flex items-center gap-4 rounded-[18px] border px-5 py-5 text-left transition-all duration-300 ${
                          active
                            ? 'border-[#22c55e] bg-[#22c55e]'
                            : 'border-[#e5e7eb] bg-[#fafafa]'
                        }`}
                      >
                        <Icon
                          strokeWidth={1.8}
                          className={`h-10 w-10 ${
                            active ? 'text-white' : 'text-[#22c55e]'
                          }`}
                        />
                        <span
                          className={`text-[22px] font-medium tracking-[-0.03em] ${
                            active ? 'text-white' : 'text-[#5f5f5f]'
                          }`}
                        >
                          {tab.label}
                        </span>
                      </button>
                    )
                  })}
                </div>

                {/* MAIN BOX */}
                <div className="mt-6 rounded-[20px] border border-[#b7e7c4] bg-[#fcfffd] p-6">
                  <div className="grid grid-cols-[1fr_280px] gap-8">
                    {/* LEFT MENU */}
                    <div>
                      {activeTab.items.map((item, i) => (
                        <Link
                          key={i}
                          href={`/solar-packages/${activeTab.category}/${item.slug}`}
                          onClick={() => setOpen(false)}
                          className="group flex items-center justify-between border-b border-[#ebebeb] py-4"
                        >
                          <div className="flex items-center gap-4">
                            <div className="flex h-7 w-7 items-center justify-center rounded-full border border-[#22c55e]">
                              <ChevronRight className="h-4 w-4 text-[#22c55e]" />
                            </div>
                            <span className="text-[18px] font-medium text-[#666] transition-colors duration-300 group-hover:text-[#1a2e1d]">
                              {item.label}
                            </span>
                          </div>
                        </Link>
                      ))}
                    </div>

                    {/* RIGHT CARD */}
                    <div className="flex flex-col items-center justify-center rounded-[20px] bg-gradient-to-br from-[#f4fff6] to-[#ffffff] p-5 text-center">
                      <h3 className="text-[28px] font-bold leading-[1.1] tracking-[-0.04em] text-[#1a2e1d]">
                        Power Your Home
                      </h3>
                      <h4 className="mt-1 text-[28px] font-bold leading-[1.1] tracking-[-0.04em] text-[#22c55e]">
                        Cut Your Bills.
                      </h4>

                      <div className="mt-5 rounded-[18px] border border-[#b7e7c4] bg-white px-6 py-4 shadow-sm">
                        <div className="inline-flex rounded-md bg-[#22c55e] px-3 py-1 text-xs font-semibold text-white">
                          Starting from
                        </div>
                        <div className="mt-2 text-[56px] font-black leading-none tracking-[-0.06em] text-[#1a2e1d]">
                          $4999*
                        </div>
                      </div>

                      <p className="mt-4 text-[12px] leading-[1.4] text-[#7b7b7b]">
                        Premium solar installation packages
                      </p>

                      <Link
                        href={`/solar-packages/${activeTab.category}`}
                        onClick={() => setOpen(false)}
                        className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#22c55e] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#16a34a]"
                      >
                        Explore
                        <ChevronRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
