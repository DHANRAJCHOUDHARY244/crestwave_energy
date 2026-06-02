"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const menuData = [
  {
    title: "Space Heating & Cooling System",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2v4" /><path d="M12 18v4" /><path d="M4.93 10.93l2.83 2.83" /><path d="M16.24 7.76l2.83-2.83" /><path d="M2 12h4" /><path d="M18 12h4" /><path d="M4.93 13.07l2.83-2.83" /><path d="M16.24 16.24l2.83 2.83" /><circle cx="12" cy="12" r="3" />
      </svg>
    ),
    links: [
      { label: "Ducted System", href: "/our-product" },
      { label: "Multi-Split System", href: "/our-product" },
      { label: "VRF System", href: "/our-product" },
    ],
  },
  {
    title: "Hot Water System",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7z" />
        <path d="M12 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
      </svg>
    ),
    links: [
      { label: "Residential Hot Water System", href: "/our-product/residential-hot-water" },
      { label: "Commercial Hot Water System", href: "/our-product/commercial-hot-water" },
    ],
  },
  {
    title: "Solar Battery",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="16" height="10" rx="2" />
        <path d="M22 11v2" /><path d="M6 11v2" /><path d="M10 11v2" /><path d="M14 11v2" />
      </svg>
    ),
    links: [
      { label: "Residential Solar Battery", href: "/our-product/residential-solar-battery" },
    ],
  },
];

export default function MegaMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const leaveTimer = useRef(null);

  useEffect(() => {
    return () => clearTimeout(leaveTimer.current);
  }, []);

  const handleEnter = () => {
    clearTimeout(leaveTimer.current);
    setOpen(true);
  };

  const handleLeave = () => {
    leaveTimer.current = setTimeout(() => setOpen(false), 200);
  };

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      {/* Trigger */}
      <Link
        href="/our-product"
        className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors duration-200 flex items-center gap-1"
      >
        Our Product
        <motion.svg
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <path d="m6 9 6 6 6-6" />
        </motion.svg>
      </Link>

      {/* Dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute left-1/2 -translate-x-1/2 top-full pt-3 z-50"
            onMouseEnter={handleEnter}
            onMouseLeave={handleLeave}
          >
            <div className="bg-white rounded-2xl shadow-xl shadow-gray-200/50 border border-gray-100 p-8 w-[720px]">
              <div className="flex gap-0">
                {/* Column 1: Overview */}
                <div className="pr-8 border-r border-gray-200 w-[200px] shrink-0">
                  <h3 className="text-base font-semibold text-gray-900 mb-2">
                    Our Products
                  </h3>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    Premium solar and energy-efficient solutions for your home
                    and business.
                  </p>
                </div>

                {/* Columns 2–4: Categories */}
                {menuData.map((col, i) => (
                  <div
                    key={col.title}
                    className={`flex-1 px-6 ${
                      i < menuData.length - 1 ? "border-r border-gray-200" : ""
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-4">
                      {col.icon}
                      <h4 className="text-sm font-semibold text-gray-900">
                        {col.title}
                      </h4>
                    </div>
                    <ul className="space-y-2.5">
                      {col.links.map((link) => (
                        <li key={link.label}>
                          <Link
                            href={link.href}
                            onClick={() => setOpen(false)}
                            className="text-sm text-gray-500 hover:text-green-600 transition-colors duration-200 block"
                          >
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
