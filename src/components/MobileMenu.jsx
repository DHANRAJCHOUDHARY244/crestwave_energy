'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { navLinks } from '@/data/nav'

const overlay = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
}

const panel = {
  hidden: { x: '100%' },
  visible: {
    x: 0,
    transition: { type: 'spring', damping: 30, stiffness: 300 },
  },
  exit: { x: '100%', transition: { duration: 0.2 } },
}

const item = {
  hidden: { opacity: 0, x: 40 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: { delay: 0.1 + i * 0.06, duration: 0.3 },
  }),
}

export default function MobileMenu({ close, phone }) {
  const [expanded, setExpanded] = useState(null)

  return (
    <motion.div
      variants={overlay}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="fixed inset-0 z-50 lg:hidden"
    >
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={close}
      />
      <motion.div
        variants={panel}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="absolute right-0 top-0 bottom-0 w-72 bg-[#101A28] border-l border-[#2A3A4C] flex flex-col p-6 shadow-2xl overflow-y-auto"
      >
        <div className="flex justify-end mb-8">
          <button
            onClick={close}
            className="p-2 text-[#B8C4D4] hover:text-white transition-colors"
            aria-label="Close menu"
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
              <path d="M18 6L6 18" />
              <path d="M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex flex-col gap-1 mb-8">
          {navLinks.map((link, i) => (
            <motion.div
              key={link.label}
              variants={item}
              custom={i}
              initial="hidden"
              animate="visible"
            >
              {link.children ? (
                <div>
                  <button
                    onClick={() =>
                      setExpanded(expanded === link.label ? null : link.label)
                    }
                    className="w-full flex items-center justify-between px-4 py-3 text-lg font-medium text-[#B8C4D4] hover:text-white hover:bg-[#00C8F8]/10 rounded-xl transition-all duration-200"
                  >
                    {link.label}
                    <motion.svg
                      animate={{ rotate: expanded === link.label ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    >
                      <path d="m6 9 6 6 6-6" />
                    </motion.svg>
                  </button>
                  <motion.div
                    initial={false}
                    animate={{
                      height: expanded === link.label ? 'auto' : 0,
                      opacity: expanded === link.label ? 1 : 0,
                    }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="ml-4 pl-4 border-l-2 border-[#2A3A4C] my-1 space-y-0.5">
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={close}
                          className="block px-4 py-2 text-base text-[#7E8B99] hover:text-[#00C8F8] hover:bg-[#08121E] rounded-lg transition-all duration-150"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                </div>
              ) : (
                <Link
                  href={link.href}
                  onClick={close}
                  className="block px-4 py-3 text-lg font-medium text-[#B8C4D4] hover:text-white hover:bg-[#00C8F8]/10 rounded-xl transition-all duration-200"
                >
                  {link.label}
                </Link>
              )}
            </motion.div>
          ))}
        </div>

        <div className="mt-auto flex flex-col gap-4 pt-6 border-t border-[#2A3A4C]">
          <a
            href={`tel:${phone}`}
            className="flex items-center gap-2 text-sm font-semibold text-white"
          >
            <span>📞</span>
            {phone}
          </a>
          <Link
            href="/request-a-quote"
            onClick={close}
            className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold rounded-full bg-[#00C8F8] text-white hover:bg-[#009DD9] transition-colors"
          >
            Request a Quote
          </Link>
        </div>
      </motion.div>
    </motion.div>
  )
}
