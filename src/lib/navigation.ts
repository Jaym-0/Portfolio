import { pageRoutes } from '../data/navigation'
import type { PortfolioPageId } from '../types'

export function navigateToPage(id: string, reducedMotion = false) {
  const route = pageRoutes[id as PortfolioPageId]
  if (!route) return false
  if (window.location.pathname !== route) window.history.pushState({ page: id }, '', route)
  window.dispatchEvent(new PopStateEvent('popstate', { state: { page: id } }))
  window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })
  return true
}

export function hasConfiguredUrl(url: string) {
  return url.trim().length > 0
}
