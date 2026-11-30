import { useMemo } from 'react'
import ProductShowcaseSection from './ProductShowcaseSection'
import { useTranslation } from '../i18n'
import { useCmsContent } from '../services/contentStore'
import AdminEditButton from './AdminEditButton'
import {
  auraExpresswayLpr,
  auraMetroBoulevard,
  auraPortTerminal,
  resolveAuraImage,
} from '../constants/auraImages'

// Aura Physical AI Slides
export const BOARD_SLIDES = [
  {
    src: auraExpresswayLpr,
    alt: 'AURA LPR - AI-powered license plate recognition and vehicle identification',
    title: 'AURA LPR',
    subtitle: 'AI-powered license plate recognition and vehicle identification',
    meta: [
      { label: 'Recognition', value: 'Plate & Vehicle ID' },
      { label: 'Speed Capture', value: 'High-Speed Multilane' },
      { label: 'Edge Latency', value: '< 1.2 ms' },
    ],
  },
  {
    src: auraMetroBoulevard,
    alt: 'AURA VISION - Intelligent cameras with real-time AI detection',
    title: 'AURA VISION',
    subtitle: 'Intelligent cameras with real-time AI detection',
    meta: [
      { label: 'Neural Power', value: '128 TOPS NPU' },
      { label: 'Optical Sensor', value: '4K Multi-Spectral' },
      { label: 'Detection', value: 'Real-Time Edge AI' },
    ],
  },
  {
    src: auraPortTerminal,
    alt: 'AURA SENTINEL - Multi-camera security and suspicious vehicle monitoring',
    title: 'AURA SENTINEL',
    subtitle: 'Multi-camera security and suspicious vehicle monitoring',
    meta: [
      { label: 'Monitoring', value: 'Multi-Camera Mesh' },
      { label: 'Suspicious Tracking', value: 'Vehicle & Threat Alerts' },
      { label: 'Perimeter Range', value: '350m Zero-Drift' },
    ],
  },
]

export default function BoardSection({ onNavigateToAura }) {
  const { t, isKn } = useTranslation()
  const b = t.board || {}
  const [cmsAura] = useCmsContent('aura')

  const activeSlides = cmsAura?.boardSlides && cmsAura.boardSlides.length > 0
    ? cmsAura.boardSlides
    : BOARD_SLIDES

  const localizedSlides = useMemo(() => {
    return activeSlides.map((slide, idx) => {
      const tr = b.slides?.[idx] || {}
      const fallbackImg = BOARD_SLIDES[idx % BOARD_SLIDES.length]?.src || auraExpresswayLpr
      const rawSrc = idx === 2 && slide.src?.includes('aura-perimeter-mesh') ? auraPortTerminal : slide.src
      const rawThumb = idx === 2 && (slide.thumb || slide.src)?.includes('aura-perimeter-mesh') ? auraPortTerminal : (slide.thumb || slide.src)
      return {
        ...slide,
        src: resolveAuraImage(rawSrc, fallbackImg),
        thumb: resolveAuraImage(rawThumb, fallbackImg),
        title: isKn ? (tr.title || slide.title) : (slide.title || tr.title),
        subtitle: isKn ? (tr.subtitle || slide.subtitle) : (slide.subtitle || tr.subtitle),
        meta: isKn ? (tr.meta || slide.meta) : (slide.meta || tr.meta),
      }
    })
  }, [activeSlides, b, isKn])

  return (
    <div className="relative">
      <ProductShowcaseSection
        id="board"
        title={isKn ? (b.title || 'Aura') : (cmsAura?.board?.title || b.title || 'Aura')}
        subtitle={isKn ? (b.subtitle || 'Physical AI') : (cmsAura?.board?.subtitle || b.subtitle || 'Physical AI')}
        description={isKn ? (b.description || 'Smart cameras and vehicle analytics powered by edge AI—delivering real-time visibility, threat detection, and proactive security.') : (cmsAura?.board?.description || b.description || 'Smart cameras and vehicle analytics powered by edge AI—delivering real-time visibility, threat detection, and proactive security.')}
        buttonText={isKn ? (b.buttonText || 'EXPLORE AURA') : (cmsAura?.board?.buttonText || b.buttonText || 'EXPLORE AURA')}
        onButtonClick={() => {
          if (onNavigateToAura) {
            onNavigateToAura()
          } else {
            window.history.pushState(null, '', '/aura')
            window.dispatchEvent(new Event('popstate'))
          }
        }}
        nextSectionId="contact"
        slides={localizedSlides}
        leftControls={
          <AdminEditButton section="aura" field="board" label="Aura Overview" buttonText="Edit Overview" inline />
        }
        extraControls={
          <AdminEditButton section="aura" field="boardSlides" label="Aura Board" buttonText="Edit Slides" inline />
        }
      />
    </div>
  )
}

