'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const products = [
  'Solar Panels',
  'Battery Storage',
  'Air Conditioning',
  'Hot Water Heat Pump',
  'Solar + Battery Bundle',
  'Commercial Solar',
  'Other',
]

export default function WelcomeModal() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const dismissed = sessionStorage.getItem('welcome_modal_dismissed')

    if (!dismissed) {
      const timer = setTimeout(() => setVisible(true), 800)
      return () => clearTimeout(timer)
    }
  }, [])

  const close = useCallback(() => {
    setVisible(false)
    sessionStorage.setItem('welcome_modal_dismissed', '1')
  }, [])

  const inputClass =
    'w-full px-4 py-3 rounded-lg border border-[#2A3A4C] bg-[#101A28] text-white placeholder:text-[#7E8B99] text-sm focus:outline-none focus:border-[#00C8F8] focus:ring-1 focus:ring-[#00C8F8]/30 transition-all duration-200'

  return (
    <AnimatePresence>
      {visible && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 24 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl bg-[#101A28] shadow-2xl"
          >
            {/* Close button */}
            <button
              onClick={close}
              className="absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-red-500 text-white shadow-md transition-colors duration-200 hover:bg-red-600"
              aria-label="Close modal"
            >
              ✕
            </button>

            {/* Hero */}
            <div className="relative h-40 overflow-hidden rounded-t-2xl sm:h-48">
              <img
                src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=80"
                alt="Solar Panels"
                className="absolute inset-0 h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-black/50" />

              <div className="relative flex h-full flex-col items-center justify-center px-6 text-center">
                <div className="mb-2 text-4xl">☀️</div>

                <h2 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                  Get a Free Quote
                </h2>

                <p className="mt-1 text-sm text-white/90">
                  Save up to $2,500/year with solar
                </p>
              </div>
            </div>

            {/* Form */}
            <form
              action="https://formsubmit.co/leads@aussieenergreen.com.au"
              method="POST"
              className="space-y-4 p-6 sm:p-8"
            >
              {/* FormSubmit Settings */}
              <input
                type="hidden"
                name="_subject"
                value="New Quote Request - Welcome Modal"
              />

              <input type="hidden" name="_captcha" value="false" />

              <input type="hidden" name="_template" value="table" />

              <input
                type="hidden"
                name="_next"
                value="https://aussieenergreen.com.au/thank-you"
              />

              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  name="Full Name"
                  type="text"
                  required
                  placeholder="Full Name *"
                  className={inputClass}
                />

                <input
                  name="Email"
                  type="email"
                  required
                  placeholder="Email Address *"
                  className={inputClass}
                />
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  name="Mobile Number"
                  type="tel"
                  required
                  placeholder="Mobile Number *"
                  className={inputClass}
                />

                <input
                  name="Address"
                  type="text"
                  required
                  placeholder="Address *"
                  className={inputClass}
                />
              </div>

              <div>
                <select
                  name="Product"
                  required
                  defaultValue=""
                  className={`${inputClass} appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="%239ca3af" stroke-width="2"%3E%3Cpath d="m6 9 6 6 6-6"/%3E%3C/svg%3E')] bg-[length:12px] bg-[right_16px_center] bg-no-repeat`}
                >
                  <option value="" disabled>
                    Select Product *
                  </option>

                  {products.map((product) => (
                    <option key={product} value={product}>
                      {product}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <textarea
                  name="Message"
                  rows={3}
                  placeholder="Message (optional)"
                  className={`${inputClass} resize-none`}
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-gradient-to-r from-[#00C8F8] to-[#009DD9] py-3.5 text-base font-bold tracking-wide text-white shadow-lg shadow-[#00C8F8]/25 transition-all duration-200 hover:from-[#27E1FF] hover:to-[#00C8F8] hover:shadow-[#00C8F8]/40"
              >
                SUBMIT REQUEST
              </button>

              <p className="text-center text-xs text-[#7E8B99]">
                We respect your privacy. No spam, ever.
              </p>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

// 'use client'

// import { useState, useEffect, useCallback } from 'react'
// import { motion, AnimatePresence } from 'framer-motion'

// const products = [
//   'Solar Panels',
//   'Battery Storage',
//   'Air Conditioning',
//   'Hot Water Heat Pump',
//   'Solar + Battery Bundle',
//   'Commercial Solar',
//   'Other',
// ]

// const initialForm = {
//   fullName: '',
//   email: '',
//   mobile: '',
//   address: '',
//   product: '',
//   message: '',
// }

// export default function WelcomeModal() {
//   const [visible, setVisible] = useState(false)
//   const [form, setForm] = useState(initialForm)
//   const [loading, setLoading] = useState(false)
//   const [errors, setErrors] = useState({})
//   const [submitted, setSubmitted] = useState(false)

//   useEffect(() => {
//     const dismissed = sessionStorage.getItem('welcome_modal_dismissed')
//     if (!dismissed) {
//       const timer = setTimeout(() => setVisible(true), 800)
//       return () => clearTimeout(timer)
//     }
//   }, [])

//   const close = useCallback(() => {
//     setVisible(false)
//     sessionStorage.setItem('welcome_modal_dismissed', '1')
//   }, [])

//   const v = true

//   const validate = () => {
//     const e = {}
//     if (!form.fullName.trim()) e.fullName = 'Required'
//     if (!form.email.trim()) e.email = 'Required'
//     else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
//       e.email = 'Invalid email'
//     if (!form.mobile.trim()) e.mobile = 'Required'
//     if (!form.address.trim()) e.address = 'Required'
//     if (!form.product) e.product = 'Select a product'
//     setErrors(e)
//     return Object.keys(e).length === 0
//   }

//   const handleSubmit = async (e) => {
//     e.preventDefault()
//     if (!validate()) return
//     setLoading(true)

//     // Simulate API call — replace with real endpoint
//     await new Promise((r) => setTimeout(r, 1200))
//     console.log('Form submitted:', form)

//     setLoading(false)
//     setSubmitted(true)
//     setTimeout(close, 2500)
//   }

//   const update = (field) => (e) => {
//     setForm((p) => ({ ...p, [field]: e.target.value }))
//     if (errors[field]) setErrors((p) => ({ ...p, [field]: undefined }))
//   }

//   const inputClass =
//     'w-full px-4 py-3 rounded-lg border border-[#2A3A4C] bg-[#101A28] text-white placeholder:text-[#7E8B99] text-sm focus:outline-none focus:border-[#00C8F8] focus:ring-1 focus:ring-[#00C8F8]/30 transition-all duration-200'
//   const errorClass = 'border-red-400 focus:border-red-500 focus:ring-red-500/30'

//   return (
//     <AnimatePresence>
//       {visible && (
//         <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
//           {/* Overlay */}
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             onClick={close}
//             className="absolute inset-0 bg-black/40 backdrop-blur-sm"
//           />

//           {/* Modal */}
//           <motion.div
//             initial={{ opacity: 0, scale: 0.92, y: 24 }}
//             animate={{ opacity: 1, scale: 1, y: 0 }}
//             exit={{ opacity: 0, scale: 0.92, y: 24 }}
//             transition={{ duration: 0.35, ease: 'easeOut' }}
//             className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl bg-[#101A28] shadow-2xl"
//           >
//             {/* Close button */}
//             <button
//               onClick={close}
//               className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full cursor-pointer bg-red-500 hover:bg-red-600 text-white flex items-center justify-center text-sm font-bold shadow-md transition-colors duration-200"
//               aria-label="Close modal"
//             >
//               ✕
//             </button>

//             {submitted ? (
//               <div className="p-10 text-center">
//                 <div className="text-5xl mb-4">✅</div>
//                 <h3 className="text-2xl font-bold text-white mb-2">
//                   Thank You!
//                 </h3>
//                 <p className="text-[#7E8B99]">
//                   We&apos;ll get back to you within 24 hours.
//                 </p>
//               </div>
//             ) : (
//               <>

//                 <div className="relative h-40 sm:h-48 overflow-hidden rounded-t-2xl">
//                   {/* Background Image */}
//                   <img
//                     src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=80"
//                     alt="Solar Panels"
//                     className="absolute inset-0 h-full w-full object-cover"
//                   />

//                   {/* Dark Overlay */}
//                   <div className="absolute inset-0 bg-black/50" />

//                   {/* Content */}
//                   <div className="relative flex h-full flex-col items-center justify-center px-6 text-center">
//                     <div className="text-4xl mb-2">☀️</div>

//                     <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
//                       Get a Free Quote
//                     </h2>

//                     <p className="text-sm text-white/90 mt-1">
//                       Save up to $2,500/year with solar
//                     </p>
//                   </div>
//                 </div>

//                 {/* Form */}
//                 <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-4 ">
//                   <div className="flex gap-3 items-centre">
//                     <input
//                       type="text"
//                       placeholder="Full Name *"
//                       value={form.fullName}
//                       onChange={update('fullName')}
//                       className={`${inputClass} ${errors.fullName ? errorClass : ''}`}
//                     />
//                     {errors.fullName && (
//                       <p className="text-xs text-red-500 mt-1">
//                         {errors.fullName}
//                       </p>
//                     )}

//                     <input
//                       type="email"
//                       placeholder="Email Address *"
//                       value={form.email}
//                       onChange={update('email')}
//                       className={`${inputClass} ${errors.email ? errorClass : ''}`}
//                     />
//                     {errors.email && (
//                       <p className="text-xs text-red-500 mt-1">
//                         {errors.email}
//                       </p>
//                     )}
//                   </div>

//                   <div className="flex gap-3 items-centre">
//                     <input
//                       type="tel"
//                       placeholder="Mobile Number *"
//                       value={form.mobile}
//                       onChange={update('mobile')}
//                       className={`${inputClass} ${errors.mobile ? errorClass : ''}`}
//                     />
//                     {errors.mobile && (
//                       <p className="text-xs text-red-500 mt-1">
//                         {errors.mobile}
//                       </p>
//                     )}

//                     <input
//                       type="text"
//                       placeholder="Address *"
//                       value={form.address}
//                       onChange={update('address')}
//                       className={`${inputClass} ${errors.address ? errorClass : ''}`}
//                     />
//                     {errors.address && (
//                       <p className="text-xs text-red-500 mt-1">
//                         {errors.address}
//                       </p>
//                     )}
//                   </div>

//                   <div>
//                     <select
//                       value={form.product}
//                       onChange={update('product')}
//                       className={`${inputClass} appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2212%22%20height%3D%2212%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%239ca3af%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22m6%209%206%206%206-6%22%2F%3E%3C%2Fsvg%3E')] bg-[length:12px] bg-[right_16px_center] bg-no-repeat ${errors.product ? errorClass : ''}`}
//                     >
//                       <option value="" disabled>
//                         Select Product *
//                       </option>
//                       {products.map((p) => (
//                         <option key={p} value={p}>
//                           {p}
//                         </option>
//                       ))}
//                     </select>
//                     {errors.product && (
//                       <p className="text-xs text-red-500 mt-1">
//                         {errors.product}
//                       </p>
//                     )}
//                   </div>

//                   <div>
//                     <textarea
//                       placeholder="Message (optional)"
//                       rows={3}
//                       value={form.message}
//                       onChange={update('message')}
//                       className={`${inputClass} resize-none`}
//                     />
//                   </div>

//                   <button
//                     type="submit"
//                     disabled={loading}
//                     className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#00C8F8] to-[#009DD9] hover:from-[#27E1FF] hover:to-[#00C8F8] text-white font-bold text-base tracking-wide shadow-lg shadow-[#00C8F8]/25 hover:shadow-[#00C8F8]/40 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
//                   >
//                     {loading ? (
//                       <>
//                         <svg
//                           className="animate-spin h-5 w-5"
//                           viewBox="0 0 24 24"
//                         >
//                           <circle
//                             className="opacity-25"
//                             cx="12"
//                             cy="12"
//                             r="10"
//                             stroke="currentColor"
//                             strokeWidth="4"
//                             fill="none"
//                           />
//                           <path
//                             className="opacity-75"
//                             fill="currentColor"
//                             d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
//                           />
//                         </svg>
//                         Submitting...
//                       </>
//                     ) : (
//                       'SUBMIT REQUEST'
//                     )}
//                   </button>

//                   <p className="text-xs text-[#7E8B99] text-center">
//                     We respect your privacy. No spam, ever.
//                   </p>
//                 </form>
//               </>
//             )}
//           </motion.div>
//         </div>
//       )}
//     </AnimatePresence>
//   )
// }
