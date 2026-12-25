import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { getTerm } from '../data/glossaryData.ts'
import { useMediaQuery } from '../hooks/useMediaQuery.ts'
import { TermPopover } from './TermPopover.tsx'
import { TermSheet } from './TermSheet.tsx'

interface OpenTerm {
  id: string
  anchor: HTMLElement
}

interface TermPanelApi {
  openTerm: (id: string, anchor: HTMLElement) => void
  isOpenFrom: (id: string) => boolean
}

const TermPanelContext = createContext<TermPanelApi | null>(null)

export function useTermPanel(): TermPanelApi {
  const api = useContext(TermPanelContext)
  if (!api) throw new Error('useTermPanel phải nằm trong TermProvider')
  return api
}

/** Giữ một định nghĩa đang mở duy nhất: popover trên màn hình rộng, bottom sheet trên điện thoại. */
export function TermProvider({ routeKey, children }: { routeKey: string; children: ReactNode }) {
  const [open, setOpen] = useState<OpenTerm | null>(null)
  const isMobile = useMediaQuery('(max-width: 767px)')

  const close = useCallback(() => setOpen(null), [])
  const showRelated = useCallback((id: string) => setOpen((prev) => prev && { ...prev, id }), [])
  const openTerm = useCallback(
    (id: string, anchor: HTMLElement) =>
      setOpen((prev) => (prev?.anchor === anchor ? null : { id, anchor })),
    [],
  )

  useEffect(close, [routeKey, close])

  const api = useMemo<TermPanelApi>(
    () => ({ openTerm, isOpenFrom: (id) => open?.anchor.dataset.term === id }),
    [openTerm, open],
  )

  const term = open && getTerm(open.id)

  return (
    <TermPanelContext.Provider value={api}>
      {children}
      {open && term && isMobile && <TermSheet term={term} onShowRelated={showRelated} onClose={close} />}
      {open && term && !isMobile && (
        <TermPopover term={term} anchor={open.anchor} onShowRelated={showRelated} onClose={close} />
      )}
    </TermPanelContext.Provider>
  )
}
