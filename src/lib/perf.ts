/**
 * Lite effects for phones that struggle with heavy animation (most Android
 * devices, and anything reporting little memory or few cores).
 * Lite keeps every section, card, photo and frame animating, but moves each
 * title and paragraph as one piece instead of splitting it into hundreds of
 * animated words and letters, and skips per-path SVG drawing.
 * Override for testing with ?fx=lite or ?fx=full.
 */
function detectLite(): boolean {
  if (typeof window === 'undefined') return false
  const forced = new URLSearchParams(window.location.search).get('fx')
  if (forced === 'lite') return true
  if (forced === 'full') return false
  const nav = navigator as Navigator & { deviceMemory?: number }
  if (/Android/i.test(nav.userAgent)) return true
  if ((nav.deviceMemory ?? 8) <= 4) return true
  if ((nav.hardwareConcurrency ?? 8) <= 4) return true
  return false
}

export const LITE = detectLite()

if (typeof document !== 'undefined' && LITE) document.documentElement.classList.add('fx-lite')
