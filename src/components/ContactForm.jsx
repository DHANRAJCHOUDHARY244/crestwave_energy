'use client'

import { motion } from 'framer-motion'

export default function ContactForm() {
  return (
    <motion.form
      action="https://formsubmit.co/leads@aussieenergreen.com.au"
      method="POST"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="rounded-2xl border border-green-200 bg-white/50 p-8"
    >
      {/* FormSubmit Settings */}
      <input
        type="hidden"
        name="_subject"
        value="New Solar Quote Request - Aussieenergreen"
      />

      <input type="hidden" name="_captcha" value="false" />

      <input type="hidden" name="_template" value="table" />

      {/* Optional: redirect after submit */}

      <input
        type="hidden"
        name="_next"
        value="https://aussieenergreen.com.au/thank-you"
      />

      <div className="grid gap-4 mb-4 sm:grid-cols-2">
        <div>
          <label className="block mb-1.5 text-sm font-medium text-gray-600">
            First Name
          </label>
          <input
            name="First Name"
            type="text"
            required
            placeholder="John"
            className="w-full rounded-lg border border-green-300 bg-white px-4 py-2.5 text-gray-900 placeholder:text-gray-400 transition-colors focus:border-green-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="block mb-1.5 text-sm font-medium text-gray-600">
            Last Name
          </label>
          <input
            name="Last Name"
            type="text"
            required
            placeholder="Smith"
            className="w-full rounded-lg border border-green-300 bg-white px-4 py-2.5 text-gray-900 placeholder:text-gray-400 transition-colors focus:border-green-500 focus:outline-none"
          />
        </div>
      </div>

      <div className="mb-4">
        <label className="block mb-1.5 text-sm font-medium text-gray-600">
          Email
        </label>
        <input
          name="Email"
          type="email"
          required
          placeholder="john@example.com"
          className="w-full rounded-lg border border-green-300 bg-white px-4 py-2.5 text-gray-900 placeholder:text-gray-400 transition-colors focus:border-green-500 focus:outline-none"
        />
      </div>

      <div className="mb-4">
        <label className="block mb-1.5 text-sm font-medium text-gray-600">
          Phone
        </label>
        <input
          name="Phone"
          type="tel"
          placeholder="0400 000 000"
          className="w-full rounded-lg border border-green-300 bg-white px-4 py-2.5 text-gray-900 placeholder:text-gray-400 transition-colors focus:border-green-500 focus:outline-none"
        />
      </div>

      <div className="mb-6">
        <label className="block mb-1.5 text-sm font-medium text-gray-600">
          Message
        </label>
        <textarea
          name="Message"
          rows={4}
          placeholder="Tell us about your project..."
          className="w-full resize-none rounded-lg border border-green-300 bg-white px-4 py-2.5 text-gray-900 placeholder:text-gray-400 transition-colors focus:border-green-500 focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-full bg-[#2b8f52] py-3.5 font-semibold text-gray-900 transition-all duration-200 hover:bg-green-400 hover:shadow-lg hover:shadow-green-500/25"
      >
        Send Message
      </button>
    </motion.form>
  )
}
