'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { navLinks, phone } from '@/data/nav'
import SolarPanelsMegaMenu from './SolarPanelsMegaMenu'
import MegaDropdown from './MegaDropdown'
import NavDropdown from './NavDropdown'
import MobileMenu from './MobileMenu'

import { Phone } from 'lucide-react'

function CallPulse() {
  return (
    <div className="relative flex items-center justify-center w-20 h-20">
      {/* OUTER LIGHT PINK GLOW */}
      <motion.div
        className="absolute rounded-full bg-[#ffc1d6]"
        style={{
          width: 80,
          height: 80,
          filter: 'blur(1px)',
        }}
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.75, 0.95, 0.75],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* PINK RING */}
      <motion.div
        className="absolute rounded-full border-[10px] border-[#ff2f86]"
        style={{
          width: 70,
          height: 70,
        }}
        animate={{
          scale: [1, 1.03, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* CENTER BUTTON */}
      <motion.div
        className="relative z-10 flex items-center justify-center rounded-full bg-[#ff006e]"
        style={{
          width: 42,
          height: 42,
          boxShadow:
            '0 0 30px rgba(255,0,110,0.45), inset 0 0 10px rgba(255,255,255,0.12)',
        }}
        animate={{
          scale: [1, 1.04, 1],
        }}
        transition={{
          duration: 1.8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <Phone
          size={18}
          strokeWidth={3.5}
          className="text-gray-900 fill-white rotate-[12deg]"
        />
      </motion.div>
    </div>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
  }, [mobileOpen])

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? ' bg-green-50/95 backdrop-blur-xl border-b border-green-200 shadow-lg shadow-green-200/20'
            : 'bg-transparent'
        }`}
      >
        <nav className="mx-auto max-w-7xl flex items-center justify-between px-4 sm:px-6 lg:px-8 h-16 lg:h-20">
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <Image
              // src="/Aussie_l.png"
              src="/Aussie_main_logo.jpeg"
              alt="Aussieenergreen"
              width={160}
              height={40}
              className="h-8 w-auto"
              priority
            />
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) =>
              link.children ? (
                link.label === 'Solar Panels' ? (
                  <SolarPanelsMegaMenu key={link.label} label={link.label} />
                ) : link.label === 'Solar Packages' ? (
                  <MegaDropdown
                    key={link.label}
                    label={link.label}
                    children={link.children}
                  />
                ) : (
                  <NavDropdown
                    key={link.label}
                    label={link.label}
                    children={link.children}
                  />
                )
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors duration-200"
                >
                  {link.label}
                </Link>
              ),
            )}
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <a
              href={`tel:${phone}`}
              className="flex items-center gap-2 text-sm font-semibold text-gray-900 hover:text-[#0a3926] transition-colors group"
            >
              <CallPulse />
              {phone}
            </a>
            <Link
              href="/request-a-quote"
              className="inline-flex items-center px-5 py-2.5 text-sm font-semibold rounded-full bg-[#2b8f52] text-white hover:bg-green-400 transition-colors duration-200"
            >
              Request a Quote
            </Link>
          </div>

          <button
            onClick={() => setMobileOpen(true)}
            className="lg:hidden p-2 -mr-2 text-gray-600 hover:text-gray-900 transition-colors"
            aria-label="Open menu"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M3 6h18" />
              <path d="M3 12h18" />
              <path d="M3 18h18" />
            </svg>
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <MobileMenu close={() => setMobileOpen(false)} phone={phone} />
        )}
      </AnimatePresence>
    </>
  )
}
