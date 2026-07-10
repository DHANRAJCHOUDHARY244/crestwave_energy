'use client'

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { blogPosts, HERO_IMAGE, POSTS_PER_PAGE } from '@/data/blog'

export default function BlogPage() {
  const [page, setPage] = useState(1)
  const totalPages = Math.ceil(blogPosts.length / POSTS_PER_PAGE)

  const currentPosts = useMemo(() => {
    const start = (page - 1) * POSTS_PER_PAGE
    return blogPosts.slice(start, start + POSTS_PER_PAGE)
  }, [page])

  const pages = useMemo(() => {
    const maxVisible = 7
    const half = Math.floor(maxVisible / 2)
    let start = Math.max(1, page - half)
    let end = start + maxVisible - 1
    if (end > totalPages) {
      end = totalPages
      start = Math.max(1, end - maxVisible + 1)
    }
    const arr = []
    for (let i = start; i <= end; i++) arr.push(i)
    return arr
  }, [page, totalPages])

  return (
    <>
      {/* Hero Banner */}
      <section className="relative pt-20">
        <div className="relative h-[320px] sm:h-[400px] lg:h-[480px] overflow-hidden">
          <img
            src={HERO_IMAGE}
            alt="Solar energy blog"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#08121E]/80 via-[#08121E]/30 to-transparent" />
          <div className="absolute bottom-0 inset-x-0 p-8 sm:p-12 lg:p-16">
            <div className="mx-auto max-w-7xl">
              <span className="text-xs font-semibold tracking-[0.2em] text-[#27E1FF] uppercase">
                Our Blog
              </span>
              <h1 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
                Solar Tips & Energy Guides
              </h1>
              <p className="mt-3 text-base text-[#B8C4D4] max-w-xl">
                Expert advice on solar panels, battery storage, rebates, and
                energy efficiency for Victorian homes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-16 lg:py-20 bg-[#08121E]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={page}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.25 }}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {currentPosts.map((post) => (
                <Link key={post.id} href={`/blog/${post.slug}`}>
                  <motion.article
                    layout
                    className="rounded-2xl overflow-hidden bg-[#101A28] border border-[#2A3A4C] shadow-sm hover:shadow-md transition-shadow duration-300 group h-full flex flex-col"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-full bg-[#101A28]/95 text-[#00C8F8]">
                        {post.tag}
                      </span>
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                      <h3 className="text-base font-semibold text-white mb-2 leading-snug line-clamp-2 group-hover:text-[#00C8F8] transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-sm text-[#7E8B99] leading-relaxed mb-4 line-clamp-3">
                        {post.description}
                      </p>
                      <div className="mt-auto flex items-center justify-between">
                        <span className="text-xs text-[#7E8B99]">
                          {post.date}
                        </span>
                        <span className="text-sm font-semibold text-[#00C8F8] group-hover:text-[#00C8F8]/100 transition-colors">
                          Read More &rarr;
                        </span>
                      </div>
                    </div>
                  </motion.article>
                </Link>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-12 flex items-center justify-center gap-2">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="px-4 py-2 rounded-lg text-sm font-medium border border-[#2A3A4C] bg-[#101A28] text-[#B8C4D4] hover:bg-[#08121E] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                Previous
              </button>

              {pages.map((p) => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={`w-10 h-10 rounded-lg text-sm font-medium transition-all duration-200 ${
                    p === page
                      ? 'bg-[#00C8F8] text-white shadow-md shadow-[#00C8F8]/20'
                      : 'border border-[#2A3A4C] bg-[#101A28] text-[#B8C4D4] hover:bg-[#08121E]'
                  }`}
                >
                  {p}
                </button>
              ))}

              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="px-4 py-2 rounded-lg text-sm font-medium border border-[#2A3A4C] bg-[#101A28] text-[#B8C4D4] hover:bg-[#08121E] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                Next
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
