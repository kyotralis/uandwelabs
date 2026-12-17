import { useState, useEffect, useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import { CoverflowCarousel } from './ui/coverflow-carousel'
import { VerticalCutReveal } from './ui/vertical-cut-reveal'
import { useTranslation } from '../i18n'

export default function ProductShowcaseSection({
  id,
  title,
  subtitle,
  description,
  buttonText,
  nextSectionId,
  slides,
  carouselConfig = {},
  bgClassName = 'bg-[var(--site-bg)]',
  categories = null,
  activeCategory = null,
  onCategoryChange = null,
  onButtonClick = null,
  extraControls = null,
  leftControls = null,
}) {
  const { isKn } = useTranslation()
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting)
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px',
      }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const handleNextSectionClick = () => {
    if (onButtonClick) {
      onButtonClick()
      return
    }
    if (!nextSectionId) return
    const target = document.getElementById(nextSectionId)
    if (target) {
      if (window.__lenis) {
        window.__lenis.scrollTo(target, { duration: 1.2 })
      } else {
        target.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  const {
    rotate = 28,
    depth = 0.36,
    perspective = 3.2,
    falloff = 0.55,
    fade = 0.15,
    cardWidth = 'auto',
    gap = -0.16,
    loop = true,
    showCaption = false,
    showPagination = true,
    showNavigation = true,
  } = carouselConfig

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`relative w-full ${bgClassName} text-slate-900 py-7 sm:py-9 lg:py-11 px-4 sm:px-8 lg:px-16 overflow-hidden font-sans select-text`}
    >
      <div className="max-w-[1560px] 2xl:max-w-[1840px] w-full mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">

          {/* ================= LEFT SIDE: VERTICAL CUT REVEAL TEXT ANIMATION ================= */}
          <div className="lg:col-span-4 flex flex-col justify-center pr-0 lg:pr-4">

            {/* In-Context Admin Edit Control for Left-Side Overview Content */}
            {leftControls && (
              <div className="mb-3.5 flex items-center">
                {leftControls}
              </div>
            )}

            {/* Main Prominent Product Title (Word-by-word for Kannada conjuncts, Character-by-character for Latin) */}
            <div className="mb-3 sm:mb-4">
              <h2 className={`text-4xl sm:text-5xl lg:text-6xl font-normal font-sans text-black leading-none select-text whitespace-pre-wrap ${isKn ? 'tracking-normal' : 'tracking-[0.03em]'}`}>
                <VerticalCutReveal
                  key={`${isKn ? 'kn' : 'en'}-title-${title}`}
                  splitBy={isKn ? 'words' : 'characters'}
                  staggerDuration={isKn ? 0.08 : 0.035}
                  staggerFrom="first"
                  inView={isVisible}
                  transition={{
                    type: 'spring',
                    stiffness: 220,
                    damping: 24,
                  }}
                >
                  {title}
                </VerticalCutReveal>
              </h2>
            </div>

            {/* Sub-headline (Word-by-word Cut Reveal) */}
            <div className="mb-4 sm:mb-6">
              <h3 className={`text-xl sm:text-2xl lg:text-[28px] font-light text-slate-900 leading-snug select-text whitespace-pre-wrap ${isKn ? 'tracking-normal' : 'tracking-wide'}`}>
                <VerticalCutReveal
                  key={`${isKn ? 'kn' : 'en'}-sub-${subtitle}`}
                  splitBy="words"
                  staggerDuration={0.08}
                  staggerFrom="first"
                  inView={isVisible}
                  transition={{
                    type: 'spring',
                    stiffness: 200,
                    damping: 22,
                    delay: 0.12,
                  }}
                >
                  {subtitle}
                </VerticalCutReveal>
              </h3>
            </div>

            {/* Category Switcher Pills (e.g. Commercial / Residential) */}
            {categories && categories.length > 0 && (
              <div className="mb-4 sm:mb-5">
                <div className="inline-flex p-1 rounded-full bg-slate-200/80 border border-slate-300/80 shadow-xs">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => onCategoryChange && onCategoryChange(cat.id)}
                      className={`px-4 sm:px-5 py-1.5 rounded-full text-xs sm:text-[13px] font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                        activeCategory === cat.id
                          ? 'bg-black text-white shadow-sm'
                          : 'text-slate-600 hover:text-black hover:bg-black/5'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Description Paragraph (Word-by-word Cut Reveal) */}
            <div>
              <p className="text-base sm:text-lg text-slate-600 font-sans leading-relaxed select-text max-w-md">
                <VerticalCutReveal
                  key={`${isKn ? 'kn' : 'en'}-desc-${description}`}
                  splitBy="words"
                  staggerDuration={0.015}
                  staggerFrom="first"
                  inView={isVisible}
                  transition={{
                    type: 'spring',
                    stiffness: 180,
                    damping: 24,
                    delay: 0.22,
                  }}
                >
                  {description}
                </VerticalCutReveal>
              </p>
            </div>

            {/* Explore Button */}
            {buttonText && (onButtonClick || nextSectionId) && (
              <div
                className="overflow-hidden mt-6 sm:mt-8 transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{
                  transform: isVisible ? 'translateY(0)' : 'translateY(36px)',
                  opacity: isVisible ? 1 : 0,
                  transitionDelay: isVisible ? '340ms' : '0ms',
                }}
              >
                <button
                  type="button"
                  onClick={handleNextSectionClick}
                  className="inline-flex items-center gap-3.5 sm:gap-4 group cursor-pointer font-sans select-none active:scale-[0.98] transition-all duration-150"
                >
                  <span className={`text-xs sm:text-[13px] font-semibold text-slate-900 group-hover:text-black transition-colors whitespace-pre-wrap ${isKn ? 'tracking-normal' : 'tracking-[0.18em]'}`}>
                    {buttonText}
                  </span>
                  <div className="h-[1.5px] w-10 sm:w-14 bg-slate-300 group-hover:w-16 sm:group-hover:w-20 group-hover:bg-black transition-all duration-300" />
                  <div className="w-8 h-8 rounded-full border border-slate-300 bg-slate-50 flex items-center justify-center group-hover:border-black group-hover:bg-black group-hover:text-white transition-all duration-300 shadow-xs text-slate-900">
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </button>
              </div>
            )}

          </div>

          {/* ================= RIGHT SIDE: COVERFLOW CAROUSEL ANIMATION ================= */}
          <div className="lg:col-span-8 w-full min-h-[380px] sm:min-h-[440px] flex items-center justify-center">
            {slides && slides.length > 0 ? (
              <CoverflowCarousel
                key={`${id}-${activeCategory || 'default'}`}
                isUnrolled={isVisible}
                slides={slides}
                rotate={rotate}
                depth={depth}
                perspective={perspective}
                falloff={falloff}
                fade={fade}
                cardWidth={cardWidth}
                gap={gap}
                loop={loop}
                showCaption={showCaption}
                showPagination={showPagination}
                showNavigation={showNavigation}
                extraControls={extraControls}
              />
            ) : (
              <div className="w-full flex items-center justify-center py-8">
                <div className="w-[280px] sm:w-[320px] h-[360px] sm:h-[400px] rounded-3xl bg-neutral-900/10 dark:bg-neutral-900/40 border border-neutral-800/20 animate-pulse" />
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  )
}
