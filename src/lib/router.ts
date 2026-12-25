import { useSyncExternalStore } from 'react'

/**
 * Router tối giản dựa trên hash: `#/slug` hoặc `#/slug/muc`.
 * Dùng hash để bản build chạy được trên mọi hosting tĩnh mà không cần cấu hình server.
 */
export interface Route {
  slug: string
  anchor: string
}

export const toHref = (path: string) => `#/${path}`

export function parseHash(hash: string): Route {
  const [slug = '', anchor = ''] = hash.replace(/^#\/?/, '').split('/')
  return { slug, anchor }
}

// Phân biệt bấm liên kết (về đầu trang) với nút Back/Forward (về chỗ đang đọc dở).
const scrollPositions = new Map<string, number>()

const subscribe = (onChange: () => void) => {
  const handler = (event: HashChangeEvent) => {
    // Lúc này trang cũ vẫn còn trên màn hình nên scrollY là chỗ người đọc vừa rời đi.
    scrollPositions.set(new URL(event.oldURL).hash, window.scrollY)
    onChange()
  }
  window.addEventListener('hashchange', handler)
  return () => window.removeEventListener('hashchange', handler)
}

export function useHash(): string {
  return useSyncExternalStore(subscribe, () => window.location.hash)
}

let followedLink = true

export function markLinkNavigation() {
  followedLink = true
}

export function consumeNavigation(hash: string): { restoreTo: number | null } {
  const restoreTo = followedLink ? null : (scrollPositions.get(hash) ?? null)
  followedLink = false
  return { restoreTo }
}

export function scrollToAnchor(anchor: string, smooth: boolean) {
  const target = document.getElementById(anchor)
  if (!target) return false
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  target.scrollIntoView({ behavior: smooth && !reduce ? 'smooth' : 'instant', block: 'start' })
  return true
}
