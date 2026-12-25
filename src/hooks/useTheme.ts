import { useEffect, useState } from 'react'

export type Theme = 'light' | 'dark'

// Trùng với đoạn script trong index.html, nơi đặt giao diện trước khi vẽ trang.
const STORAGE_KEY = 'kiss-x6i-theme'

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light',
  )

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem(STORAGE_KEY, theme)
    } catch {
      // Chế độ riêng tư có thể chặn localStorage, khi đó chỉ mất việc ghi nhớ.
    }
  }, [theme])

  return { theme, toggleTheme: () => setTheme((t) => (t === 'dark' ? 'light' : 'dark')) }
}
