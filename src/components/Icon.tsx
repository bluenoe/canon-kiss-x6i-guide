const paths = {
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm5 12 4.5 4.5',
  menu: 'M4 6.5h16M4 12h16M4 17.5h16',
  close: 'm6 6 12 12M18 6 6 18',
  sun: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4',
  moon: 'M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z',
  left: 'M15 5.5 8.5 12l6.5 6.5',
  right: 'M9 5.5 15.5 12 9 18.5',
  tip: 'M9 17.5h6M10 20.5h4M12 3.5a6 6 0 0 0-3.5 10.9c.6.5.9 1.1.9 1.8v1.3h5.2v-1.3c0-.7.3-1.3.9-1.8A6 6 0 0 0 12 3.5Z',
  warning: 'M12 4 2.8 19.5h18.4L12 4Zm0 6v4.5M12 16.9v.2',
  tradeoff: 'M12 4v16M7.5 20h9M5 7.5h14M5 7.5l-2.5 6h5L5 7.5Zm14 0-2.5 6h5l-2.5-6Z',
  remember: 'M6.5 4h11v16L12 16l-5.5 4V4Z',
} as const

export type IconName = keyof typeof paths

export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg
      className="icon"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  )
}
