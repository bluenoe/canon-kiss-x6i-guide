import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import type { GlossaryTerm } from '../data/types.ts'
import { TermDetails } from './TermDetails.tsx'

const GAP = 8
const EDGE = 16
const HEADER_HEIGHT = 60

interface TermPopoverProps {
  term: GlossaryTerm
  anchor: HTMLElement
  onShowRelated: (id: string) => void
  onClose: () => void
}

export function TermPopover({ term, anchor, onShowRelated, onClose }: TermPopoverProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState<{ top: number; left: number } | null>(null)

  // Đặt theo tọa độ trang để popover cuộn cùng nội dung.
  useLayoutEffect(() => {
    const place = () => {
      const panel = ref.current
      if (!panel) return
      const word = anchor.getBoundingClientRect()
      const { offsetWidth: width, offsetHeight: height } = panel
      const spaceBelow = window.innerHeight - word.bottom - GAP - EDGE
      const spaceAbove = word.top - HEADER_HEIGHT - GAP
      const above = height > spaceBelow && spaceAbove > spaceBelow
      const top = above ? Math.max(word.top - GAP - height, HEADER_HEIGHT + GAP) : word.bottom + GAP
      const maxLeft = document.documentElement.clientWidth - width - EDGE
      setPosition({
        top: top + window.scrollY,
        left: Math.max(EDGE, Math.min(word.left, maxLeft)) + window.scrollX,
      })
    }
    place()
    window.addEventListener('resize', place)
    return () => window.removeEventListener('resize', place)
  }, [anchor, term])

  useEffect(() => {
    ref.current?.focus({ preventScroll: true })
  }, [anchor])

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Element
      // Bấm vào thuật ngữ khác thì để chính nó mở, không đóng trước.
      if (!ref.current?.contains(target) && !target.closest('[data-term]')) onClose()
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      onClose()
      anchor.focus({ preventScroll: true })
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [anchor, onClose])

  return createPortal(
    <div
      ref={ref}
      className="term-popover"
      role="dialog"
      aria-labelledby="term-popover-title"
      tabIndex={-1}
      style={position ?? { visibility: 'hidden', top: 0, left: 0 }}
    >
      <TermDetails
        term={term}
        titleId="term-popover-title"
        onShowRelated={onShowRelated}
        onClose={() => {
          onClose()
          anchor.focus({ preventScroll: true })
        }}
      />
    </div>,
    document.body,
  )
}
