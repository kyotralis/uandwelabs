export const auraSmartCityHero =
  'https://res.cloudinary.com/fukpn05e/image/upload/v1796014211/uandwelabs/cms/aura-hero-smart-city-right_1796014209658.jpg'
export const auraExpresswayLpr =
  'https://res.cloudinary.com/fukpn05e/image/upload/v1795772172/uandwelabs/cms/aura-expressway-lpr_1795772170091.jpg'
export const auraMetroBoulevard =
  'https://res.cloudinary.com/fukpn05e/image/upload/v1795772189/uandwelabs/cms/aura-metro-boulevard_1795772173632.jpg'
export const auraPortTerminal =
  'https://res.cloudinary.com/fukpn05e/image/upload/v1796014734/uandwelabs/cms/aura-sentinel-mountain_1796014732667.jpg'
export const auraHighwayLprLanes =
  'https://res.cloudinary.com/fukpn05e/image/upload/v1796984149/uandwelabs/cms/aura-highway-lpr-bokeh_1796984146852.webp'
export const auraPerimeterMesh =
  'https://res.cloudinary.com/fukpn05e/image/upload/v1796015119/uandwelabs/cms/aura-perimeter-corridor_1796015117510.jpg'
export const auraMetroDuskAvenue =
  'https://res.cloudinary.com/fukpn05e/image/upload/v1795772206/uandwelabs/cms/aura-metro-dusk-avenue_1795772203540.jpg'
export const auraTrafficAvenuePole =
  'https://res.cloudinary.com/fukpn05e/image/upload/v1795772209/uandwelabs/cms/aura-traffic-avenue-pole_1795772207274.jpg'
export const auraPerimeterSunrise =
  'https://res.cloudinary.com/fukpn05e/image/upload/v1796015455/uandwelabs/cms/aura-perimeter-350m-ringroad_1796015453516.jpg'

const LEGACY_AURA_URL_PATTERN =
  /aura_1_|aura_2_|aura_sentinel_ladybug|aura_vision_ladybug|hero_aura_highway_lpr|aura_biomimetic_node|aura_350m_perimeter_mesh|hero_compute_board|Twilight_Boulevard_with_Surveillance_Signal|Modern_Boulevard_with_Surveillance_Pole|aura-airport-curbside|aura-campus-checkpoint|aura-smart-city-hero|aura-smart-city-intersection_1795772165474|aura-port-terminal_1795772190811|aura-perimeter-mesh_1795772197157|aura-perimeter-sunrise_1795772209560|aura-highway-lpr-lanes_1795772194684|aura-highway-lpr-rear_1796970689987|aura-highway-lpr-side_1796971049994|aura-highway-lpr-outgoing_1796971650924|aura-highway-lpr-roadside_1796983287528|aura-highway-lpr-backside_1796983749833|^\/aura\//i

/**
 * Replaces legacy Aura URLs (or local `/aura/` cache paths and slot duplicates)
 * with the assigned Cloudinary Aura scene while keeping custom admin uploads.
 */
export function resolveAuraImage(candidate, fallback, forbiddenSubstrings = []) {
  if (!candidate || typeof candidate !== 'string') return fallback
  if (LEGACY_AURA_URL_PATTERN.test(candidate)) return fallback
  if (forbiddenSubstrings.some((part) => candidate.includes(part))) return fallback
  return candidate
}
