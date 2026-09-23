import React, { useState } from 'react'
import { ArrowUpRight, Check, AlertCircle, Clock, Mail, Phone, MapPin } from 'lucide-react'
import { motion } from 'framer-motion'
import { siteConfig } from '@/config/site'
import { Reveal } from '@/components/ui/Reveal'

interface FormData {
  name: string
  email: string
  projectType: string
  location: string
  budgetRange: string
  timeline: string
  message: string
}

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    projectType: 'Residential Sanctuary',
    location: '',
    budgetRange: 'CHF 1.5M – 3.0M',
    timeline: 'Within 12 months',
    message: '',
  })

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus('error')
      setErrorMessage('Please fill in your name, email address, and project brief.')
      return
    }

    if (!formData.email.includes('@') || !formData.email.includes('.')) {
      setStatus('error')
      setErrorMessage('Please provide a valid email address.')
      return
    }

    setStatus('submitting')
    setErrorMessage('')

    setTimeout(() => {
      setStatus('success')
    }, 1200)
  }

  return (
    <div className="w-full pb-28">
      {/* Header */}
      <section className="pt-16 sm:pt-24 pb-16 bg-[#dce5eb] border-b border-[#121316]/10">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <Reveal direction="up" className="max-w-3xl space-y-4">
            <span className="text-xs uppercase tracking-widest text-[#7d848f] font-semibold block">
              Inquiries & Commissions
            </span>
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#121316]">
              Start a Dialogue
            </h1>
            <p className="text-base sm:text-lg text-[#4b515a] leading-relaxed">
              We undertake a limited number of commissions each year to ensure personal partner immersion in every detail.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Contact Details & Atelier Context */}
          <div className="lg:col-span-5 space-y-10">
            <Reveal direction="right" className="bg-[#fcfbf9] rounded-2xl p-8 border border-[#121316]/10 space-y-6">
              <h3 className="font-display text-2xl font-bold text-[#121316]">
                Zurich Atelier
              </h3>
              <p className="text-sm text-[#4b515a] leading-relaxed">
                Our main studio welcomes prospective patrons and collaborators by appointment.
              </p>

              <div className="space-y-4 pt-2 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#7d848f] mt-1 shrink-0" />
                  <div>
                    <p className="font-semibold text-[#121316]">{siteConfig.contact.address.line1}</p>
                    <p className="text-[#4b515a]">8001 {siteConfig.contact.address.city}, {siteConfig.contact.address.country}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#7d848f] shrink-0" />
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="font-medium text-[#121316] hover:text-[#2c4a63] transition-colors"
                  >
                    {siteConfig.contact.email}
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#7d848f] shrink-0" />
                  <span className="text-[#4b515a]">{siteConfig.contact.phone}</span>
                </div>

                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-[#7d848f] shrink-0" />
                  <span className="text-xs text-[#7d848f]">{siteConfig.contact.hours}</span>
                </div>
              </div>
            </Reveal>

            {/* Note on demonstration status */}
            <Reveal direction="right" delay={0.15} className="p-6 rounded-2xl bg-[#eaf0f4] border border-[#121316]/10 text-xs text-[#4b515a] space-y-2">
              <span className="font-semibold uppercase tracking-wider text-[#121316] block">
                Frontend Demonstration Notice
              </span>
              <p>
                This form operates purely in the browser. Inquiries are simulated and will not transmit real network requests or store private client data.
              </p>
            </Reveal>
          </div>

          {/* Accessible Commission Inquiry Form */}
          <Reveal direction="left" delay={0.1} className="lg:col-span-7">
            <div className="bg-[#fcfbf9] rounded-3xl p-8 sm:p-12 border border-[#121316]/10 shadow-sm">
              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="py-12 text-center space-y-6"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto">
                    <Check className="w-8 h-8" />
                  </div>
                  <h3 className="font-display text-3xl font-bold text-[#121316]">
                    Inquiry Received (Simulated)
                  </h3>
                  <p className="text-sm sm:text-base text-[#4b515a] max-w-md mx-auto leading-relaxed">
                    Thank you, {formData.name}. In a production release, our architectural lead would review your brief for the {formData.projectType.toLowerCase()} and respond within 48 hours.
                  </p>
                  <div className="pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        setStatus('idle')
                        setFormData({
                          name: '',
                          email: '',
                          projectType: 'Residential Sanctuary',
                          location: '',
                          budgetRange: 'CHF 1.5M – 3.0M',
                          timeline: 'Within 12 months',
                          message: '',
                        })
                      }}
                      className="px-6 py-2.5 rounded-full bg-[#121316] text-[#fcfbf9] text-xs uppercase tracking-wider font-semibold hover:bg-[#2c4a63] transition-colors"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  <h3 className="font-display text-2xl font-bold text-[#121316]">
                    Project Inquiries
                  </h3>

                  {status === 'error' && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMessage}</span>
                    </motion.div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-xs uppercase tracking-wider font-semibold text-[#121316]">
                        Full Name *
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. Adrian Meier"
                        className="w-full px-4 py-3 rounded-xl bg-[#f4f3ef] border border-[#121316]/10 text-sm text-[#121316] focus:outline-none focus:ring-2 focus:ring-[#121316]/20 transition-all"
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="email" className="text-xs uppercase tracking-wider font-semibold text-[#121316]">
                        Email Address *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="adrian@domain.ch"
                        className="w-full px-4 py-3 rounded-xl bg-[#f4f3ef] border border-[#121316]/10 text-sm text-[#121316] focus:outline-none focus:ring-2 focus:ring-[#121316]/20 transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="projectType" className="text-xs uppercase tracking-wider font-semibold text-[#121316]">
                        Project Typology
                      </label>
                      <select
                        id="projectType"
                        name="projectType"
                        value={formData.projectType}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-[#f4f3ef] border border-[#121316]/10 text-sm text-[#121316] focus:outline-none focus:ring-2 focus:ring-[#121316]/20 transition-all"
                      >
                        <option>Residential Sanctuary</option>
                        <option>Cultural Atelier or Gallery</option>
                        <option>Adaptive Reuse / Historical Conversion</option>
                        <option>Interior Architecture & Custom Joinery</option>
                        <option>Private Pavilion / Landscape Structure</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="location" className="text-xs uppercase tracking-wider font-semibold text-[#121316]">
                        Site Location / Country
                      </label>
                      <input
                        id="location"
                        name="location"
                        type="text"
                        value={formData.location}
                        onChange={handleChange}
                        placeholder="e.g. St. Moritz, Switzerland"
                        className="w-full px-4 py-3 rounded-xl bg-[#f4f3ef] border border-[#121316]/10 text-sm text-[#121316] focus:outline-none focus:ring-2 focus:ring-[#121316]/20 transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="budgetRange" className="text-xs uppercase tracking-wider font-semibold text-[#121316]">
                        Estimated Budget (Optional)
                      </label>
                      <select
                        id="budgetRange"
                        name="budgetRange"
                        value={formData.budgetRange}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-[#f4f3ef] border border-[#121316]/10 text-sm text-[#121316] focus:outline-none focus:ring-2 focus:ring-[#121316]/20 transition-all"
                      >
                        <option>CHF 750k – 1.5M</option>
                        <option>CHF 1.5M – 3.0M</option>
                        <option>CHF 3.0M – 6.0M</option>
                        <option>CHF 6.0M+</option>
                        <option>To be evaluated with studio</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="timeline" className="text-xs uppercase tracking-wider font-semibold text-[#121316]">
                        Target Realization Timeline
                      </label>
                      <select
                        id="timeline"
                        name="timeline"
                        value={formData.timeline}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-[#f4f3ef] border border-[#121316]/10 text-sm text-[#121316] focus:outline-none focus:ring-2 focus:ring-[#121316]/20 transition-all"
                      >
                        <option>Immediate / Within 6 months</option>
                        <option>Within 12 months</option>
                        <option>2026 / 2027 Planning Horizon</option>
                        <option>Feasibility / Exploratory</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-xs uppercase tracking-wider font-semibold text-[#121316]">
                      Project Narrative & Intent *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Describe your site, spatial aspirations, or specific requirements..."
                      className="w-full px-4 py-3 rounded-xl bg-[#f4f3ef] border border-[#121316]/10 text-sm text-[#121316] focus:outline-none focus:ring-2 focus:ring-[#121316]/20 transition-all resize-y"
                    />
                  </div>

                  <div className="pt-2">
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      disabled={status === 'submitting'}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#121316] text-[#fcfbf9] text-xs uppercase tracking-wider font-semibold hover:bg-[#2c4a63] transition-colors disabled:opacity-60 shadow-md"
                    >
                      {status === 'submitting' ? (
                        <span>Transmitting Brief...</span>
                      ) : (
                        <>
                          <span>Transmit Project Inquiry</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </>
                      )}
                    </motion.button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
