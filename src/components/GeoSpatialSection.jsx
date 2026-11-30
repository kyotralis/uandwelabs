import { useMemo } from 'react'
import ProductShowcaseSection from './ProductShowcaseSection'
import { useTranslation } from '../i18n'
import { useCmsContent } from '../services/contentStore'
import AdminEditButton from './AdminEditButton'

const goldenHourUrbanCampus = 'https://res.cloudinary.com/fukpn05e/image/upload/v1795505956/uandwelabs/cms/Golden_Hour_Urban_Campus_1795505956064.jpg'
const duskCampusAirflow = 'https://res.cloudinary.com/fukpn05e/image/upload/v1795505953/uandwelabs/cms/Dusk_Campus_Airflow_Visualization_1795505952466.jpg'
const stormFloodedCampus = 'https://res.cloudinary.com/fukpn05e/image/upload/v1795505970/uandwelabs/cms/Storm-Flooded_Urban_Campus_at_Dusk_1795505969048.jpg'

// Simulation Slides for Ananda Geo Spatial
export const SIMULATION_SLIDES = [
  {
    src: goldenHourUrbanCampus,
    alt: 'Urban Shadow Analysis',
    title: 'Urban Shadow Analysis',
    subtitle: 'Solar Ray-Casting & Diurnal Dynamics',
    meta: [
      { label: 'Compute Speed', value: '60 FPS Ray-Cast' },
      { label: 'Solar Accuracy', value: '99.4%' },
      { label: 'Resolution', value: 'Sub-meter Grid' },
    ],
  },
  {
    src: duskCampusAirflow,
    alt: 'Flow Field Simulation',
    title: 'Flow Field Simulation',
    subtitle: 'Aerodynamic CFD & Micro-Climate',
    meta: [
      { label: 'CFD Method', value: 'LBM GPU Solver' },
      { label: 'Mesh Resolution', value: '2.8M Nodes' },
      { label: 'Vector Angle', value: '360° Multi-Vector' },
    ],
  },
  {
    src: stormFloodedCampus,
    alt: 'Urban Flood Simulation',
    title: 'Urban Flood Simulation',
    subtitle: 'Hydrological Resilience & Runoff',
    meta: [
      { label: 'Hydro Equation', value: '2D Saint-Venant' },
      { label: 'Storm Scenario', value: '100-Year Peak' },
      { label: 'Terrain Mesh', value: 'LiDAR DEM' },
    ],
  },
]

export const COMMERCIAL_SLIDES = SIMULATION_SLIDES
export const RESIDENTIAL_SLIDES = SIMULATION_SLIDES
export const ANANDA_CATEGORIES = []

export default function GeoSpatialSection({ onNavigateToAnanda }) {
  const [cmsHome] = useCmsContent('home')
  const { t, isKn } = useTranslation()
  const g = t.geospatial || {}

  const localizedSlides = useMemo(() => {
    const base = (cmsHome?.geoSpatialSlides && Array.isArray(cmsHome.geoSpatialSlides) && cmsHome.geoSpatialSlides.length > 0)
      ? cmsHome.geoSpatialSlides
      : SIMULATION_SLIDES

    return base.map((slide, idx) => {
      const tr = g.slides?.[idx] || {}
      return {
        ...slide,
        title: isKn ? (tr.title || slide.title) : (slide.title || tr.title),
        subtitle: isKn ? (tr.subtitle || slide.subtitle) : (slide.subtitle || tr.subtitle),
        meta: isKn ? (tr.meta || slide.meta) : (slide.meta || tr.meta),
      }
    })
  }, [cmsHome?.geoSpatialSlides, g, isKn])

  return (
    <div className="relative">
      <ProductShowcaseSection
        id="introduction"
        title={isKn ? (g.title || 'Ananda') : (cmsHome?.geoSpatial?.title || g.title || 'Ananda')}
        subtitle={isKn ? (g.subtitle || 'Geo Spatial') : (cmsHome?.geoSpatial?.subtitle || g.subtitle || 'Geo Spatial')}
        description={isKn ? (g.description || 'Planetary-scale solar ray-casting, aerodynamic CFD, and hydrological simulation modules calibrated for towers, campuses, and urban environments.') : (cmsHome?.geoSpatial?.description || g.description || 'Planetary-scale solar ray-casting, aerodynamic CFD, and hydrological simulation modules calibrated for towers, campuses, and urban environments.')}
        buttonText={isKn ? (g.buttonText || 'EXPLORE ANANDA') : (cmsHome?.geoSpatial?.buttonText || g.buttonText || 'EXPLORE ANANDA')}
        onButtonClick={() => {
          if (onNavigateToAnanda) {
            onNavigateToAnanda()
          } else {
            window.history.pushState(null, '', '/ananda')
            window.dispatchEvent(new Event('popstate'))
          }
        }}
        nextSectionId="healthcare"
        slides={localizedSlides}
        leftControls={
          <AdminEditButton section="home" field="geoSpatial" label="Ananda Overview" buttonText="Edit Overview" inline />
        }
        extraControls={
          <AdminEditButton section="home" field="geoSpatialSlides" label="GeoSpatial Simulation" buttonText="Edit Slides" inline />
        }
      />
    </div>
  )
}


