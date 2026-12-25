import { useTheme } from '../hooks/useTheme.ts'
import { Icon } from './Icon.tsx'
import { Link } from './Link.tsx'

const isMac = /Mac|iPhone|iPad/.test(navigator.userAgent)

export function Header({ onOpenSearch, onOpenNav }: { onOpenSearch: () => void; onOpenNav: () => void }) {
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="header">
      <div className="header-inner">
        <button type="button" className="icon-button nav-toggle" onClick={onOpenNav} aria-label="Mở mục lục">
          <Icon name="menu" />
        </button>
        <Link to="" className="brand">
          <img src="./favicon.svg" alt="" width="26" height="26" />
          <span>
            Kiss X6i <span className="brand-suffix">sổ tay chụp ảnh</span>
          </span>
        </Link>
        <button type="button" className="search-trigger" onClick={onOpenSearch} aria-label="Tìm bài viết và thuật ngữ">
          <Icon name="search" size={18} />
          <span className="search-trigger-text">Tìm bài viết, thuật ngữ</span>
          <kbd>{isMac ? '⌘ K' : 'Ctrl K'}</kbd>
        </button>
        <button
          type="button"
          className="icon-button"
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? 'Chuyển sang nền sáng' : 'Chuyển sang nền tối'}
        >
          <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
        </button>
      </div>
    </header>
  )
}
