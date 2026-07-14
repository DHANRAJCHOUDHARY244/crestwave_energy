'use client'

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search,
  ChevronDown,
  Shield,
  BadgeCheck,
  Phone,
  ArrowRight,
  PiggyBank,
  CreditCard,
  Wrench,
  Sun,
  Battery,
  Zap,
  Car,
  Thermometer,
  Wind,
  Building2,
  MapPin,
  Factory,
  Star,
  FileCheck,
  Users,
  BookOpen,
  HeadphonesIcon,
  Award,
} from 'lucide-react'
import Link from 'next/link'
import CTASection from '@/components/CTASection'

const categoryIcons = {
  'Government Rebates & Incentives': PiggyBank,
  'Finance & Payment': CreditCard,
  'Installation Process': Wrench,
  'Solar Panels': Sun,
  'Solar Batteries': Battery,
  Inverters: Zap,
  'EV Chargers': Car,
  'Heat Pumps': Thermometer,
  'Air Conditioning': Wind,
  'Commercial Solutions': Building2,
  'Service Areas': MapPin,
  'Brands We Install': Factory,
  'Warranty & Support': Shield,
  'Customer Resources': Users,
  'Trust & Compliance': BadgeCheck,
}

const sections = [
  {
    id: 'government',
    title: 'Government Rebates & Incentives',
    items: [
      'Solar Battery Rebate FAQ',
      'STC Explained',
      'Federal Battery Rebate',
      'ACT Rebates',
      'NSW Battery Incentive',
      'VEEC',
      'ESC',
      'Eligibility Criteria',
      'Claim Process',
      'Required Documents',
    ],
  },
  {
    id: 'finance',
    title: 'Finance & Payment',
    items: [
      'Interest-Free Finance',
      'Buy Now Pay Later',
      'Green Loans',
      'Payment Options',
      'Deposit Required?',
      'Commercial Finance',
    ],
  },
  {
    id: 'installation',
    title: 'Installation Process',
    items: [
      'Site Inspection',
      'Pre-Approval',
      'DNSP Approval',
      'Grid Connection',
      'Installation Day',
      'Commissioning',
      'Final Inspection',
      'Warranty Registration',
    ],
  },
  {
    id: 'panels',
    title: 'Solar Panels',
    items: [
      'Best Solar Panels',
      'Panel Efficiency',
      'Mono vs Bifacial',
      'Panel Lifespan',
      'Cleaning & Maintenance',
      'Performance Guarantee',
    ],
  },
  {
    id: 'batteries',
    title: 'Solar Batteries',
    items: [
      'AC vs DC Coupled',
      'Backup Power',
      'Blackout Protection',
      'Battery Expansion',
      'Battery Monitoring',
      'Battery ROI',
    ],
  },
  {
    id: 'inverters',
    title: 'Inverters',
    items: [
      'Hybrid Inverter',
      'Micro Inverter',
      'String Inverter',
      'Monitoring App',
      'Wi-Fi Setup',
      'Warranty',
    ],
  },
  {
    id: 'ev',
    title: 'EV Chargers',
    items: [
      'Home EV Charger',
      'Commercial EV Charging',
      'Tesla Charger',
      'Solar EV Charging',
      'Charging Speed',
    ],
  },
  {
    id: 'heatpumps',
    title: 'Heat Pumps',
    items: [
      'Heat Pump Rebate',
      'Running Cost',
      'Heat Pump vs Electric Hot Water',
      'Installation Time',
      'Maintenance',
    ],
  },
  {
    id: 'aircon',
    title: 'Air Conditioning',
    items: [
      'Split System',
      'Multi Split',
      'Ducted AC',
      'Reverse Cycle',
      'Energy Rating',
    ],
  },
  {
    id: 'commercial',
    title: 'Commercial Solutions',
    items: [
      'Commercial Solar',
      'Battery Storage',
      'Demand Management',
      'Warehouses',
      'Factories',
      'Offices',
      'Schools',
    ],
  },
  {
    id: 'areas',
    title: 'Service Areas',
    items: [
      'ACT',
      'Canberra',
      'NSW',
      'Sydney',
      'Newcastle',
      'Wollongong',
      'Melbourne',
      'Victoria',
    ],
  },
  {
    id: 'brands',
    title: 'Brands We Install',
    items: [
      'FoxESS',
      'Sungrow',
      'Sigenergy',
      'GoodWe',
      'Alpha ESS',
      'Sofar',
      'Dyness',
      'Pylontech',
      'Jinko',
      'Trina',
      'JA Solar',
      'Canadian Solar',
    ],
  },
  {
    id: 'warranty',
    title: 'Warranty & Support',
    items: [
      'Product Warranty',
      'Workmanship Warranty',
      'Service Call',
      'Maintenance',
      'Monitoring Support',
      'Emergency Support',
    ],
  },
  {
    id: 'resources',
    title: 'Customer Resources',
    items: [
      'Referral Program',
      'Reviews',
      'Case Studies',
      'Installation Gallery',
      'Blogs',
      'Energy Saving Tips',
    ],
  },
  {
    id: 'trust',
    title: 'Trust & Compliance',
    items: [
      'Why Choose Crestwave Energy?',
      'CEC Accredited Installers',
      'Australian Standards',
      'Public Liability Insurance',
      'Licensed Electricians',
      'Safety Standards',
    ],
  },
]

export default function RebatePage() {
  const [search, setSearch] = useState('')
  const [expanded, setExpanded] = useState(null)
  const [activeTab, setActiveTab] = useState('all')

  const filteredSections = useMemo(() => {
    if (!search.trim()) return sections
    const q = search.toLowerCase()
    return sections
      .map((s) => ({
        ...s,
        items: s.items.filter((item) => item.toLowerCase().includes(q)),
      }))
      .filter((s) => s.items.length > 0)
  }, [search])

  const tabSections = useMemo(() => {
    if (activeTab === 'all') return filteredSections
    return filteredSections.filter((s) => s.id === activeTab)
  }, [activeTab, filteredSections])

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-[#08121E] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(0,200,248,0.06),transparent_50%)]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#00C8F8]/20 bg-[#00C8F8]/5 px-4 py-1.5 text-xs font-medium text-[#00C8F8] mb-6">
              <BadgeCheck size={14} />
              Rebates, Incentives & Resources
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6">
              Everything You Need to Know
            </h1>
            <p className="text-lg text-[#7E8B99] max-w-2xl mx-auto">
              Government rebates, installation guides, product comparisons, and
              answers to every question about solar and energy solutions.
            </p>
          </motion.div>

          {/* Search */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-10 max-w-xl mx-auto relative"
          >
            <Search
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7E8B99]"
            />
            <input
              type="text"
              placeholder="Search all FAQs, rebates, and guides..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-[#2A3A4C] bg-[#101A28] pl-12 pr-4 py-4 text-white placeholder-[#7E8B99] text-base focus:outline-none focus:border-[#00C8F8] focus:ring-1 focus:ring-[#00C8F8] transition-all"
            />
          </motion.div>
        </div>
      </section>

      {/* Tab Navigation */}
      <section className="bg-[#08121E] border-b border-[#2A3A4C] sticky top-[72px] z-40 backdrop-blur-md bg-[#08121E]/90">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 overflow-x-auto py-3 scrollbar-hide">
            <TabButton
              active={activeTab === 'all'}
              onClick={() => setActiveTab('all')}
            >
              All Topics
            </TabButton>
            {sections.map((s) => (
              <TabButton
                key={s.id}
                active={activeTab === s.id}
                onClick={() => setActiveTab(s.id)}
              >
                {s.title}
              </TabButton>
            ))}
          </div>
        </div>
      </section>

      {/* Sections */}
      <section className="bg-[#08121E] py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {tabSections.length === 0 && (
            <div className="text-center py-20">
              <Search size={48} className="mx-auto text-[#2A3A4C] mb-4" />
              <p className="text-[#7E8B99] text-lg">
                No results found for &quot;{search}&quot;
              </p>
            </div>
          )}

          <div className="space-y-4">
            {tabSections.map((section, idx) => {
              const Icon = categoryIcons[section.title] || FileCheck
              return (
                <motion.div
                  key={section.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="rounded-2xl border border-[#2A3A4C] bg-[#101A28] overflow-hidden"
                >
                  <button
                    onClick={() =>
                      setExpanded(expanded === section.id ? null : section.id)
                    }
                    className="w-full flex items-center gap-4 px-6 py-5 text-left hover:bg-white/[0.02] transition-colors"
                  >
                    <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-[#00C8F8]/10 flex items-center justify-center">
                      <Icon size={20} className="text-[#00C8F8]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-semibold text-white">
                        {section.title}
                      </h3>
                      <p className="text-sm text-[#7E8B99]">
                        {section.items.length}{' '}
                        {section.items.length === 1 ? 'topic' : 'topics'}
                      </p>
                    </div>
                    <ChevronDown
                      size={20}
                      className={`text-[#7E8B99] transition-transform duration-300 ${
                        expanded === section.id ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {expanded === section.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-5 border-t border-[#2A3A4C]">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 pt-4">
                            {section.items.map((item) => (
                              <div
                                key={item}
                                // href={`/rebate/${section.id}#${item
                                //   .toLowerCase()
                                //   .replace(/[^a-z0-9]+/g, '-')
                                //   .replace(/(^-|-$)/g, '')}`}
                                className="group flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-[#00C8F8]/5 transition-colors"
                              >
                                <ArrowRight
                                  size={14}
                                  className="text-[#00C8F8] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all flex-shrink-0"
                                />
                                <span className="text-sm text-[#B0BEC5] group-hover:text-white transition-colors">
                                  {item}
                                </span>
                              </div>
                              // <Link
                              //   key={item}
                              //   href={`/rebate/${section.id}#${item
                              //     .toLowerCase()
                              //     .replace(/[^a-z0-9]+/g, '-')
                              //     .replace(/(^-|-$)/g, '')}`}
                              //   className="group flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-[#00C8F8]/5 transition-colors"
                              // >
                              //   <ArrowRight
                              //     size={14}
                              //     className="text-[#00C8F8] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all flex-shrink-0"
                              //   />
                              //   <span className="text-sm text-[#B0BEC5] group-hover:text-white transition-colors">
                              //     {item}
                              //   </span>
                              // </Link>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#08121E] py-20 border-t border-[#2A3A4C]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-[#00C8F8]/20 bg-gradient-to-br from-[#00C8F8]/5 to-transparent p-10 sm:p-14"
          >
            <Award size={40} className="mx-auto text-[#00C8F8] mb-4" />
            <h2 className="text-3xl font-bold text-white mb-4">
              Still Have Questions?
            </h2>
            <p className="text-[#7E8B99] max-w-lg mx-auto mb-8">
              Our team of CEC-accredited experts is ready to help you navigate
              rebates, choose the right system, and get the best value.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="tel:+61466930804"
                className="inline-flex items-center gap-2 rounded-xl bg-[#00C8F8] px-8 py-3.5 text-sm font-semibold text-[#08121E] hover:bg-[#27E1FF] transition-colors"
              >
                <Phone size={16} />
                +61 466 930 804
              </a>
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 rounded-xl border border-[#2A3A4C] bg-[#101A28] px-8 py-3.5 text-sm font-semibold text-white hover:border-[#00C8F8] transition-colors"
              >
                <HeadphonesIcon size={16} />
                Get a Free Quote
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <CTASection />
    </>
  )
}

function TabButton({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      className={`flex-shrink-0 rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-all ${
        active
          ? 'bg-[#00C8F8] text-[#08121E]'
          : 'bg-[#101A28] text-[#7E8B99] hover:text-white hover:bg-[#1A2A3C] border border-[#2A3A4C]'
      }`}
    >
      {children}
    </button>
  )
}
