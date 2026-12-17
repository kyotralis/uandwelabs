import React from 'react'
import { useTranslation } from '../../i18n'

/**
 * Reusable Hero Heading with Kinetic Word-by-Word Reveal Animation.
 * Single source of truth for hero typography animations across all pages
 * (Homepage Hero, Ananda, Dara, and Aura).
 */
export default function HeroHeading({ text, className = '' }) {
  const { isKn } = useTranslation()
  if (!text) return null

  const tokens = String(text).split(/( +)/).filter((t) => t.length > 0)
  let wordCounter = 0

  return (
    <div className="relative inline-block py-1">
      <h1
        aria-label={text}
        className={`text-3xl sm:text-5xl lg:text-6xl xl:text-[64px] font-normal font-sans text-white select-text drop-shadow-[0_4px_30px_rgba(0,0,0,0.6)] ${
          isKn ? 'tracking-normal leading-[1.22]' : 'tracking-[0.03em] leading-[1.08]'
        } ${className}`}
      >
        {tokens.map((token, idx) => {
          if (/^ +$/.test(token)) {
            return (
              <span key={idx} className="whitespace-pre">
                {token}
              </span>
            )
          }
          const delayIdx = wordCounter++
          return (
            <span
              key={idx}
              className="inline-block overflow-hidden align-top py-0.5"
            >
              <span
                className="inline-block animate-hero-word will-change-transform"
                style={{
                  animationDelay: `${delayIdx * 55}ms`,
                }}
              >
                {token}
              </span>
            </span>
          )
        })}
      </h1>
    </div>
  )
}
