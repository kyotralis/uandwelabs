// UandWe Labs - DB-Backed Session & Product Access Helpers
// User profile and product access come from the Neo4j backend (no localStorage auth/user storage).

export const WORKSPACE_LABELS = {
  ananda: { name: 'Ananda Commercial', short: 'Commercial', color: 'orange' },
  'ananda-residential': { name: 'Ananda Residency', short: 'Residency', color: 'emerald' },
  dara: { name: 'Dara Healthcare', short: 'Dara', color: 'blue' },
  aura: { name: 'Aura Physical AI', short: 'Aura', color: 'indigo' },
}

/**
 * Purge any legacy auth/user keys from browser localStorage
 */
export function clearLegacyAuthStorage() {
  if (typeof window === 'undefined') return
  try {
    localStorage.removeItem('uandwe_saved_accounts')
    localStorage.removeItem('uandwe_user')
    localStorage.removeItem('uandwe_token')
    for (let i = localStorage.length - 1; i >= 0; i--) {
      const key = localStorage.key(i)
      if (key && key.startsWith('uandwe_products_')) {
        localStorage.removeItem(key)
      }
    }
  } catch {}
}

/**
 * Helper to normalize and compare product keys
 */
function isProductMatch(p1, p2) {
  if (!p1 || !p2) return false
  const a = String(p1).toLowerCase().trim()
  const b = String(p2).toLowerCase().trim()
  if (a === b) return true
  if ((a === 'ananda' || a === 'commercial') && (b === 'ananda' || b === 'commercial')) return true
  if ((a === 'ananda-residential' || a === 'residential') && (b === 'ananda-residential' || b === 'residential')) return true
  return false
}

/**
 * Derive all products that the authenticated user has accessed from their DB user record.
 * @param {Object|string} userOrEmail
 * @returns {Array<string>}
 */
export function getUserLoggedProducts(userOrEmail) {
  if (!userOrEmail || typeof userOrEmail !== 'object') return []
  const productSet = new Set()

  if (userOrEmail.selectedProduct) {
    productSet.add(userOrEmail.selectedProduct)
  }
  if (Number(userOrEmail.commercialLogins) > 0) productSet.add('ananda')
  if (Number(userOrEmail.residencyLogins) > 0) productSet.add('ananda-residential')
  if (Number(userOrEmail.daraLogins) > 0) productSet.add('dara')
  if (Number(userOrEmail.auraLogins) > 0) productSet.add('aura')

  return Array.from(productSet)
}

/**
 * Check whether a user is authorized for a specific product based on their DB session record.
 * @param {Object} user
 * @param {string} productKey ('ananda' | 'ananda-residential' | 'dara' | 'aura')
 * @returns {boolean}
 */
export function isUserAuthorizedForProduct(user, productKey) {
  if (!user || !user.email) return false
  if (!productKey) return true

  const normalizedTarget = productKey.toLowerCase().trim()
  const loggedProducts = getUserLoggedProducts(user)

  if (loggedProducts.some((p) => isProductMatch(p, normalizedTarget))) {
    return true
  }

  return isProductMatch(user.selectedProduct, normalizedTarget)
}
