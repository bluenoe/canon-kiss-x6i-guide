import { readingOrder } from '../data/docsData.ts'
import { Icon } from './Icon.tsx'
import { Link } from './Link.tsx'

export function Pager({ slug }: { slug: string }) {
  const index = readingOrder.findIndex((page) => page.slug === slug)
  const previous = readingOrder[index - 1]
  const next = readingOrder[index + 1]

  return (
    <nav className="pager" aria-label="Chuyển bài">
      {previous && (
        <Link to={previous.slug} className="pager-prev" rel="prev">
          <Icon name="left" />
          <span>
            <small>Bài trước</small>
            {previous.title}
          </span>
        </Link>
      )}
      {next && (
        <Link to={next.slug} className="pager-next" rel="next">
          <span>
            <small>Bài tiếp theo</small>
            {next.title}
          </span>
          <Icon name="right" />
        </Link>
      )}
    </nav>
  )
}
