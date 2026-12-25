import type { AnchorHTMLAttributes, MouseEvent } from 'react'
import { markLinkNavigation, parseHash, scrollToAnchor, toHref } from '../lib/router.ts'

interface LinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  /** `slug` hoặc `slug/muc`. Chuỗi rỗng là trang bắt đầu. */
  to: string
}

export function Link({ to, onClick, ...rest }: LinkProps) {
  const href = toHref(to)

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event)
    if (event.ctrlKey || event.metaKey || event.shiftKey) return
    if (window.location.hash === href) {
      // Địa chỉ không đổi nên hashchange không chạy, phải tự cuộn lại tới mục.
      const { anchor } = parseHash(href)
      if (!anchor || !scrollToAnchor(anchor, true)) window.scrollTo({ top: 0 })
    } else {
      markLinkNavigation()
    }
  }

  return <a href={href} onClick={handleClick} {...rest} />
}
