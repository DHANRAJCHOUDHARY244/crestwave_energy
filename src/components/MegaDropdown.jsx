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
      <button className="flex items-center gap-1 text-sm font-medium text-[#B8C4D4] transition-colors duration-200 hover:text-white">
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
            <div className="overflow-hidden rounded-[24px] border border-[#2A3A4C] bg-[#101A28] shadow-[0_20px_60px_rgba(0,0,0,0.08)]">
              {/* TOP GREEN BAR */}
              <div className="relative h-[8px] bg-[#00C8F8]">
                <div className="absolute left-[58px] top-[-20px] h-[40px] w-[40px] rounded-full bg-[#00C8F8]" />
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
                            ? 'border-[#00C8F8] bg-[#00C8F8]'
                            : 'border-[#2A3A4C] bg-[#101A28]'
                        }`}
                      >
                        <Icon
                          strokeWidth={1.8}
                          className={`h-10 w-10 ${
                            active ? 'text-white' : 'text-[#00C8F8]'
                          }`}
                        />
                        <span
                          className={`text-[22px] font-medium tracking-[-0.03em] ${
                            active ? 'text-white' : 'text-[#B8C4D4]'
                          }`}
                        >
                          {tab.label}
                        </span>
                      </button>
                    )
                  })}
                </div>

                {/* MAIN BOX */}
                <div className="mt-6 rounded-[20px] border border-[#2A3A4C] bg-[#101A28] p-6">
                  <div className="grid grid-cols-[1fr_280px] gap-8">
                    {/* LEFT MENU */}
                    <div>
                      {activeTab.items.map((item, i) => (
                        <Link
                          key={i}
                          href={`/solar-packages/${activeTab.category}/${item.slug}`}
                          onClick={() => setOpen(false)}
                          className="group flex items-center justify-between border-b border-[#2A3A4C] py-4"
                        >
                          <div className="flex items-center gap-4">
                            <div className="flex h-7 w-7 items-center justify-center rounded-full border border-[#00C8F8]">
                              <ChevronRight className="h-4 w-4 text-[#00C8F8]" />
                            </div>
                            <span className="text-[18px] font-medium text-[#B8C4D4] transition-colors duration-300 group-hover:text-white">
                              {item.label}
                            </span>
                          </div>
                        </Link>
                      ))}
                    </div>

                    {/* RIGHT CARD */}
                    <div className="flex flex-col items-center justify-center rounded-[20px] bg-gradient-to-br from-[#101A28] to-[#182536] p-5 text-center">
                      <h3 className="text-[28px] font-bold leading-[1.1] tracking-[-0.04em] text-white">
                        Power Your Home
                      </h3>
                      <h4 className="mt-1 text-[28px] font-bold leading-[1.1] tracking-[-0.04em] text-[#00C8F8]">
                        Cut Your Bills.
                      </h4>

                      <div className="mt-5 rounded-[18px] border border-[#2A3A4C] bg-[#101A28] px-6 py-4 shadow-sm">
                        <div className="inline-flex rounded-md bg-[#00C8F8] px-3 py-1 text-xs font-semibold text-white">
                          Starting from
                        </div>
                        <div className="mt-2 text-[56px] font-black leading-none tracking-[-0.06em] text-white">
                          $4999*
                        </div>
                      </div>

                      <p className="mt-4 text-[12px] leading-[1.4] text-[#7E8B99]">
                        Premium solar installation packages
                      </p>

                      <Link
                        href={`/solar-packages/${activeTab.category}`}
                        onClick={() => setOpen(false)}
                        className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#00C8F8] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#009DD9]"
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
