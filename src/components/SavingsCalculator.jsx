'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'

export default function SavingsCalculator() {
  const [bill, setBill] = useState(250)
  const [dayUsage, setDayUsage] = useState(16)

  const estimatedSavings = Math.round(bill * 0.7)
  const tenYearSavings = (estimatedSavings * 12 * 10).toLocaleString()

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#00C8F8] uppercase mb-4">
            <span>💰</span> Save Money
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#00C8F8] tracking-tight">
            You could save ${tenYearSavings} in 10 years.
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl border border-[#2A3A4C] bg-[#101A28]/80 p-8 lg:p-10"
        >
          <div className="grid sm:grid-cols-2 gap-8 mb-8">
            <div>
              <label className="block text-sm font-medium text-[#B8C4D4] mb-3">
                When your electricity bill is
              </label>
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl font-bold text-white">$</span>
                <input
                  type="number"
                  value={bill}
                  onChange={(e) => setBill(Number(e.target.value))}
                  className="w-24 px-3 py-2 rounded-lg bg-[#101A28] border border-[#2A3A4C] text-white text-lg font-semibold text-center focus:outline-none focus:border-[#00C8F8] transition-colors"
                />
                <span className="text-sm text-[#7E8B99]">per month</span>
              </div>
              <input
                type="range"
                min="50"
                max="800"
                value={bill}
                onChange={(e) => setBill(Number(e.target.value))}
                className="w-full accent-[#00C8F8]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#B8C4D4] mb-3">
                Daily Daytime Usage
              </label>
              <div className="flex items-center gap-3 mb-3">
                <input
                  type="number"
                  value={dayUsage}
                  onChange={(e) => setDayUsage(Number(e.target.value))}
                  className="w-20 px-3 py-2 rounded-lg bg-[#101A28] border border-[#2A3A4C] text-white text-lg font-semibold text-center focus:outline-none focus:border-[#00C8F8] transition-colors"
                />
                <span className="text-sm text-[#7E8B99]">kWh</span>
              </div>
              <input
                type="range"
                min="5"
                max="50"
                value={dayUsage}
                onChange={(e) => setDayUsage(Number(e.target.value))}
                className="w-full accent-[#00C8F8]"
              />
            </div>
          </div>

          <div className="rounded-xl bg-[#101A28]/90 border border-[#2A3A4C] p-6 mb-6">
            <h3 className="text-sm font-semibold text-[#7E8B99] uppercase tracking-wider mb-4">
              Energy Bill
            </h3>
            <div className="flex items-center justify-between gap-4">
              <div className="text-center flex-1">
                <div className="text-xs text-[#7E8B99] mb-1">
                  Bill Without Solar
                </div>
                <div className="text-3xl font-bold text-white">${bill}</div>
              </div>
              <div className="text-2xl text-[#00C8F8]">&rarr;</div>
              <div className="text-center flex-1">
                <div className="text-xs text-[#7E8B99] mb-1">
                  Bill With Solar
                </div>
                <div className="text-3xl font-bold text-[#00C8F8]">
                  ${estimatedSavings}
                </div>
              </div>
            </div>
          </div>

          <Link
            href="/contact-us"
            className="block text-center py-3.5 rounded-full bg-[#101A28] text-white font-semibold hover:bg-[#009DD9] transition-all duration-200 hover:shadow-lg hover:shadow-[#00C8F8]/25"
          >
            Save Now &rarr;
          </Link>

          <p className="mt-4 text-xs text-[#7E8B99] text-center leading-relaxed">
            ⚠️ DISCLAIMER: This solar power calculator is for estimation
            purposes only. It serves as a general guide. Cost savings may vary
            depending on location, installation costs, product selection and
            other variables.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
