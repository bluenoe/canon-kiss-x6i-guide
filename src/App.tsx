import { useCallback, useEffect, useLayoutEffect, useState } from 'react'
import { GlossaryPage } from './components/GlossaryPage.tsx'
import { Header } from './components/Header.tsx'
import { HomePage } from './components/HomePage.tsx'
import { LessonPage } from './components/LessonPage.tsx'
import { NavDrawer } from './components/NavDrawer.tsx'
import { NotFoundPage } from './components/NotFoundPage.tsx'
import { SearchDialog } from './components/SearchDialog.tsx'
import { SidebarNav } from './components/SidebarNav.tsx'
import { TermProvider } from './components/TermProvider.tsx'
import { getLesson, glossaryPage } from './data/docsData.ts'
import { getTerm } from './data/glossaryData.ts'
import { consumeNavigation, parseHash, scrollToAnchor, useHash } from './lib/router.ts'

const SITE_NAME = 'Học chụp ảnh với Canon Kiss X6i'

// Trang tự khôi phục vị trí cuộn (xem lib/router.ts), tránh trình duyệt cuộn chồng lên.
window.history.scrollRestoration = 'manual'

function pageTitle(slug: string): string {
  if (slug === '') return SITE_NAME
  if (slug === glossaryPage.slug) return `${glossaryPage.title} | ${SITE_NAME}`
  return `${getLesson(slug)?.lesson.title ?? 'Không tìm thấy trang'} | ${SITE_NAME}`
}

function Page({ slug, anchor }: { slug: string; anchor: string }) {
  if (slug === '') return <HomePage />
  if (slug === glossaryPage.slug) {
    // Đổi key khi mở thẳng một thuật ngữ để ô lọc cũ không che mất mục cần xem.
    return <GlossaryPage key={getTerm(anchor)?.id ?? 'all'} highlightedId={anchor} />
  }
  const entry = getLesson(slug)
  return entry ? <LessonPage entry={entry} /> : <NotFoundPage />
}

export function App() {
  const hash = useHash()
  const { slug, anchor } = parseHash(hash)
  const [searchOpen, setSearchOpen] = useState(false)
  const [navOpen, setNavOpen] = useState(false)
  const [shownSlug, setShownSlug] = useState<string | null>(null)

  const openSearch = useCallback(() => setSearchOpen(true), [])
  const closeSearch = useCallback(() => setSearchOpen(false), [])
  const closeNav = useCallback(() => setNavOpen(false), [])

  useEffect(() => {
    document.title = pageTitle(slug)
  }, [slug])

  useLayoutEffect(() => {
    setNavOpen(false)
    setSearchOpen(false)
    const { restoreTo } = consumeNavigation(hash)
    if (restoreTo !== null) {
      window.scrollTo({ top: restoreTo, behavior: 'instant' })
    } else if (!anchor || !scrollToAnchor(anchor, shownSlug === slug)) {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    setShownSlug(slug)
    // Chỉ chạy khi địa chỉ đổi, `shownSlug` là trang ngay trước đó.
  }, [hash])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const typing = event.target instanceof Element && event.target.closest('input, textarea, select')
      const isShortcut = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k'
      if (isShortcut || (event.key === '/' && !typing)) {
        event.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <TermProvider routeKey={hash}>
      <a className="skip-link" href="#noi-dung" onClick={(e) => {
        e.preventDefault()
        document.getElementById('noi-dung')?.focus()
      }}>
        Tới nội dung chính
      </a>
      <Header onOpenSearch={openSearch} onOpenNav={() => setNavOpen(true)} />
      <div className="shell">
        <aside className="sidebar">
          <SidebarNav currentSlug={slug} />
        </aside>
        <main id="noi-dung" className="main" tabIndex={-1}>
          <div className="page" key={slug}>
            <Page slug={slug} anchor={anchor} />
          </div>
        </main>
      </div>
      <NavDrawer open={navOpen} onClose={closeNav}>
        <SidebarNav currentSlug={slug} />
      </NavDrawer>
      <SearchDialog open={searchOpen} onClose={closeSearch} />
    </TermProvider>
  )
}
