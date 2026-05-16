/** Same order as the main nav: Home → About → Works → Contact */
export const PAGE_PATHS = ['/', '/about', '/works', '/contact'] as const

export type PagePath = (typeof PAGE_PATHS)[number]

export function pathIndex(pathname: string): number {
  const p = pathname === '/' ? '/' : pathname.replace(/\/$/, '') || '/'
  const i = PAGE_PATHS.indexOf(p as PagePath)
  return i === -1 ? 0 : i
}

export function nextPagePath(pathname: string): PagePath | null {
  const i = pathIndex(pathname)
  return i < PAGE_PATHS.length - 1 ? PAGE_PATHS[i + 1] : null
}

export function prevPagePath(pathname: string): PagePath | null {
  const i = pathIndex(pathname)
  return i > 0 ? PAGE_PATHS[i - 1] : null
}
