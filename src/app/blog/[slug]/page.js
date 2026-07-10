'use client'

import { useParams } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { blogPosts } from '@/data/blog'

function cleanContent(html = '') {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, '')
    .replace(/<form[\s\S]*?<\/form>/gi, '')
    .replace(/<iframe[\s\S]*?<\/iframe>/gi, '')
    .replace(/ class="[^"]*"/gi, '')
    .replace(/ style="[^"]*"/gi, '')
    .replace(/ data-[^=]+="[^"]*"/gi, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&#8217;/g, "'")
    .replace(/&#8211;/g, '–')
    .replace(/&#038;/g, '&')
    .replace(/<p>\s*<\/p>/gi, '')
}

export default function BlogPostPage() {
  const { slug } = useParams()
  const post = blogPosts.find((p) => p.slug === slug)

  if (!post) {
    return (
      <section className="min-h-screen flex items-center justify-center bg-[#101A28]">
        <div className="text-center">
          <span className="text-5xl mb-4 block">📭</span>
          <h1 className="text-2xl font-bold text-white">Post not found</h1>
          <Link
            href="/blog"
            className="mt-3 inline-block text-[#00C8F8] font-semibold hover:text-[#00C8F8]/100"
          >
            &larr; Back to Blog
          </Link>
        </div>
      </section>
    )
  }

  const relatedPosts = blogPosts
    .filter(
      (p) =>
        p.slug !== slug &&
        p.categories?.some((cat) => post.categories?.includes(cat)),
    )
    .slice(0, 3)

  return (
    <main className="bg-[#101A28] min-h-screen pt-20">
      {/* ── HERO: full-bleed banner image only ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative w-full h-[50vh] sm:h-[60vh] lg:h-[65vh] overflow-hidden"
      >
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover object-center"
        />
      </motion.div>

      {/* ── ARTICLE WRAPPER ── */}
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pb-20">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-[#7E8B99] mt-6 mb-3">
          <Link href="/" className="hover:text-[#00C8F8] transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-[#00C8F8] transition-colors">
            Blog
          </Link>
          <span>/</span>
          <span className="text-[#7E8B99] truncate max-w-[200px]">
            {post.title}
          </span>
        </div>

        {/* Category chips */}
        <div className="flex flex-wrap gap-2 mb-6">
          {post.categories?.map((cat) => (
            <span
              key={cat}
              className="text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full bg-[#00C8F8]/10 text-[#00C8F8] border border-[#2A3A4C]"
            >
              {cat}
            </span>
          ))}
        </div>

        {/* ── TITLE CARD ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="bg-[#101A28] rounded-3xl shadow-2xl shadow-black/20 px-7 sm:px-12 py-10 sm:py-12 border border-[#2A3A4C]/60"
        >
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight tracking-tight">
            {post.title}
          </h1>

          {/* Divider */}
          <div className="my-6 h-px bg-gradient-to-r from-[#27E1FF] via-[#00C8F8]/40 to-transparent" />

          {/* Meta row */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#7E8B99]">
            <div className="flex items-center gap-1.5">
              <svg
                className="w-4 h-4 text-[#00C8F8]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              <span>{post.date}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <svg
                className="w-4 h-4 text-[#00C8F8]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span>{post.readingTime}</span>
            </div>
            {post.tags?.length > 0 && (
              <div className="flex items-center gap-1.5">
                <svg
                  className="w-4 h-4 text-[#00C8F8]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l5 5a2 2 0 01.586 1.414V19a2 2 0 01-2 2H7a2 2 0 01-2-2V5a2 2 0 012-2z"
                  />
                </svg>
                <span>{post.tags.slice(0, 2).join(', ')}</span>
              </div>
            )}
          </div>
        </motion.div>

        {/* ── MAIN LAYOUT: content + sticky sidebar ── */}
        <div className="mt-8 flex gap-8 items-start">
          {/* Article body */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex-1 min-w-0 bg-[#101A28] rounded-3xl shadow-xl shadow-black/20 px-7 sm:px-12 py-10 sm:py-12 border border-[#2A3A4C]/60"
          >
            <div
              className="
                prose prose-lg max-w-none
                prose-headings:font-extrabold prose-headings:text-white prose-headings:tracking-tight
                prose-h1:text-3xl prose-h1:mt-12 prose-h1:mb-5
                prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4 prose-h2:pb-3 prose-h2:border-b prose-h2:border-[#2A3A4C]
                prose-h3:text-xl prose-h3:text-[#B8C4D4] prose-h3:mt-8 prose-h3:mb-3
                prose-h4:text-lg prose-h4:text-[#B8C4D4] prose-h4:mt-6 prose-h4:mb-2
                prose-p:text-[#B8C4D4] prose-p:leading-[1.85] prose-p:mb-5
                prose-strong:text-white prose-strong:font-semibold
                prose-a:text-[#00C8F8] prose-a:no-underline prose-a:border-b prose-a:border-[#2A3A4C] hover:prose-a:border-[#00C8F8] hover:prose-a:text-[#27E1FF]
                prose-ul:my-5 prose-ul:list-none prose-ul:pl-0
                prose-li:pl-6 prose-li:relative prose-li:text-[#B8C4D4]
                prose-li:before:content-[''] prose-li:before:absolute prose-li:before:left-0 prose-li:before:top-[0.65em] prose-li:before:w-2 prose-li:before:h-2 prose-li:before:rounded-full prose-li:before:bg-[#27E1FF]
                prose-ol:my-5 prose-ol:list-decimal prose-ol:pl-6
                prose-li:mb-2
                prose-hr:my-10 prose-hr:border-0 prose-hr:h-px prose-hr:bg-gradient-to-r prose-hr:from-transparent prose-hr:via-[#00C8F8]/40 prose-hr:to-transparent
                prose-img:rounded-2xl prose-img:my-8 prose-img:w-full prose-img:shadow-lg
                prose-blockquote:border-l-[3px] prose-blockquote:border-[#00C8F8] prose-blockquote:pl-6 prose-blockquote:italic prose-blockquote:text-[#B8C4D4] prose-blockquote:my-8 prose-blockquote:bg-[#08121E] prose-blockquote:py-5 prose-blockquote:pr-6 prose-blockquote:rounded-r-2xl prose-blockquote:not-italic
                prose-table:w-full prose-table:my-8 prose-table:border-collapse prose-table:rounded-xl prose-table:overflow-hidden prose-table:shadow-sm prose-table:border prose-table:border-[#2A3A4C]
                prose-thead:bg-[#08121E]
                prose-th:text-left prose-th:px-4 prose-th:py-3 prose-th:font-semibold prose-th:text-[#B8C4D4] prose-th:text-xs prose-th:uppercase prose-th:tracking-wider prose-th:border-b prose-th:border-[#2A3A4C]
                prose-td:px-4 prose-td:py-3 prose-td:text-[#B8C4D4] prose-td:border-b prose-td:border-[#2A3A4C]
              "
              dangerouslySetInnerHTML={{ __html: cleanContent(post.content) }}
            />
          </motion.article>

          {/* Sticky sidebar */}
          <aside className="hidden lg:flex flex-col gap-5 w-[220px] flex-shrink-0 sticky top-8">
            {/* Share box */}
            <div className="bg-[#101A28] rounded-2xl border border-[#2A3A4C] shadow-md p-5">
              <p className="text-xs font-bold uppercase tracking-widest text-[#7E8B99] mb-4">
                Share
              </p>
              <div className="flex flex-col gap-2">
                {[
                  {
                    label: 'Twitter',
                    path: 'M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z',
                  },
                  {
                    label: 'Facebook',
                    path: 'M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12z',
                  },
                  {
                    label: 'LinkedIn',
                    path: 'M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 4a2 2 0 100-4 2 2 0 000 4z',
                  },
                ].map(({ label, path }) => (
                  <button
                    key={label}
                    className="flex items-center gap-3 text-sm text-[#7E8B99] hover:text-[#00C8F8] hover:bg-[#08121E] transition-colors rounded-lg px-3 py-2"
                  >
                    <svg
                      className="w-4 h-4"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d={path} />
                    </svg>
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* CTA card */}
            <div className="bg-gradient-to-br from-[#00C8F8] to-[#009DD9] rounded-2xl p-5 text-white shadow-lg shadow-[#00C8F8]/30">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center mb-4">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <p className="font-bold text-base leading-snug mb-1">
                Go Solar Today
              </p>
              <p className="text-white/75 text-xs leading-relaxed mb-4">
                Free assessment, zero commitment.
              </p>
              <Link
                href="/contact-us"
                className="block text-center text-sm font-bold bg-[#101A28] text-[#00C8F8] rounded-xl py-2.5 hover:bg-[#08121E] transition-colors"
              >
                Get Free Quote
              </Link>
            </div>

            {/* Back link */}
            <Link
              href="/blog"
              className="flex items-center gap-2 text-sm text-[#7E8B99] hover:text-[#00C8F8] transition-colors px-1"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
              All Articles
            </Link>
          </aside>
        </div>

        {/* ── MOBILE SHARE + BACK ── */}
        <div className="mt-8 lg:hidden bg-[#101A28] rounded-3xl border border-[#2A3A4C] shadow-md p-6 flex flex-col sm:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-[#7E8B99]">Share:</span>
            {[
              {
                label: 'Facebook',
                path: 'M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12z',
              },
              {
                label: 'Twitter',
                path: 'M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z',
              },
              {
                label: 'LinkedIn',
                path: 'M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 4a2 2 0 100-4 2 2 0 000 4z',
              },
            ].map(({ label, path }) => (
              <button
                key={label}
                className="w-8 h-8 rounded-full bg-gray-100 text-[#7E8B99] hover:bg-[#00C8F8]/10 hover:text-[#00C8F8] transition-all flex items-center justify-center"
              >
                <span className="sr-only">{label}</span>
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d={path} />
                </svg>
              </button>
            ))}
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7E8B99] hover:text-[#00C8F8] transition-colors"
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
            All Articles
          </Link>
        </div>

        {/* ── MOBILE CTA ── */}
        <div className="mt-6 lg:hidden">
          <Link
            href="/contact-us"
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 text-base font-bold rounded-2xl bg-[#101A28] text-white hover:bg-[#009DD9] transition-all shadow-lg shadow-[#00C8F8]/30"
          >
            Get a Free Quote
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </Link>
        </div>
      </div>

      {/* ── RELATED POSTS ── */}
      {relatedPosts.length > 0 && (
        <section className="py-20 bg-[#101A28] border-t border-[#2A3A4C]">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-10">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#00C8F8]/100 mb-2">
                  Keep Reading
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Related Articles
                </h2>
              </div>
              <Link
                href="/blog"
                className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold text-[#7E8B99] hover:text-[#00C8F8] transition-colors"
              >
                View all
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedPosts.map((relatedPost, idx) => (
                <motion.div
                  key={relatedPost.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  viewport={{ once: true }}
                  className="group bg-[#101A28] rounded-2xl overflow-hidden border border-[#2A3A4C] hover:border-[#2A3A4C] hover:shadow-xl hover:shadow-black/20 transition-all duration-300"
                >
                  <Link href={`/blog/${relatedPost.slug}`}>
                    <div className="h-44 overflow-hidden">
                      <img
                        src={relatedPost.image}
                        alt={relatedPost.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5">
                      {relatedPost.categories?.slice(0, 1).map((cat) => (
                        <span
                          key={cat}
                          className="text-xs font-bold uppercase tracking-wider text-[#00C8F8]"
                        >
                          {cat}
                        </span>
                      ))}
                      <h3 className="mt-2 text-base font-bold text-white group-hover:text-[#00C8F8] transition-colors line-clamp-2 leading-snug">
                        {relatedPost.title}
                      </h3>
                      <p className="mt-2 text-xs text-[#7E8B99]">
                        {relatedPost.date}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── BOTTOM CTA BANNER ── */}
      <section className="py-20 bg-[#101A28]">
        <div className="mx-auto max-w-4xl px-4">
          <div className="relative overflow-hidden bg-gradient-to-br from-[#00C8F8] to-[#009DD9] rounded-3xl p-10 sm:p-14 text-center shadow-2xl shadow-[#00C8F8]/30">
            {/* Decorative orbs */}
            <div className="absolute -top-16 -right-16 w-64 h-64 bg-white/10 rounded-full pointer-events-none" />
            <div className="absolute -bottom-20 -left-10 w-80 h-80 bg-[#27E1FF]/20 rounded-full pointer-events-none" />

            <div className="relative z-10">
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-inner">
                <svg
                  className="w-7 h-7 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Ready to Electrify Your Home?
              </h2>
              <p className="mt-4 text-[#B8C4D4] text-lg max-w-xl mx-auto leading-relaxed">
                Take the first step toward energy independence. Get a free,
                no-obligation assessment from our solar experts.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/contact-us"
                  className="inline-flex items-center gap-2 px-8 py-3.5 text-base font-bold rounded-2xl bg-[#101A28] text-[#00C8F8] hover:bg-[#08121E] transition-all shadow-lg"
                >
                  Get Your Free Assessment
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2.5"
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </Link>
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-2 px-8 py-3.5 text-base font-bold rounded-2xl bg-white/10 text-white border border-white/30 hover:bg-white/20 transition-all"
                >
                  Explore More Guides
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
