import { chapters, glossaryPage } from '../data/docsData.ts'
import { Link } from './Link.tsx'

export function SidebarNav({ currentSlug }: { currentSlug: string }) {
  const current = (slug: string) => (slug === currentSlug ? 'page' : undefined)

  return (
    <nav className="side-nav" aria-label="Mục lục tài liệu">
      <Link to="" className="side-link side-top" aria-current={current('')}>
        Bắt đầu từ đây
      </Link>
      {chapters.map((chapter) => (
        <section key={chapter.number}>
          <h2>
            <span className="chapter-number">{chapter.number} </span>
            {chapter.title}
          </h2>
          <ul>
            {chapter.lessons.map((lesson) => (
              <li key={lesson.slug}>
                <Link to={lesson.slug} className="side-link" aria-current={current(lesson.slug)}>
                  {lesson.navTitle}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <section>
        <h2>
          <span className="chapter-number">{glossaryPage.number} </span>
          {glossaryPage.title}
        </h2>
        <ul>
          <li>
            <Link to={glossaryPage.slug} className="side-link" aria-current={current(glossaryPage.slug)}>
              Tra cứu nhanh
            </Link>
          </li>
        </ul>
      </section>
    </nav>
  )
}
