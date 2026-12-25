import type { ReactNode } from 'react'

/** Khung chung. Hình là minh họa cho phần chú thích ngay dưới nên trình đọc màn hình bỏ qua. */
export function Svg({ height, children }: { height: number; children: ReactNode }) {
  return (
    <svg viewBox={`0 0 480 ${height}`} aria-hidden="true">
      {children}
    </svg>
  )
}

interface MarkerProps {
  n: number
  x: number
  y: number
  /** Điểm trên bộ phận mà số này chỉ tới. */
  to: [number, number]
}

export function Marker({ n, x, y, to }: MarkerProps) {
  return (
    <g>
      <path className="f-leader" d={`M${x} ${y}L${to[0]} ${to[1]}`} />
      <circle className="f-marker" cx={x} cy={y} r="12" />
      <text className="f-marker-text" x={x} y={y + 5}>
        {n}
      </text>
    </g>
  )
}

export function Label({
  x,
  y,
  children,
  anchor = 'middle',
  tone = 'ink',
}: {
  x: number
  y: number
  children: ReactNode
  anchor?: 'start' | 'middle' | 'end'
  tone?: 'ink' | 'muted' | 'accent'
}) {
  return (
    <text className={`f-text f-text-${tone}`} x={x} y={y} textAnchor={anchor}>
      {children}
    </text>
  )
}

/** Người đứng, (x, y) là vị trí bàn chân, `h` là chiều cao. */
export function Person({ x, y, h, className = 'f-solid' }: { x: number; y: number; h: number; className?: string }) {
  const head = h * 0.13
  return (
    <g className={className}>
      <circle cx={x} cy={y - h + head} r={head} />
      <path
        d={`M${x - h * 0.17} ${y}V${y - h * 0.55}a${h * 0.17} ${h * 0.15} 0 0 1 ${h * 0.34} 0V${y}Z`}
      />
    </g>
  )
}

export function Tree({ x, y, h }: { x: number; y: number; h: number }) {
  return (
    <g className="f-mid">
      <rect x={x - h * 0.035} y={y - h * 0.4} width={h * 0.07} height={h * 0.4} />
      <ellipse cx={x} cy={y - h * 0.65} rx={h * 0.24} ry={h * 0.35} />
    </g>
  )
}

/** Máy ảnh nhìn ngang, ống kính hướng sang phải, tâm thân máy ở (x, y). */
export function SideCamera({ x, y }: { x: number; y: number }) {
  return (
    <g className="f-solid">
      <rect x={x - 12} y={y - 14} width="24" height="28" rx="3" />
      <rect x={x - 8} y={y - 20} width="14" height="8" rx="2" />
      <rect x={x + 12} y={y - 9} width="20" height="18" rx="2" />
    </g>
  )
}
