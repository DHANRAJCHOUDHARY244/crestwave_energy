'use client'

import { useState } from 'react'
import { ArrowRight, ArrowLeft, Check } from 'lucide-react'

const steps = [
  { num: 1, label: 'Personal Info' },
  { num: 2, label: 'Quote For' },
  { num: 3, label: 'Review' },
]

const propertyTypes = [
  'Residential - House',
  'Residential - Apartment',
  'Residential - Townhouse',
  'Commercial - Office',
  'Commercial - Retail',
  'Commercial - Industrial',
  'Other',
]

const hearAboutOptions = [
  { value: 'online-marketers', label: 'Online Marketers' },
  { value: 'pamphlets', label: 'Pamphlets' },
  { value: 'websites', label: 'Websites' },
]

const interestOptions = [
  { value: 'solar', label: 'Solar' },
  { value: 'heat-pump', label: 'Heat Pump' },
  { value: 'heating-cooling', label: 'Heating & Cooling' },
  { value: 'solar-batteries', label: 'Solar Batteries' },
]

export default function RequestQuotePage() {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    city: '',
    pincode: '',
    propertyType: '',
    preferredDate: '',
    hearAbout: '',
    interests: [],
  })

  const update = (field, value) => setForm(p => ({ ...p, [field]: value }))

  const toggleInterest = (val) => {
    setForm(p => ({
      ...p,
      interests: p.interests.includes(val)
        ? p.interests.filter(v => v !== val)
        : [...p.interests, val],
    }))
  }

  const canNext = () => {
    if (step === 1) return form.firstName && form.lastName && form.email && form.phone && form.city && form.pincode
    if (step === 2) return form.propertyType && form.hearAbout && form.interests.length > 0
    return true
  }

  const handleSubmit = () => {
    console.log('Quote submitted:', form)
    setStep(4)
  }

  return (
    <div className="min-h-screen bg-green-50 pt-28 pb-20">
      <div className="mx-auto max-w-2xl px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-10">
          <span className="inline-block rounded-full border border-green-300 bg-green-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-green-700 mb-4">
            Get Started
          </span>
          <h1 className="text-4xl font-medium tracking-tight text-[#1a2e1d] md:text-5xl">
            Request a Quote
          </h1>
          <p className="mt-3 text-gray-500">
            Fill in your details and we'll get back to you with a custom quote.
          </p>
        </div>

        {/* Stepper */}
        <div className="flex items-center justify-center gap-0 mb-12">
          {steps.map((s, i) => (
            <div key={s.num} className="flex items-center">
              <div className="flex items-center gap-2">
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold transition-all ${
                    step > s.num
                      ? 'bg-[#22c55e] text-white'
                      : step === s.num
                      ? 'bg-[#22c55e] text-white'
                      : 'bg-green-100 text-green-600'
                  }`}
                >
                  {step > s.num ? <Check size={16} /> : s.num}
                </div>
                <span
                  className={`text-sm font-medium hidden sm:inline ${
                    step >= s.num ? 'text-[#1a2e1d]' : 'text-gray-400'
                  }`}
                >
                  {s.label}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div
                  className={`mx-3 h-[2px] w-10 sm:w-16 rounded transition-all ${
                    step > s.num ? 'bg-[#22c55e]' : 'bg-green-200'
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Form Card */}
        {step < 4 && (
          <div className="bg-white rounded-[28px] border border-green-200 p-8 sm:p-10 shadow-md">
            {/* Step 1: Personal Info */}
            {step === 1 && (
              <div>
                <h2 className="text-xl font-semibold text-[#1a2e1d] mb-6">Personal Information</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">First Name *</label>
                    <input
                      type="text"
                      value={form.firstName}
                      onChange={e => update('firstName', e.target.value)}
                      className="w-full rounded-xl border border-green-200 bg-green-50/50 px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:border-[#22c55e] focus:ring-2 focus:ring-[#22c55e]/20 outline-none transition-all"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Last Name *</label>
                    <input
                      type="text"
                      value={form.lastName}
                      onChange={e => update('lastName', e.target.value)}
                      className="w-full rounded-xl border border-green-200 bg-green-50/50 px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:border-[#22c55e] focus:ring-2 focus:ring-[#22c55e]/20 outline-none transition-all"
                      placeholder="Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Email *</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={e => update('email', e.target.value)}
                      className="w-full rounded-xl border border-green-200 bg-green-50/50 px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:border-[#22c55e] focus:ring-2 focus:ring-[#22c55e]/20 outline-none transition-all"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone Number *</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={e => update('phone', e.target.value)}
                      className="w-full rounded-xl border border-green-200 bg-green-50/50 px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:border-[#22c55e] focus:ring-2 focus:ring-[#22c55e]/20 outline-none transition-all"
                      placeholder="04XX XXX XXX"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">City *</label>
                    <input
                      type="text"
                      value={form.city}
                      onChange={e => update('city', e.target.value)}
                      className="w-full rounded-xl border border-green-200 bg-green-50/50 px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:border-[#22c55e] focus:ring-2 focus:ring-[#22c55e]/20 outline-none transition-all"
                      placeholder="Melbourne"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Pincode *</label>
                    <input
                      type="text"
                      value={form.pincode}
                      onChange={e => update('pincode', e.target.value)}
                      className="w-full rounded-xl border border-green-200 bg-green-50/50 px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:border-[#22c55e] focus:ring-2 focus:ring-[#22c55e]/20 outline-none transition-all"
                      placeholder="3000"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Quote For */}
            {step === 2 && (
              <div>
                <h2 className="text-xl font-semibold text-[#1a2e1d] mb-6">Quote Details</h2>

                {/* Property Type */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Property Type *</label>
                  <select
                    value={form.propertyType}
                    onChange={e => update('propertyType', e.target.value)}
                    className="w-full rounded-xl border border-green-200 bg-green-50/50 px-4 py-3 text-sm text-gray-900 focus:border-[#22c55e] focus:ring-2 focus:ring-[#22c55e]/20 outline-none transition-all appearance-none"
                  >
                    <option value="">Select property type</option>
                    {propertyTypes.map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>

                {/* Preferred Date */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Preferred Date</label>
                  <input
                    type="date"
                    value={form.preferredDate}
                    onChange={e => update('preferredDate', e.target.value)}
                    className="w-full rounded-xl border border-green-200 bg-green-50/50 px-4 py-3 text-sm text-gray-900 focus:border-[#22c55e] focus:ring-2 focus:ring-[#22c55e]/20 outline-none transition-all"
                  />
                </div>

                {/* Hear About */}
                <fieldset className="mb-6">
                  <legend className="block text-sm font-medium text-gray-700 mb-3">Where did you hear about us? *</legend>
                  <div className="flex flex-col gap-2">
                    {hearAboutOptions.map(opt => (
                      <label
                        key={opt.value}
                        className={`flex items-center gap-3 rounded-xl border px-4 py-3 cursor-pointer transition-all ${
                          form.hearAbout === opt.value
                            ? 'border-[#22c55e] bg-green-50'
                            : 'border-green-200 hover:border-green-300'
                        }`}
                      >
                        <input
                          type="radio"
                          name="hearAbout"
                          value={opt.value}
                          checked={form.hearAbout === opt.value}
                          onChange={e => update('hearAbout', e.target.value)}
                          className="accent-[#22c55e]"
                        />
                        <span className="text-sm text-gray-700">{opt.label}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                {/* Interests */}
                <fieldset>
                  <legend className="block text-sm font-medium text-gray-700 mb-3">Are You Interested In? *</legend>
                  <div className="flex flex-col gap-2">
                    {interestOptions.map(opt => (
                      <label
                        key={opt.value}
                        className={`flex items-center gap-3 rounded-xl border px-4 py-3 cursor-pointer transition-all ${
                          form.interests.includes(opt.value)
                            ? 'border-[#22c55e] bg-green-50'
                            : 'border-green-200 hover:border-green-300'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={form.interests.includes(opt.value)}
                          onChange={() => toggleInterest(opt.value)}
                          className="accent-[#22c55e] rounded"
                        />
                        <span className="text-sm text-gray-700">{opt.label}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              </div>
            )}

            {/* Step 3: Review */}
            {step === 3 && (
              <div>
                <h2 className="text-xl font-semibold text-[#1a2e1d] mb-6">Review Your Details</h2>
                <div className="space-y-4">
                  <ReviewRow label="First Name" value={form.firstName} />
                  <ReviewRow label="Last Name" value={form.lastName} />
                  <ReviewRow label="Email" value={form.email} />
                  <ReviewRow label="Phone" value={form.phone} />
                  <ReviewRow label="City" value={form.city} />
                  <ReviewRow label="Pincode" value={form.pincode} />
                  <ReviewRow label="Property Type" value={form.propertyType} />
                  {form.preferredDate && <ReviewRow label="Preferred Date" value={form.preferredDate} />}
                  <ReviewRow
                    label="Heard From"
                    value={hearAboutOptions.find(o => o.value === form.hearAbout)?.label || ''}
                  />
                  <ReviewRow
                    label="Interested In"
                    value={form.interests.map(v => interestOptions.find(o => o.value === v)?.label).join(', ')}
                  />
                </div>
              </div>
            )}

            {/* Navigation */}
            <div className="flex items-center justify-between mt-10 pt-6 border-t border-green-200">
              {step > 1 ? (
                <button
                  onClick={() => setStep(s => s - 1)}
                  className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-700 transition-colors"
                >
                  <ArrowLeft size={16} />
                  Back
                </button>
              ) : (
                <div />
              )}
              {step < 3 ? (
                <button
                  onClick={() => canNext() && setStep(s => s + 1)}
                  disabled={!canNext()}
                  className="inline-flex items-center gap-2 rounded-full bg-[#22c55e] px-7 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(34,197,94,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#16a34a] hover:shadow-[0_15px_50px_rgba(34,197,94,0.35)] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                >
                  Next
                  <ArrowRight size={16} />
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  className="inline-flex items-center gap-2 rounded-full bg-[#22c55e] px-7 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(34,197,94,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#16a34a] hover:shadow-[0_15px_50px_rgba(34,197,94,0.35)]"
                >
                  Submit Quote Request
                  <Check size={16} />
                </button>
              )}
            </div>
          </div>
        )}

        {/* Success */}
        {step === 4 && (
          <div className="bg-white rounded-[28px] border border-green-200 p-12 text-center shadow-md">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 mb-6">
              <Check size={32} className="text-[#22c55e]" />
            </div>
            <h2 className="text-2xl font-semibold text-[#1a2e1d] mb-2">Quote Request Submitted!</h2>
            <p className="text-gray-500 max-w-md mx-auto">
              Thank you, {form.firstName}! We'll review your details and get back to you within 24 hours with a custom quote.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

function ReviewRow({ label, value }) {
  return (
    <div className="flex items-center justify-between py-2.5 border-b border-green-100 last:border-0">
      <span className="text-sm text-gray-500">{label}</span>
      <span className="text-sm font-medium text-[#1a2e1d]">{value || '—'}</span>
    </div>
  )
}
