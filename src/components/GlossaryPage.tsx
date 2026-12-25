import { useDeferredValue, useState } from 'react'
import { glossaryPage } from '../data/docsData.ts'
import { getTerm, glossaryCategories } from '../data/glossaryData.ts'
import type { GlossaryCategory, GlossaryTerm } from '../data/types.ts'
import { filterTerms } from '../lib/search.ts'
import { Icon } from './Icon.tsx'
import { Link } from './Link.tsx'
import { Pager } from './Pager.tsx'
import { TermFacts } from './TermDetails.tsx'
import { Toc } from './Toc.tsx'

const categories = Object.entries(glossaryCategories) as [GlossaryCategory, string][]

function GlossaryEntry({ term, highlighted }: { term: GlossaryTerm; highlighted: boolean }) {
  return (
    <article id={term.id} className="glossary-entry" data-highlighted={highlighted || undefined}>
      <header>
        <h3>{term.vi}</h3>
        <p lang="en">{term.en}</p>
        {term.onCamera && (
          <p className="on-camera">
            Trên máy: <code>{term.onCamera}</code>
          </p>
        )}
      </header>
      <div>
        <TermFacts term={term} />
        <p className="see-also">
          Xem thêm:{' '}
          {term.related.map((id, index) => (
            <span key={id}>
              {index > 0 && ', '}
              <Link to={`${glossaryPage.slug}/${id}`}>{getTerm(id)?.vi}</Link>
            </span>
          ))}
        </p>
      </div>
    </article>
  )
}

export function GlossaryPage({ highlightedId }: { highlightedId: string }) {
  const [query, setQuery] = useState('')
  const deferredQuery = useDeferredValue(query)
  const matches = filterTerms(deferredQuery)
  const groups = categories
    .map(([id, label]) => ({ id: `nhom-${id}`, title: label, terms: matches.filter((t) => t.category === id) }))
    .filter((group) => group.terms.length > 0)

  return (
    <>
      <div className="content">
        <header className="page-head">
          <p className="breadcrumb">Chương {glossaryPage.number}</p>
          <h1>{glossaryPage.title}</h1>
          <p className="lead">
            Gõ chữ bạn thấy trên màn hình máy hoặc nghe người khác nói. Không cần gõ dấu.
          </p>
        </header>

        <div className="glossary-search">
          <Icon name="search" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Ví dụ: Av, xoa phong, noise"
            aria-label="Lọc thuật ngữ"
            autoComplete="off"
            spellCheck={false}
          />
          <span role="status">{matches.length} thuật ngữ</span>
        </div>

        {groups.map((group) => (
          <section key={group.id} className="glossary-group">
            <h2 id={group.id}>{group.title}</h2>
            {group.terms.map((term) => (
              <GlossaryEntry key={term.id} term={term} highlighted={term.id === highlightedId} />
            ))}
          </section>
        ))}

        {groups.length === 0 && (
          <div className="empty">
            <p>Không có thuật ngữ nào khớp với “{query}”.</p>
            <button type="button" className="button" onClick={() => setQuery('')}>Xóa ô lọc</button>
          </div>
        )}

        <Pager slug={glossaryPage.slug} />
      </div>
      <Toc slug={glossaryPage.slug} items={groups} />
    </>
  )
}
