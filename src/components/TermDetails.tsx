import { getTerm } from '../data/glossaryData.ts'
import type { GlossaryTerm } from '../data/types.ts'
import { Icon } from './Icon.tsx'
import { RichText } from './RichText.tsx'

export function TermFacts({ term }: { term: GlossaryTerm }) {
  return (
    <>
      <p className="term-definition">
        <RichText text={term.definition} />
      </p>
      <dl className="term-facts">
        {term.impacts.map((impact) => (
          <div key={impact.aspect}>
            <dt>{impact.aspect}</dt>
            <dd>
              <RichText text={impact.text} />
            </dd>
          </div>
        ))}
        <div>
          <dt>Ví dụ</dt>
          <dd>
            <RichText text={term.example} />
          </dd>
        </div>
      </dl>
    </>
  )
}

interface TermDetailsProps {
  term: GlossaryTerm
  titleId: string
  onShowRelated: (id: string) => void
  onClose: () => void
}

/** Phần ruột dùng chung cho popover và bottom sheet. */
export function TermDetails({ term, titleId, onShowRelated, onClose }: TermDetailsProps) {
  return (
    <>
      <header className="term-head">
        <div>
          <h2 id={titleId}>{term.vi}</h2>
          <p lang="en">{term.en}</p>
        </div>
        <button type="button" className="icon-button" onClick={onClose} aria-label="Đóng định nghĩa">
          <Icon name="close" />
        </button>
      </header>
      <div className="term-body" key={term.id}>
        <TermFacts term={term} />
        <div className="term-related">
          <span>Liên quan</span>
          {term.related.map((id) => (
            <button type="button" key={id} onClick={() => onShowRelated(id)}>
              {getTerm(id)?.vi}
            </button>
          ))}
        </div>
      </div>
    </>
  )
}
