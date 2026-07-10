'use client'

import {
  ClipboardCheck,
  MessageSquareMore,
  Wrench,
  PiggyBank,
  ArrowRight,
} from 'lucide-react'

const steps = [
  {
    step: 'STEP-1',
    title: 'Check Eligibility',
    description:
      'Check out your eligibility by filling out the free quote form under specific products.',
    icon: ClipboardCheck,
    accent: 'bg-[#101A28]',
    glow: 'from-[#00C8F8]/20',
  },
  {
    step: 'STEP-2',
    title: 'Book Consultation',
    description:
      'Book a free virtual consultation with our agent to setup the installation schedule.',
    icon: MessageSquareMore,
    accent: 'bg-emerald-500',
    glow: 'from-emerald-500/20',
  },
  {
    step: 'STEP-3',
    title: 'Fast Installation',
    description:
      'Our professional team will be on your doorstep to perform the installation at scheduled time.',
    icon: Wrench,
    accent: 'bg-lime-500',
    glow: 'from-lime-500/20',
  },
  {
    step: 'STEP-4',
    title: 'Start Saving Bills',
    description:
      'Start saving your bills with 100% energy-efficient products under VEU program.',
    icon: PiggyBank,
    accent: 'bg-[#009DD9]',
    glow: 'from-[#009DD9]/20',
  },
]

export default function LifestyleStepsSection() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#08121E] via-[#101A28] to-[#0D1827]" />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(0,200,248,0.06),transparent_35%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(0,200,248,0.1),transparent_40%)]" />

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 lg:px-10">
        {/* Header */}
        <div className="mb-20 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-[#27E1FF]">
              Simple Process
            </p>

            <h2 className="max-w-[900px] text-4xl font-medium leading-[1.05] tracking-[-0.04em] text-white md:text-5xl lg:text-[64px]">
              Experience a Better Lifestyle in
              <span className="block text-[#27E1FF]">4 Easy Steps.</span>
            </h2>
          </div>

          <button className="group inline-flex h-[60px] items-center justify-center rounded-2xl bg-[#101A28] px-8 text-base font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
            Know More
            <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {steps.map((item, index) => {
            const Icon = item.icon

            return (
              <div
                key={index}
                className="group relative overflow-hidden rounded-[28px] border border-white/10 bg-[#101A28] p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_25px_60px_rgba(0,0,0,0.12)]"
              >
                {/* Large Step Number */}
                <div className="absolute right-5 top-2 text-[90px] font-bold leading-none text-[#00C8F8]/10">
                  {String(index + 1).padStart(2, '0')}
                </div>

                {/* Icon */}
                <div
                  className={`relative mb-8 flex h-16 w-16 items-center justify-center rounded-2xl ${item.accent} shadow-lg`}
                >
                  <Icon className="h-7 w-7 text-white" />
                </div>

                {/* Step */}
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#00C8F8]">
                  {item.step}
                </p>

                {/* Title */}
                <h3 className="mt-4 text-[30px] font-medium leading-[1.1] tracking-[-0.03em] text-white">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="mt-5 text-[15px] leading-[1.8] text-[#B8C4D4]">
                  {item.description}
                </p>

                {/* Hover Line */}
                <div className="mt-8 h-[3px] w-12 rounded-full bg-[#00C8F8] transition-all duration-300 group-hover:w-24" />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
