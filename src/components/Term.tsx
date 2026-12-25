import type { ReactNode } from 'react'
import { useTermPanel } from './TermProvider.tsx'

/** Thuật ngữ gạch chân nét đứt trong bài, bấm để xem định nghĩa. */
export function Term({ id, children }: { id: string; children: ReactNode }) {
  const { openTerm, isOpenFrom } = useTermPanel()

  return (
    <button
      type="button"
      className="term"
      data-term={id}
      aria-haspopup="dialog"
      onClick={(event) => openTerm(id, event.currentTarget)}
      data-open={isOpenFrom(id) || undefined}
    >
      {children}
    </button>
  )
}
