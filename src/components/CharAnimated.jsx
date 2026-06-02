'use client'

import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { useRef } from 'react'

const cards = [
  {
    id: 1,
    image: '/landing_first_card.png',
    className: 'w-[340px]',
    initial: {
      top: '6%',
      left: '4%',
    },
    moveX: 520,
    moveY: 320,
  },

  {
    id: 2,
    image: '/landing_third_card.png',
    className: 'w-[340px]',
    initial: {
      top: '10%',
      right: '3%',
    },
    moveX: -520,
    moveY: 320,
  },

  {
    id: 3,
    image: '/landing_vertical_first.png',
    className: 'w-[240px]',
    initial: {
      top: '36%',
      left: '1%',
    },
    moveX: 420,
    moveY: 120,
  },

  {
    id: 4,
    image: '/landing_vertical_second.png',
    className: 'w-[240px]',
    initial: {
      top: '40%',
      right: '1%',
    },
    moveX: -420,
    moveY: 120,
  },

  {
    id: 5,
    image: '/landing_vertical_third.png',
    className: 'w-[240px]',
    initial: {
      bottom: '10%',
      left: '10%',
    },
    moveX: 320,
    moveY: -120,
  },
]

function FloatingCard({ card, progress }) {
  const x = useTransform(progress, [0, 1], [0, card.moveX])

  const y = useTransform(progress, [0, 1], [0, card.moveY])

  //   const scale = useTransform(progress, [0, 1], [1, 0.72])
  const scale = useTransform(
    progress,
    [0, 0.45, 0.75, 1],
    [1, 0.95, 0.72, 0.38],
  )

  const opacity = useTransform(progress, [0, 0.7, 1], [1, 0.95, 0.25])

  return (
    <motion.img
      src={card.image}
      alt=""
      draggable={false}
      className={`
        absolute
        object-contain
        pointer-events-none
        select-none
        will-change-transform
        transform-gpu
        ${card.className}
      `}
      style={{
        ...card.initial,
        x,
        y,
        scale,
        opacity,
        zIndex: 20,
      }}
    />
  )
}

export default function CharAnimated() {
  const containerRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 40,
    damping: 25,
    mass: 0.8,
  })

  const charScale = useTransform(smoothProgress, [0, 0.5, 1], [0.9, 0.96, 1])

  const charY = useTransform(smoothProgress, [0, 1], [80, -10])

  const scrollOpacity = useTransform(smoothProgress, [0, 0.08], [1, 0])

  return (
    <section ref={containerRef} className="relative h-[300vh] bg-black">
      {/* Sticky Scene */}
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Background Glow */}
        <div
          className="
            absolute
            left-1/2
            bottom-[-180px]
            -translate-x-1/2
            w-[1200px]
            h-[700px]
            rounded-full
            blur-3xl
            opacity-40
            pointer-events-none
          "
          style={{
            background:
              'radial-gradient(circle, rgba(80,120,255,0.35) 0%, rgba(236,72,153,0.12) 35%, rgba(0,0,0,0) 72%)',
          }}
        />

        {/* Cards */}
        {cards.map((card) => (
          <FloatingCard key={card.id} card={card} progress={smoothProgress} />
        ))}

        {/* Main Character */}
        <motion.img
          src="/main-char.png"
          alt=""
          draggable={false}
          className="
            absolute
            left-1/2
            bottom-[-40px]
            -translate-x-1/2
            w-[34vw]
            max-w-[480px]
            min-w-[200px]
            object-contain
            pointer-events-none
            select-none
            will-change-transform
            transform-gpu
          "
          style={{
            scale: charScale,
            y: charY,
            zIndex: 40,
          }}
        />

        {/* Scroll Indicator */}
        <motion.div
          className="
            absolute
            bottom-8
            left-1/2
            -translate-x-1/2
            flex
            flex-col
            items-center
            gap-2
            z-50
            pointer-events-none
          "
          style={{
            opacity: scrollOpacity,
          }}
        >
          <span className="text-[11px] tracking-[0.3em] uppercase text-white/40">
            Scroll
          </span>

          <motion.div
            className="w-px bg-white/40"
            animate={{
              height: ['6px', '36px', '6px'],
            }}
            transition={{
              repeat: Infinity,
              duration: 1.8,
              ease: 'easeInOut',
            }}
          />
        </motion.div>
      </div>
    </section>
  )
}
