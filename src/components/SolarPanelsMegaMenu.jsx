'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronRight, Sun, Battery, Cpu, Wrench, Zap } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const tabs = [
  {
    title: 'Solar Panel\nSystem',
    icon: Sun,
    links: [
      { label: 'Solar Panel System', href: '/solar-panels' },
      {
        label: 'What is Solar Panel?',
        href: '/solar-panels/what-is-solar-panel',
      },
      {
        label: 'Latest Solar Panel Technology',
        href: '/solar-panels/latest-solar-panel-technology',
      },
      { label: 'Solar Panel Installation', href: '/solar-panels/installation' },
      { label: 'Solar Panel Cleaning', href: '/solar-panels/cleaning' },
      { label: 'Solar Panel Maintenance', href: '/solar-panels/maintenance' },
      { label: 'Solar Buyer Guide', href: '/solar-panels/solar-buyer-guide' },
      { label: 'Solar Blog', href: '/blog' },
    ],
  },
  {
    title: 'Solar\nBatteries',
    icon: Battery,
    links: [
      { label: 'Home Battery Storage', href: '/solar-batteries' },
      { label: 'Tesla Powerwall', href: '/solar-batteries/tesla-powerwall' },
      { label: 'Battery Rebates', href: '/solar-batteries/rebates' },
      { label: 'Battery Installation', href: '/solar-batteries/installation' },
      { label: 'Battery Maintenance', href: '/solar-batteries/maintenance' },
      { label: 'Off Grid Battery', href: '/solar-batteries/off-grid' },
      {
        label: 'Hybrid Battery Systems',
        href: '/solar-batteries/hybrid-systems',
      },
      {
        label: 'Battery Savings Guide',
        href: '/solar-batteries/savings-guide',
      },
    ],
  },
  {
    title: 'Solar\nInverters',
    icon: Cpu,
    links: [
      { label: 'Premium Inverters', href: '/solar-inverters' },
      { label: 'Hybrid Inverters', href: '/solar-inverters/hybrid' },
      { label: 'Inverter Installation', href: '/solar-inverters/installation' },
      { label: 'Micro Inverters', href: '/solar-inverters/micro' },
      { label: 'String Inverters', href: '/solar-inverters/string' },
      { label: 'Inverter Comparison', href: '/solar-inverters/comparison' },
      { label: 'Warranty Support', href: '/solar-inverters/warranty' },
      { label: 'Inverter Buyer Guide', href: '/solar-inverters/buyer-guide' },
    ],
  },
  // {
  //   title: 'Solar\nInstallers',
  //   icon: Wrench,
  //   links: [
  //     { label: 'Local Solar Installers', href: '/solar-installers' },
  //     { label: 'Certified Installers', href: '/solar-installers/certified' },
  //     { label: 'Installation Process', href: '/solar-installers/process' },
  //     { label: 'Solar Inspection', href: '/solar-installers/inspection' },
  //     { label: 'Commercial Installers', href: '/solar-installers/commercial' },
  //     { label: 'Residential Installers', href: '/solar-installers/residential' },
  //     { label: 'Installation Warranty', href: '/solar-installers/warranty' },
  //     { label: 'Book Consultation', href: '/request-a-quote' },
  //   ],
  // },
  // {
  //   title: 'Solar\nEnergy',
  //   icon: Zap,
  //   links: [
  //     { label: 'Renewable Energy', href: '/solar-energy' },
  //     { label: 'Clean Energy Benefits', href: '/solar-energy/clean-energy-benefits' },
  //     { label: 'Energy Savings', href: '/solar-energy/savings' },
  //     { label: 'Green Energy Future', href: '/solar-energy/green-future' },
  //     { label: 'Government Rebates', href: '/solar-energy/government-rebates' },
  //     { label: 'Energy Efficiency', href: '/solar-energy/efficiency' },
  //     { label: 'Carbon Reduction', href: '/solar-energy/carbon-reduction' },
  //     { label: 'Energy Blog', href: '/blog' },
  //   ],
  // },
]

export default function SolarPanelsMegaMenu({ label }) {
  const [open, setOpen] = useState(false)
  const [activeTab, setActiveTab] = useState(0)

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button className="flex items-center gap-1 text-sm font-medium text-gray-600 transition-colors duration-200 hover:text-[#1a2e1d]">
        {label}
        <svg
          className={`h-3 w-3 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      <AnimatePresence>
        {open && (
          <div className="absolute left-1/2 top-full z-50 mt-6 w-[900px] -translate-x-1/2">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 14 }}
              transition={{ duration: 0.22 }}
              className="overflow-hidden rounded-[14px] border border-green-100 bg-[#f5f7f4] shadow-[0_35px_90px_rgba(0,0,0,0.12)]"
            >
              {/* TOP BAR */}
              <div className="relative h-[10px] bg-[#22c55e]">
                <div className="absolute left-20 top-0 h-[24px] w-[44px] rounded-b-full bg-[#22c55e]" />
              </div>

              <div className="p-6">
                {/* TOP CATEGORY CARDS */}
                <div className="grid grid-cols-5 gap-3">
                  {tabs.map((tab, index) => {
                    const Icon = tab.icon
                    const active = activeTab === index

                    return (
                      <button
                        key={index}
                        onMouseEnter={() => setActiveTab(index)}
                        className={`group relative flex h-[130px] flex-col items-center justify-center rounded-[16px] border transition-all duration-300 ${
                          active
                            ? 'border-[#facc15] bg-[#facc15]'
                            : 'border-gray-200 bg-[#f5f5f5] hover:border-[#22c55e]'
                        }`}
                      >
                        <Icon
                          className={`h-10 w-10 transition-colors duration-300 ${
                            active ? 'text-[#1a2e1d]' : 'text-[#22c55e]'
                          }`}
                          strokeWidth={1.5}
                        />

                        <h3
                          className={`mt-4 whitespace-pre-line text-center text-[15px] font-medium leading-[1.3] tracking-[-0.03em] transition-colors duration-300 ${
                            active ? 'text-[#1a2e1d]' : 'text-gray-500'
                          }`}
                        >
                          {tab.title}
                        </h3>
                      </button>
                    )
                  })}
                </div>

                {/* BOTTOM CONTENT */}
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className="mt-6 rounded-[14px] border-2 border-[#22c55e] bg-[#f7f7f7] p-6"
                >
                  <div className="grid grid-cols-2 gap-x-6 gap-y-1">
                    {tabs[activeTab].links.map((link, index) => (
                      <Link
                        key={index}
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className="group flex items-center gap-3 border-b border-gray-300/80 py-2.5 transition-all duration-300 hover:border-[#22c55e]"
                      >
                        <div className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#22c55e] text-[#22c55e] transition-all duration-300 group-hover:bg-[#22c55e] group-hover:text-white">
                          <ChevronRight className="h-3 w-3" strokeWidth={2.5} />
                        </div>
                        <span className="text-[13px] font-medium tracking-[-0.03em] text-gray-500 transition-colors duration-300 group-hover:text-[#1a2e1d]">
                          {link.label}
                        </span>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
