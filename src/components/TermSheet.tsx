import type { GlossaryTerm } from '../data/types.ts'
import { Modal } from './Modal.tsx'
import { TermDetails } from './TermDetails.tsx'

interface TermSheetProps {
  term: GlossaryTerm
  onShowRelated: (id: string) => void
  onClose: () => void
}

export function TermSheet({ term, onShowRelated, onClose }: TermSheetProps) {
  return (
    <Modal className="term-sheet" labelledBy="term-sheet-title" onClose={onClose}>
      <TermDetails term={term} titleId="term-sheet-title" onShowRelated={onShowRelated} onClose={onClose} />
      <button type="button" className="sheet-close" onClick={onClose}>
        Đóng
      </button>
    </Modal>
  )
}
