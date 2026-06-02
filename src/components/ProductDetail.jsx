"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function ProductDetail({ title, description, cards }) {
  return (
    <>
      <section className="relative pt-32 pb-12 bg-green-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link
              href="/our-product"
              className="text-sm text-green-600 hover:text-green-500 mb-4 inline-block"
            >
              &larr; Back to Products
            </Link>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
              {title}
            </h1>
            <p className="mt-2 text-gray-500">{description}</p>
          </motion.div>
        </div>
      </section>

      <section className="py-12 bg-green-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {cards.map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.12 }}
                className="rounded-2xl overflow-hidden bg-white border border-green-100 shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div className="h-56 overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-1">
                    {card.title}
                  </h2>
                  <p className="text-sm text-green-600 font-medium mb-3">
                    {card.specs}
                  </p>
                  <p className="text-sm text-gray-500 leading-relaxed mb-4">
                    {card.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-gray-900">
                      {card.price}
                    </span>
                    <Link
                      href="/contact-us"
                      className="px-5 py-2 rounded-full bg-green-500 text-white text-sm font-semibold hover:bg-green-400 transition-colors"
                    >
                      Get Quote
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
