import { useScrollSpy } from '../hooks/useScrollSpy.ts'
import { Link } from './Link.tsx'

export interface TocItem {
  id: string
  title: string
}

interface TocProps {
  slug: string
  items: TocItem[]
}

export function Toc({ slug, items }: TocProps) {
  const active = useScrollSpy(items.map((item) => item.id))

  return (
    <aside className="toc">
      <nav aria-labelledby="toc-title">
        <h2 id="toc-title">Trong trang này</h2>
        <ul>
          {items.map((item) => (
            <li key={item.id}>
              <Link to={`${slug}/${item.id}`} aria-current={item.id === active ? 'location' : undefined}>
                {item.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  )
}

/** Bản gập gọn đặt đầu bài, chỉ hiện khi màn hình không đủ chỗ cho cột phải. */
export function InlineToc({ slug, items }: TocProps) {
  return (
    <details className="inline-toc">
      <summary>Trong trang này</summary>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <Link to={`${slug}/${item.id}`}>{item.title}</Link>
          </li>
        ))}
      </ul>
    </details>
  )
}
