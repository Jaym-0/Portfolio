import type { PortfolioPageId } from '../types'

export const pageRoutes: Record<PortfolioPageId, string> = {
  home: '/',
  about: '/about',
  projects: '/projects',
  skills: '/skills',
  languages: '/languages',
  education: '/education',
  dsa: '/dsa',
  exploring: '/exploring',
  contact: '/contact',
}

export const pageLabels: Record<PortfolioPageId, string> = {
  home: 'Home',
  about: 'About',
  projects: 'Projects',
  skills: 'Skills',
  languages: 'Languages',
  education: 'Education',
  dsa: 'Problem Solving',
  exploring: 'Currently Exploring',
  contact: 'Contact',
}

export function pageFromPath(path: string): PortfolioPageId {
  const normalizedPath = path.replace(/\/+$/, '') || '/'
  return (Object.entries(pageRoutes).find(([, route]) => route === normalizedPath)?.[0] as PortfolioPageId | undefined) ?? 'home'
}
