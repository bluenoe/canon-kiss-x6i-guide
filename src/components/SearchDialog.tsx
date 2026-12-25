import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { markLinkNavigation, toHref } from '../lib/router.ts'
import { search, type SearchResult } from '../lib/search.ts'
import { Icon } from './Icon.tsx'
import { Link } from './Link.tsx'
import { Modal } from './Modal.tsx'

const groupLabels: Record<SearchResult['kind'], string> = { term: 'Thuật ngữ', lesson: 'Bài viết' }
const suggestions = ['xóa phông', 'ISO', 'Av +/-', 'rung tay', 'flash cóc']

function SearchPanel({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const listRef = useRef<HTMLDivElement>(null)
  const results = useMemo(() => search(query), [query])

  const updateQuery = (value: string) => {
    setQuery(value)
    setActiveIndex(0)
  }

  useEffect(() => {
    listRef.current?.querySelector('[data-active]')?.scrollIntoView({ block: 'nearest' })
  }, [activeIndex])

  const onKeyDown = (event: KeyboardEvent) => {
    if (results.length === 0) return
    if (event.key === 'ArrowDown') setActiveIndex((i) => (i + 1) % results.length)
    else if (event.key === 'ArrowUp') setActiveIndex((i) => (i - 1 + results.length) % results.length)
    else if (event.key === 'Enter' && !event.nativeEvent.isComposing) {
      markLinkNavigation()
      window.location.hash = toHref(results[activeIndex].path)
      onClose()
    } else return
    event.preventDefault()
  }

  return (
    <>
      <div className="search-field">
        <Icon name="search" />
        <input
          autoFocus
          type="text"
          role="combobox"
          aria-expanded={results.length > 0}
          aria-controls="search-results"
          aria-activedescendant={results.length > 0 ? `search-result-${activeIndex}` : undefined}
          aria-label="Tìm bài viết và thuật ngữ"
          placeholder="Tìm bài viết, thuật ngữ"
          autoComplete="off"
          spellCheck={false}
          value={query}
          onChange={(event) => updateQuery(event.target.value)}
          onKeyDown={onKeyDown}
        />
        <button type="button" className="icon-button" onClick={onClose} aria-label="Đóng tìm kiếm">
          <Icon name="close" />
        </button>
      </div>

      <div className="search-results" id="search-results" role="listbox" aria-label="Kết quả tìm kiếm" ref={listRef}>
        {results.map((result, index) => (
          <div key={result.key} role="presentation">
            {result.kind !== results[index - 1]?.kind && (
              <p className="search-group" role="presentation">{groupLabels[result.kind]}</p>
            )}
            <Link
              to={result.path}
              id={`search-result-${index}`}
              role="option"
              aria-selected={index === activeIndex}
              data-active={index === activeIndex || undefined}
              tabIndex={-1}
              className="search-result"
              onClick={onClose}
              onPointerMove={() => setActiveIndex(index)}
            >
              <span className="search-result-title">
                {result.title} <small>{result.context}</small>
              </span>
              <span className="search-result-snippet">{result.snippet}</span>
            </Link>
          </div>
        ))}
      </div>

      {query.trim() !== '' && results.length === 0 && (
        <p className="search-message" role="status">Không có kết quả cho “{query}”. Thử từ ngắn hơn, có dấu hay không dấu đều được.</p>
      )}
      {query.trim() === '' && (
        <div className="search-message">
          <p>Thử tìm:</p>
          <div className="search-suggestions">
            {suggestions.map((text) => (
              <button type="button" key={text} onClick={() => updateQuery(text)}>{text}</button>
            ))}
          </div>
        </div>
      )}
    </>
  )
}

export function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null
  return (
    <Modal className="search-dialog" label="Tìm kiếm" onClose={onClose}>
      <SearchPanel onClose={onClose} />
    </Modal>
  )
}
