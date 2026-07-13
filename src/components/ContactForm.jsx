'use client'

import { motion } from 'framer-motion'

export default function ContactForm() {
  return (
    <motion.form
      action="https://formsubmit.co/leads@crestwaveenergy.com.au"
      method="POST"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="rounded-2xl border border-[#2A3A4C] bg-[#101A28]/80 p-8"
    >
      {/* FormSubmit Settings */}
      <input
        type="hidden"
        name="_subject"
        value="New Solar Quote Request - CrestWave Energy"
      />

      <input type="hidden" name="_captcha" value="false" />

      <input type="hidden" name="_template" value="table" />

      {/* Optional: redirect after submit */}

      <input
        type="hidden"
        name="_next"
        value="https://crestwaveenergy.com.au/thank-you"
      />

      <div className="grid gap-4 mb-4 sm:grid-cols-2">
        <div>
          <label className="block mb-1.5 text-sm font-medium text-[#B8C4D4]">
            First Name
          </label>
          <input
            name="First Name"
            type="text"
            required
            placeholder="John"
            className="w-full rounded-lg border border-[#2A3A4C] bg-[#101A28] px-4 py-2.5 text-white placeholder:text-[#7E8B99] transition-colors focus:border-[#00C8F8] focus:outline-none"
          />
        </div>

        <div>
          <label className="block mb-1.5 text-sm font-medium text-[#B8C4D4]">
            Last Name
          </label>
          <input
            name="Last Name"
            type="text"
            required
            placeholder="Smith"
            className="w-full rounded-lg border border-[#2A3A4C] bg-[#101A28] px-4 py-2.5 text-white placeholder:text-[#7E8B99] transition-colors focus:border-[#00C8F8] focus:outline-none"
          />
        </div>
      </div>

      <div className="mb-4">
        <label className="block mb-1.5 text-sm font-medium text-[#B8C4D4]">
          Email
        </label>
        <input
          name="Email"
          type="email"
          required
          placeholder="john@example.com"
          className="w-full rounded-lg border border-[#2A3A4C] bg-[#101A28] px-4 py-2.5 text-white placeholder:text-[#7E8B99] transition-colors focus:border-[#00C8F8] focus:outline-none"
        />
      </div>

      <div className="mb-4">
        <label className="block mb-1.5 text-sm font-medium text-[#B8C4D4]">
          Phone
        </label>
        <input
          name="Phone"
          type="tel"
          placeholder="0400 000 000"
          className="w-full rounded-lg border border-[#2A3A4C] bg-[#101A28] px-4 py-2.5 text-white placeholder:text-[#7E8B99] transition-colors focus:border-[#00C8F8] focus:outline-none"
        />
      </div>

      <div className="mb-6">
        <label className="block mb-1.5 text-sm font-medium text-[#B8C4D4]">
          Message
        </label>
        <textarea
          name="Message"
          rows={4}
          placeholder="Tell us about your project..."
          className="w-full resize-none rounded-lg border border-[#2A3A4C] bg-[#101A28] px-4 py-2.5 text-white placeholder:text-[#7E8B99] transition-colors focus:border-[#00C8F8] focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-full bg-[#00C8F8] py-3.5 font-semibold text-white transition-all duration-200 hover:bg-[#009DD9] hover:shadow-lg hover:shadow-[#00C8F8]/25"
      >
        Send Message
      </button>
    </motion.form>
  )
}
