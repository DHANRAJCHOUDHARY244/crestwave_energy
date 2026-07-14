'use client'

import { Quote, ArrowRight } from 'lucide-react'

export default function WildlifeSupportSection() {
  return (
    <section className="relative overflow-hidden bg-[#08121E] py-24 md:py-32">
      <div className="absolute left-[8%] top-[8%] h-[320px] w-[320px] rounded-full bg-[#00C8F8]/10 blur-[120px]" />
      <div className="absolute right-[12%] top-[10%] h-[260px] w-[260px] rounded-full bg-[#00C8F8]/10 blur-[120px]" />
      <div className="absolute bottom-[5%] left-[5%] h-[220px] w-[220px] rounded-full bg-[#00C8F8]/10 blur-[100px]" />
      <div className="absolute bottom-[6%] right-[5%] h-[260px] w-[260px] rounded-full bg-[#00C8F8]/10 blur-[120px]" />
      <div className="absolute left-1/2 top-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00C8F8]/10 blur-[140px]" />

      <svg
        className="absolute left-0 top-1/2 w-full -translate-y-1/2 opacity-[0.06]"
        viewBox="0 0 1440 320"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          d="M0 160C120 80 240 240 360 160C480 80 600 240 720 160C840 80 960 240 1080 160C1200 80 1320 240 1440 160"
          stroke="#00C8F8"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>

      <div className="relative z-10 mx-auto  max-w-[1280px] flex items-center gap-12 px-6 justify-center lg:px-10 text-center">
        {/* <div className="relative z-10 mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-12 px-6 md:grid-cols-[7fr_5fr] lg:px-10"> */}
        {/* <div className="relative">
          <div className="group relative overflow-hidden rounded-[32px] border border-[#2A3A4C] bg-[#101A28] shadow-lg transition-all duration-500 hover:-translate-y-1 hover:shadow-xl">
            <div className="relative aspect-[16/10]">
              <iframe
                className="absolute inset-0 h-full w-full"
                src="https://www.youtube.com/embed/WWjIg0cCKj8?si=BFIjHnJuPAVsdS3a"
                title="YouTube video player"
                frameborder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerpolicy="strict-origin-when-cross-origin"
                allowfullscreen
              ></iframe>
            </div>
          </div>

          <div className="mt-5 flex justify-center">
            <div className="inline-flex items-center gap-3 rounded-full border border-[#2A3A4C] bg-[#101A28] px-6 py-4 text-sm text-[#B8C4D4] shadow-sm">
              <span>🐢</span>
              Supporting marine life rescue and rehabilitation
            </div>
          </div>
        </div> */}

        <div className="relative flex flex-col items-center justify-center ">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#2A3A4C] bg-[#00C8F8]/10 px-5 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#00C8F8]">
            🌊 Proudly Supporting
          </div>

          <h2 className="max-w-[640px] text-3xl font-medium leading-[1.15] tracking-[-0.04em] text-white md:text-4xl lg:text-[48px]">
            CrestWave Energy proudly supporting{' '}
            <span className="text-[#00C8F8]">
              Coffs Coast Wildlife Sanctuary
            </span>
          </h2>

          <p className="mt-6 max-w-[620px] text-[15px] leading-[1.8] text-[#B8C4D4]">
            At CrestWave Energy, we believe in a cleaner, greener future—not
            just for people, but for our planet and its wildlife. That is why we
            are proudly supporting Coffs Coast Wildlife Sanctuary, helping
            rescue and rehabilitate incredible marine creatures like Coco, the
            sea turtle.
          </p>

          <div className="relative mt-8 overflow-hidden rounded-[24px] border border-[#2A3A4C] bg-[#101A28] p-6 shadow-md">
            <div className="absolute left-0 top-0 h-full w-[3px] bg-[#00C8F8]" />
            <Quote className="mb-4 h-7 w-7 text-[#00C8F8]/30" />
            <p className="relative z-10 text-base italic leading-[1.8] text-[#B8C4D4]">
              Every solar installation helps fund marine wildlife rescue
              operations and rehabilitation programs.
            </p>
          </div>

          <div className="mt-8 flex flex-col items-center gap-5">
            <button className="group inline-flex items-center gap-2 rounded-full bg-[#00C8F8] px-7 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(0,200,248,0.25)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#009DD9] hover:shadow-[0_15px_50px_rgba(0,200,248,0.35)]">
              Join Our Mission
              <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <p className="text-sm uppercase tracking-[0.25em] text-[#00C8F8]">
              Together, we can make a difference
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
