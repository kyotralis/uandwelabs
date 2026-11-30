import { useState } from 'react'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import ScrollReveal from './ui/ScrollReveal'
import { useTranslation } from '../i18n'
import { useCmsContent } from '../services/contentStore'
import { showToast } from './ui/Toast'
import { openOutlookCompose } from '../utils/outlookMail'

export default function ContactSection() {
  const { t, isKn } = useTranslation()
  const cs = t.contactSection || {}
  const [cmsSettings] = useCmsContent('settings')

  const contactEmail = cmsSettings?.contactEmail || 'contact@uandwelabs.com'

  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const buildMailPayload = () => {
    const cleanName = formData.name.trim()
    const cleanEmail = formData.email.trim()
    const cleanMessage = formData.message.trim()
    return {
      subject: `Inquiry from ${cleanName}`,
      body: `Name: ${cleanName}\nReply Email: ${cleanEmail}\n\nMessage:\n${cleanMessage}`,
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      showToast(cs.validationToast || 'Please fill in your name, email, and message.', 'error')
      return
    }

    openOutlookCompose(contactEmail, buildMailPayload())
    setSubmitted(true)
    showToast(cs.sentToast || 'Opening Outlook Web compose with your message.', 'success')
  }

  return (
    <section
      id="contact"
      className="relative w-full bg-neutral-950 text-white py-20 sm:py-28 lg:py-32 px-6 sm:px-12 lg:px-16 overflow-hidden font-['Inter'] select-text"
      aria-labelledby="home-contact-heading"
    >
      <div className="relative z-10 max-w-[1560px] 2xl:max-w-[1840px] w-full mx-auto">
        <ScrollReveal y={40}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-start">
            {/* LEFT: Architectural Heading */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              <div className="space-y-6">
                <h2
                  id="home-contact-heading"
                  className={`text-4xl sm:text-5xl lg:text-[56px] font-normal text-white uppercase leading-[1.04] ${
                    isKn ? 'tracking-normal' : 'tracking-tight'
                  }`}
                >
                  {cs.title || 'Start a Conversation.'}
                </h2>

                <div className="w-12 h-px bg-white/35" />

                <p className="text-sm sm:text-base text-neutral-400 leading-relaxed max-w-md font-normal">
                  {cs.subtitle ||
                    'Have a question, enterprise partnership proposal, or research inquiry? Connect directly with our engineering office in Bengaluru.'}
                </p>
              </div>
            </div>

            {/* RIGHT: Full-Canvas Borderless Underline Form */}
            <div className="lg:col-span-7">
              {submitted ? (
                <div className="py-12 border-t border-b border-white/15 space-y-5">
                  <div className="flex items-center gap-3 text-emerald-400">
                    <CheckCircle2 size={22} />
                    <h3 className="text-2xl font-normal text-white tracking-tight">
                      {cs.successTitle || 'Outlook Compose Ready'}
                    </h3>
                  </div>
                  <p className="text-sm sm:text-base text-neutral-400 max-w-lg leading-relaxed">
                    {cs.successDesc ||
                      'Your inquiry draft has been opened in Outlook Web. Hit Send in your Outlook tab, or reset below to draft another message.'}
                  </p>
                  <div className="pt-2 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => openOutlookCompose(contactEmail, buildMailPayload())}
                      className="px-6 py-3 rounded-full bg-white text-black text-xs font-semibold tracking-wider uppercase hover:bg-neutral-200 transition-colors cursor-pointer"
                    >
                      {cs.reopenOutlook || 'Open Outlook Again'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false)
                        setFormData({ name: '', email: '', message: '' })
                      }}
                      className="px-6 py-3 rounded-full border border-white/25 text-neutral-300 text-xs font-medium tracking-wider uppercase hover:border-white hover:text-white transition-colors cursor-pointer"
                    >
                      {cs.sendAnother || 'New Inquiry'}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div>
                      <label
                        htmlFor="home-contact-name"
                        className="block text-[11px] font-mono uppercase tracking-[0.18em] text-neutral-500 mb-2"
                      >
                        {cs.nameLabel || 'Your Name'}
                      </label>
                      <input
                        id="home-contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder={cs.namePlaceholder || 'e.g. Aarav Nair'}
                        className="w-full bg-transparent border-b border-white/20 focus:border-white py-3.5 text-base text-white placeholder-neutral-600 outline-none transition-colors rounded-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="home-contact-email"
                        className="block text-[11px] font-mono uppercase tracking-[0.18em] text-neutral-500 mb-2"
                      >
                        {cs.inputEmailLabel || 'Your Email'}
                      </label>
                      <input
                        id="home-contact-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder={cs.emailPlaceholder || 'you@organization.com'}
                        className="w-full bg-transparent border-b border-white/20 focus:border-white py-3.5 text-base text-white placeholder-neutral-600 outline-none transition-colors rounded-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="home-contact-message"
                      className="block text-[11px] font-mono uppercase tracking-[0.18em] text-neutral-500 mb-2"
                    >
                      {cs.messageLabel || 'How Can We Help?'}
                    </label>
                    <textarea
                      id="home-contact-message"
                      rows={3}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder={
                        cs.messagePlaceholder ||
                        'Tell us briefly about your project, timeline, or question...'
                      }
                      className="w-full bg-transparent border-b border-white/20 focus:border-white py-3.5 text-base text-white placeholder-neutral-600 outline-none transition-colors resize-none rounded-none"
                    />
                  </div>

                  <div className="pt-4 flex justify-start">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-4 group cursor-pointer active:scale-[0.98] transition-transform duration-150"
                    >
                      <span
                        className={`font-semibold uppercase text-white group-hover:text-neutral-300 transition-colors ${
                          isKn ? 'text-[13px] tracking-normal' : 'text-[11.5px] tracking-[0.2em]'
                        }`}
                      >
                        {cs.submitBtn || 'Connect With Us'}
                      </span>

                      <div className="h-[1.5px] w-10 sm:w-14 bg-white/50 group-hover:w-16 sm:group-hover:w-20 group-hover:bg-white transition-all duration-300" />

                      <div className="w-9 h-9 rounded-full border border-white/50 bg-white/5 flex items-center justify-center group-hover:border-white group-hover:bg-white group-hover:text-black transition-all duration-300 text-white">
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                      </div>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
