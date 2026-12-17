import { useState, useMemo, useRef, useEffect } from 'react'
import { useTranslation } from '../i18n'
import { useCmsContent } from '../services/contentStore'
import AdminEditButton from './AdminEditButton'

// The 4 Core Principles
const DEFAULT_PRINCIPLES = [
  {
    title: 'Simplicity',
    statement: 'The best solutions make complex things easier to understand and use.',
    elaboration:
      'We strip away the non-essential to reveal clarity. In deep-tech and complex hardware, restraint is the highest form of engineering sophistication.',
  },
  {
    title: 'Purposeful Design',
    statement: 'Every decision should serve a clear purpose, from the first concept to the final experience.',
    elaboration:
      'Design is not decoration. Every millimeter of housing, every optical angle, and every line of code exists to solve a real human and physical problem.',
  },
  {
    title: 'Engineering Excellence',
    statement: 'We value thoughtful engineering, attention to detail, and dependable product development.',
    elaboration:
      'From sub-micron tolerances in optics to zero-drift neural algorithms, we build with aerospace-grade precision and an uncompromising refusal to cut corners.',
  },
  {
    title: 'Built for the Long Term',
    statement: 'We believe products should be designed with reliability, maintainability, and future growth in mind.',
    elaboration:
      'True sustainability means endurance. We engineer modular, upgradeable architectures that outlast disposable consumer cycles and thrive in harsh environments.',
  },
]

export default function WhatWeBelieveSection() {
  const [hoveredIdx, setHoveredIdx] = useState(null)
  const [cardHeight, setCardHeight] = useState(null)
  const cardRefs = useRef([])
  const [cmsHome] = useCmsContent('home')
  const { t, isKn } = useTranslation()
  const b = t.beliefs || {}
  const beliefsData = cmsHome?.beliefs || {}

  // Priority 1: Direct title1 / title2 fields edited by user (bypassed when Kannada is active)
  let line1 = isKn ? '' : (beliefsData.title1 || '')
  let line2 = isKn ? '' : (beliefsData.title2 || '')

  // Priority 2: Full section title parsed into lines if title1/title2 not explicitly set
  if (!isKn && !line1 && !line2 && beliefsData.title) {
    const cleanTitle = beliefsData.title.trim()
    if (cleanTitle.includes('\n')) {
      const parts = cleanTitle.split('\n')
      line1 = parts[0]
      line2 = parts.slice(1).join('\n')
    } else {
      const words = cleanTitle.split(' ')
      if (words.length > 2) {
        line1 = words.slice(0, 2).join(' ')
        line2 = words.slice(2).join(' ')
      } else if (words.length === 2) {
        line1 = words[0]
        line2 = words[1]
      } else {
        line1 = cleanTitle
        line2 = ''
      }
    }
  }

  // Fallback defaults
  if (!line1 && !line2) {
    line1 = b.title1 || 'What We'
    line2 = b.title2 || 'Believe In'
  }

  const principles = useMemo(() => {
    if (!isKn && cmsHome?.beliefs?.items && Array.isArray(cmsHome.beliefs.items) && cmsHome.beliefs.items.length > 0) {
      return cmsHome.beliefs.items.map((item) => ({
        title: item.title,
        statement: item.statement || item.desc || '',
        elaboration: item.elaboration || item.desc || '',
      }))
    }
    return b.principles || DEFAULT_PRINCIPLES
  }, [cmsHome?.beliefs?.items, b.principles, isKn])

  // Equalize card heights on desktop so sticky cards never overtake/hide earlier cards while scrolling
  useEffect(() => {
    const syncHeights = () => {
      if (typeof window === 'undefined' || window.innerWidth < 1024) {
        setCardHeight(null)
        return
      }
      const els = cardRefs.current.filter(Boolean)
      if (els.length === 0) return
      els.forEach((el) => {
        el.style.height = 'auto'
      })
      const maxH = Math.ceil(Math.max(...els.map((el) => el.getBoundingClientRect().height)))
      const resolved = maxH > 0 ? maxH : null
      els.forEach((el) => {
        el.style.height = resolved ? `${resolved}px` : ''
      })
      setCardHeight(resolved)
    }

    syncHeights()
    const raf = requestAnimationFrame(syncHeights)
    const timer = setTimeout(syncHeights, 250)
    window.addEventListener('resize', syncHeights)
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(timer)
      window.removeEventListener('resize', syncHeights)
    }
  }, [principles, isKn])

  return (
    <section
      id="beliefs"
      className="relative w-full bg-[var(--site-bg)] text-slate-900 pt-12 sm:pt-[72px] lg:pt-[88px] pb-7 sm:pb-9 lg:pb-11 px-6 sm:px-12 lg:px-16 overflow-visible font-sans select-text"
    >
      <AdminEditButton section="home" field="beliefs" label="What We Believe" />
      {/* Subtle warm ambient glow in top-right corner */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-12 right-0 w-[500px] h-[500px] bg-orange-100/30 rounded-full blur-[140px]" />
      </div>

      <div className="max-w-[1560px] 2xl:max-w-[1840px] w-full mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 lg:gap-20 items-start relative">

          {/* ================= LEFT COLUMN: STAYS VISIBLE & PINNED (STICKY) ================= */}
          <div className="lg:col-span-5 lg:sticky lg:top-32 self-start">

            {/* Main Prominent Section Title */}
            <div className="mb-2 sm:mb-3">
              <h2 className={`text-4xl sm:text-5xl lg:text-6xl font-normal font-sans text-black select-text whitespace-pre-wrap ${isKn ? 'tracking-normal leading-[1.18]' : 'tracking-[0.03em] leading-none'}`}>
                {line1}
              </h2>
            </div>

            {line2 && (
              <div className="mb-4 sm:mb-6">
                <h2 className={`text-4xl sm:text-5xl lg:text-6xl font-normal font-sans text-black select-text whitespace-pre-wrap ${isKn ? 'tracking-normal leading-[1.18]' : 'tracking-[0.03em] leading-none'}`}>
                  {line2}
                </h2>
              </div>
            )}

            {/* Sub-headline */}
            <div className="mb-4 sm:mb-6">
              <h3 className={`text-xl sm:text-2xl lg:text-[28px] font-light text-slate-900 leading-snug select-text whitespace-pre-wrap ${isKn ? 'tracking-normal' : 'tracking-wide'}`}>
                {isKn ? (b.subtitle || 'Core Engineering Principles') : (beliefsData.subtitle !== undefined ? beliefsData.subtitle : (b.subtitle || 'Core Engineering Principles'))}
              </h3>
            </div>

            {/* Introductory Statement */}
            <div className="mb-6 sm:mb-8">
              <p className="text-sm md:text-base text-slate-600 font-sans leading-relaxed max-w-md select-text">
                {isKn
                  ? (b.intro || 'Great products begin with clear thinking, purposeful design, and an uncompromising commitment to getting the details right. At UANDWE LABS, we build technology that endures.')
                  : (beliefsData.intro || beliefsData.desc || beliefsData.description || b.intro || 'Great products begin with clear thinking, purposeful design, and an uncompromising commitment to getting the details right. At UANDWE LABS, we build technology that endures.')}
              </p>
            </div>

            {/* Accent Expanding Underline */}
            <div className="h-[2px] w-14 bg-slate-400 rounded-full" />
          </div>

          {/* ================= RIGHT COLUMN: CARDS COME UP ONE BY ONE ================= */}
          <div className="lg:col-span-7 relative flex flex-col pt-2 lg:pt-0">
            {principles.map((item, idx) => {
              const isLast = idx === principles.length - 1

              return (
                <article
                  key={idx}
                  ref={(el) => (cardRefs.current[idx] = el)}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  className={`group sticky flex flex-col justify-between rounded-3xl sm:rounded-[32px] p-8 sm:p-11 lg:p-14 bg-white/95 backdrop-blur-xl border border-[var(--site-border)] shadow-[0_-6px_28px_rgba(0,0,0,0.04),0_24px_60px_rgba(0,0,0,0.09)] ring-1 ring-slate-900/5 transition-[background-color,border-color,box-shadow] duration-300 cursor-default ${isLast ? 'mb-0' : 'mb-24 sm:mb-32 lg:mb-40'
                    }`}
                  style={{
                    top: `calc(8rem + ${idx * 20}px)`,
                    zIndex: 10 + idx,
                    height: cardHeight ? `${cardHeight}px` : undefined,
                  }}
                >
                  <div>
                    {/* Title Bar without arrow or tag */}
                    <div className="mb-5 sm:mb-6">
                      <h3 className={`text-2xl sm:text-3xl lg:text-[34px] font-medium text-slate-950 group-hover:text-black transition-colors ${isKn ? 'tracking-normal' : 'tracking-tight'}`}>
                        {item.title}
                      </h3>
                    </div>

                    {/* Prominent Large Typographic Statement */}
                    {item.statement && (
                      <p className={`text-xl sm:text-2xl lg:text-[27px] font-light text-slate-900 leading-[1.38] mb-5 sm:mb-6 transition-colors group-hover:text-slate-950 ${isKn ? 'tracking-normal' : 'tracking-[-0.015em]'}`}>
                        {item.statement}
                      </p>
                    )}

                    {/* Concise Contextual Elaboration */}
                    {item.elaboration && (
                      <p className="text-sm sm:text-base text-slate-500 leading-relaxed font-normal max-w-xl transition-colors group-hover:text-slate-700">
                        {item.elaboration}
                      </p>
                    )}
                  </div>

                  {/* Expanding Orange Edge Accent */}
                  <div className="mt-8 sm:mt-10 h-[2px] w-12 bg-slate-200 group-hover:w-36 group-hover:bg-gradient-to-r group-hover:from-orange-500 group-hover:via-amber-400 group-hover:to-transparent transition-all duration-700 ease-out" />
                </article>
              )
            })}
          </div>

        </div>
      </div>
    </section>
  )
}
