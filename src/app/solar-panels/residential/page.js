'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { CheckCircle, ArrowRight, Zap, Sun, Home, Clock, Ruler, Banknote } from 'lucide-react'
import { residentialSystems } from '@/data/solar-content'

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
}

const stats = [
  { icon: Sun, label: 'Daily Output' },
  { icon: Banknote, label: 'Annual Savings' },
  { icon: Clock, label: 'Payback Period' },
  { icon: Ruler, label: 'Roof Space' },
  { icon: Zap, label: 'Inverter' },
  { icon: Home, label: 'Panels' },
]

export default function ResidentialPage() {
  const [selected, setSelected] = useState(0)
  const system = residentialSystems[selected]

  return (
    <main className="bg-white">
      {/* HERO */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1200&q=80"
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#050a08]/40" />
        </div>
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-block text-xs font-semibold tracking-[0.2em] text-[#0a3926] bg-white/80 backdrop-blur-sm px-4 py-1.5 rounded-full uppercase mb-4"
          >
            Residential Solar
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white tracking-tight"
          >
            Residential Solar Panels
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-lg text-green-100 max-w-2xl mx-auto"
          >
            Power your home with clean, renewable solar energy. Custom solutions for every roof and budget.
          </motion.p>
        </div>
      </section>

      {/* SYSTEM SIZE SELECTOR */}
      <section className="py-16 bg-green-50/50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} transition={{ duration: 0.5 }} className="text-center mb-10">
            <span className="text-xs font-semibold tracking-[0.15em] text-green-500 uppercase">
              Choose System Size
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
              Find Your Perfect System
            </h2>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {residentialSystems.map((sys, i) => (
              <button
                key={sys.size}
                onClick={() => setSelected(i)}
                className={`px-6 py-3 rounded-full text-sm font-semibold transition-all duration-200 ${
                  i === selected
                    ? 'bg-green-500 text-white shadow-lg shadow-green-200 scale-105'
                    : 'bg-white text-gray-700 hover:bg-green-50 border border-green-100'
                }`}
              >
                {sys.size}
              </button>
            ))}
          </div>

          {/* SYSTEM CARD */}
          <motion.div
            key={system.size}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="rounded-3xl bg-white shadow-xl shadow-green-900/5 ring-1 ring-green-100 overflow-hidden"
          >
            <div className="grid lg:grid-cols-2">
              <div className="p-8 sm:p-12">
                <span className="inline-block text-xs font-semibold tracking-[0.15em] text-green-500 uppercase bg-green-50 px-3 py-1 rounded-full mb-4">
                  {system.size} System
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">
                  {system.price}
                </h3>
                <p className="mt-1 text-sm text-gray-500">After government rebates</p>

                <div className="mt-8 grid grid-cols-2 gap-4">
                  {[
                    { label: 'Panels', value: system.panels },
                    { label: 'Daily Output', value: system.dailyOutput },
                    { label: 'Annual Savings', value: system.annualSavings },
                    { label: 'Payback', value: system.payback },
                    { label: 'Inverter', value: system.inverter },
                    { label: 'Roof Space', value: system.roofSpace },
                  ].map((stat) => (
                    <div key={stat.label} className="bg-green-50/50 rounded-xl p-4">
                      <p className="text-xs text-gray-500 mb-1">{stat.label}</p>
                      <p className="text-sm font-semibold text-gray-900">{stat.value}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative bg-green-50/30 p-8 sm:p-12 flex flex-col justify-center">
                <p className="text-sm font-medium text-green-600 uppercase tracking-wide mb-3">
                  Best For
                </p>
                <p className="text-base text-gray-700 leading-relaxed mb-6">
                  {system.bestFor}
                </p>

                <ul className="space-y-3">
                  {system.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm text-gray-700">
                      <CheckCircle className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={`/request-a-quote?system=${encodeURIComponent(system.size)}`}
                  className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-green-500 px-8 py-3.5 text-sm font-semibold text-white hover:bg-green-400 transition-all duration-200 hover:-translate-y-0.5 w-fit"
                >
                  Get a Quote for {system.size}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* COMPARISON TABLE */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} transition={{ duration: 0.5 }} className="text-center mb-12">
            <span className="text-xs font-semibold tracking-[0.15em] text-green-500 uppercase">
              Compare
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
              Compare Residential Systems
            </h2>
          </motion.div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-green-100">
                  <th className="text-left py-4 px-4 font-semibold text-gray-900">System</th>
                  <th className="text-left py-4 px-4 font-semibold text-gray-900">Price</th>
                  <th className="text-left py-4 px-4 font-semibold text-gray-900">Panels</th>
                  <th className="text-left py-4 px-4 font-semibold text-gray-900">Daily Output</th>
                  <th className="text-left py-4 px-4 font-semibold text-gray-900">Annual Savings</th>
                  <th className="text-left py-4 px-4 font-semibold text-gray-900">Payback</th>
                  <th className="text-left py-4 px-4 font-semibold text-gray-900"></th>
                </tr>
              </thead>
              <tbody>
                {residentialSystems.map((sys, i) => (
                  <tr
                    key={sys.size}
                    onClick={() => setSelected(i)}
                    className={`border-b border-green-50 cursor-pointer transition-colors ${
                      i === selected ? 'bg-green-50/50' : 'hover:bg-green-50/30'
                    }`}
                  >
                    <td className="py-4 px-4 font-semibold text-gray-900">{sys.size}</td>
                    <td className="py-4 px-4 text-gray-700">{sys.price}</td>
                    <td className="py-4 px-4 text-gray-700">{sys.panels}</td>
                    <td className="py-4 px-4 text-gray-700">{sys.dailyOutput}</td>
                    <td className="py-4 px-4 text-green-600 font-medium">{sys.annualSavings}</td>
                    <td className="py-4 px-4 text-gray-700">{sys.payback}</td>
                    <td className="py-4 px-4">
                      <span className="text-xs text-green-500 font-medium">
                        {i === selected ? 'Selected' : 'Select →'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.5 }}
            className="rounded-3xl bg-[#d1c2f4] p-10 sm:p-14 shadow-xl shadow-purple-200/30"
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
              Ready to power your home?
            </h2>
            <p className="mt-3 text-base text-gray-700 max-w-lg mx-auto">
              Get a free custom quote for your {system.size} residential solar system.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href={`/request-a-quote?system=${encodeURIComponent(system.size)}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-green-500 px-8 py-3.5 text-sm font-semibold text-white hover:bg-green-400 transition-all duration-200 hover:-translate-y-0.5"
              >
                Request a Quote
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact-us"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-gray-900 hover:bg-gray-50 transition-all duration-200 border border-gray-200"
              >
                Talk to an Expert
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
