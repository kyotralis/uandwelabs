import { useState } from 'react'
import { ArrowRight, CheckCircle2, Loader2 } from 'lucide-react'
import ScrollReveal from './ui/ScrollReveal'
import AdminEditButton from './AdminEditButton'
import { useTranslation } from '../i18n'
import { useCmsContent } from '../services/contentStore'
import { showToast } from './ui/Toast'
import { contactApi } from '../services/api'

export default function ContactSection() {
  const { t, isKn } = useTranslation()
  const cs = t.contactSection || {}
  const [cmsHome] = useCmsContent('home')
  const cmsContact = isKn ? {} : (cmsHome?.contactSection || {})

  const title = cmsContact.title || cs.title || 'Start a Conversation.'
  const subtitle =
    cmsContact.subtitle ||
    cs.subtitle ||
    'Have a question, enterprise partnership proposal, or research inquiry? Connect directly with our engineering office in Bengaluru.'
  const nameLabel = cmsContact.nameLabel || cs.nameLabel || 'Your Name'
  const namePlaceholder = cmsContact.namePlaceholder || cs.namePlaceholder || 'e.g. Aarav Nair'
  const inputEmailLabel = cmsContact.inputEmailLabel || cs.inputEmailLabel || 'Your Email'
  const emailPlaceholder = cmsContact.emailPlaceholder || cs.emailPlaceholder || 'you@organization.com'
  const messageLabel = cmsContact.messageLabel || cs.messageLabel || 'How Can We Help?'
  const messagePlaceholder =
    cmsContact.messagePlaceholder ||
    cs.messagePlaceholder ||
    'Tell us briefly about your project, timeline, or question...'
  const submitBtn = cmsContact.submitBtn || cs.submitBtn || 'Connect With Us'
  const recipientEmail = cmsContact.recipientEmail || 'recruit@uandwelabs.com'

  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [isSending, setIsSending] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (isSending) return

    const cleanName = formData.name.trim()
    const cleanEmail = formData.email.trim()
    const cleanMessage = formData.message.trim()

    if (!cleanName || !cleanEmail || !cleanMessage) {
      showToast(cs.validationToast || 'Please fill in your name, email, and message.', 'error')
      return
    }

    setIsSending(true)
    try {
      await contactApi.sendInquiry({
        name: cleanName,
        email: cleanEmail,
        message: cleanMessage,
      })
      setSubmitted(true)
      setFormData({ name: '', email: '', message: '' })
      showToast(
        isKn ? (cs.sentToast || `ನಿಮ್ಮ ಸಂದೇಶವನ್ನು ${recipientEmail} ಗೆ ನೇರವಾಗಿ ಕಳುಹಿಸಲಾಗಿದೆ.`) : `Message sent directly to ${recipientEmail}.`,
        'success'
      )
    } catch (error) {
      showToast(
        error?.message || cs.errorToast || 'Failed to send your message. Please try again.',
        'error'
      )
    } finally {
      setIsSending(false)
    }
  }

  return (
    <section
      id="contact"
      className="relative w-full bg-neutral-950 text-white py-20 sm:py-28 lg:py-32 px-6 sm:px-12 lg:px-16 overflow-hidden font-['Inter'] select-text"
      aria-labelledby="home-contact-heading"
    >
      <AdminEditButton
        section="home"
        field="contactSection"
        label="Start a Conversation"
        variant="dark"
      />
      <div className="relative z-10 max-w-[1560px] 2xl:max-w-[1840px] w-full mx-auto">
        <ScrollReveal y={40}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-start">
            {/* LEFT: Architectural Heading */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              <div className="space-y-6">
                <h2
                  id="home-contact-heading"
                  className={`text-4xl sm:text-5xl lg:text-[56px] font-normal text-white leading-[1.04] whitespace-pre-wrap ${
                    isKn ? 'tracking-normal' : 'tracking-tight'
                  }`}
                >
                  {title}
                </h2>

                <div className="w-12 h-px bg-white/35" />

                <p className="text-sm sm:text-base text-neutral-400 leading-relaxed max-w-md font-normal">
                  {subtitle}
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
                      {cs.successTitle || 'Message Sent'}
                    </h3>
                  </div>
                  <p className="text-sm sm:text-base text-neutral-400 max-w-lg leading-relaxed">
                    {isKn
                      ? (cs.successDesc || `ನಿಮ್ಮ ವಿಚಾರಣೆಯನ್ನು ನೇರವಾಗಿ ${recipientEmail} ಗೆ ತಲುಪಿಸಲಾಗಿದೆ. ನಮ್ಮ ತಂಡವು ಶೀಘ್ರದಲ್ಲೇ ನಿಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸುತ್ತದೆ.`)
                      : `Your inquiry has been delivered directly to ${recipientEmail}. Our team will get back to you soon.`}
                  </p>
                  <div className="pt-2 flex flex-wrap items-center gap-4">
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
                        {nameLabel}
                      </label>
                      <input
                        id="home-contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder={namePlaceholder}
                        className="w-full bg-transparent border-b border-white/20 focus:border-white py-3.5 text-base text-white placeholder-neutral-600 outline-none transition-colors rounded-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="home-contact-email"
                        className="block text-[11px] font-mono uppercase tracking-[0.18em] text-neutral-500 mb-2"
                      >
                        {inputEmailLabel}
                      </label>
                      <input
                        id="home-contact-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder={emailPlaceholder}
                        className="w-full bg-transparent border-b border-white/20 focus:border-white py-3.5 text-base text-white placeholder-neutral-600 outline-none transition-colors rounded-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="home-contact-message"
                      className="block text-[11px] font-mono uppercase tracking-[0.18em] text-neutral-500 mb-2"
                    >
                      {messageLabel}
                    </label>
                    <textarea
                      id="home-contact-message"
                      rows={3}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder={messagePlaceholder}
                      className="w-full bg-transparent border-b border-white/20 focus:border-white py-3.5 text-base text-white placeholder-neutral-600 outline-none transition-colors resize-none rounded-none"
                    />
                  </div>

                  <div className="pt-4 flex justify-start">
                    <button
                      type="submit"
                      disabled={isSending}
                      className="inline-flex items-center gap-4 group cursor-pointer active:scale-[0.98] transition-transform duration-150 disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      <span
                        className={`font-semibold text-white group-hover:text-neutral-300 transition-colors whitespace-pre-wrap ${
                          isKn ? 'text-[13px] tracking-normal' : 'text-[11.5px] tracking-[0.2em]'
                        }`}
                      >
                        {isSending ? (cs.sendingBtn || 'Sending...') : submitBtn}
                      </span>

                      <div className="h-[1.5px] w-10 sm:w-14 bg-white/50 group-hover:w-16 sm:group-hover:w-20 group-hover:bg-white transition-all duration-300" />

                      <div className="w-9 h-9 rounded-full border border-white/50 bg-white/5 flex items-center justify-center group-hover:border-white group-hover:bg-white group-hover:text-black transition-all duration-300 text-white">
                        {isSending ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                        )}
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
