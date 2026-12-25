import { Label, Svg } from './parts.tsx'

const meterRows = [
  { value: -1, label: 'Thiếu sáng 1 EV' },
  { value: 0, label: 'Chuẩn' },
  { value: 1, label: 'Dư sáng 1 EV' },
]

export function Meter() {
  const UNIT = 42
  const CENTER = 150
  return (
    <Svg height={216}>
      {meterRows.map(({ value, label }, row) => {
        const y = 34 + row * 70
        return (
          <g key={value}>
            {Array.from({ length: 19 }, (_, i) => {
              const step = i - 9
              const major = step % 3 === 0
              const x = CENTER + (step * UNIT) / 3
              return <path key={i} className={major ? 'f-line f-thick' : 'f-line'} d={`M${x} ${y}v${major ? 11 : 6}`} />
            })}
            {[-3, -2, -1, 0, 1, 2, 3].map((n) => (
              <text key={n} className="f-num f-num-small" x={CENTER + n * UNIT} y={y - 7}>
                {n === -3 ? '-3' : n === 3 ? '+3' : Math.abs(n)}
              </text>
            ))}
            <path className="f-accent" d={`M${CENTER + value * UNIT} ${y + 14}l7 14h-14Z`} />
            <Label x={312} y={y + 14} anchor="start" tone={value === 0 ? 'ink' : 'muted'}>{label}</Label>
          </g>
        )
      })}
    </Svg>
  )
}

export function Triangle() {
  return (
    <Svg height={300}>
      <path className="f-soft f-thick" d="M240 74 124 228h232Z" />
      <Label x={240} y={180}>Độ sáng</Label>
      <Label x={240} y={200}>của ảnh</Label>
      <Label x={240} y={34}>Khẩu độ</Label>
      <Label x={240} y={55} tone="muted">Phông mờ hay nét</Label>
      <Label x={112} y={256}>Tốc độ</Label>
      <Label x={112} y={277} tone="muted">Đứng hình hay nhòe</Label>
      <Label x={368} y={256}>ISO</Label>
      <Label x={368} y={277} tone="muted">Ảnh sạch hay rỗ</Label>
    </Svg>
  )
}

function Iris({ x, f }: { x: number; f: number }) {
  const y = 58
  const outer = 40
  const hole = (33 * 3.5) / f
  const vertex = (i: number, r: number, turn = 0) => {
    const angle = (i * Math.PI) / 3 + turn
    return `${x + r * Math.cos(angle)} ${y + r * Math.sin(angle)}`
  }
  const sides = [0, 1, 2, 3, 4, 5]
  return (
    <g>
      <circle className="f-mid" cx={x} cy={y} r={outer} />
      <path className="f-blade" d={sides.map((i) => `M${vertex(i, hole)}L${vertex(i, outer, 0.75)}`).join('')} />
      <path className="f-hole" d={`M${sides.map((i) => vertex(i, hole)).join('L')}Z`} />
      <text className="f-num f-num-large" x={x} y={126}>{`F${f}`}</text>
    </g>
  )
}

export function Aperture() {
  return (
    <Svg height={164}>
      {[3.5, 4.5, 5.6, 8, 11].map((f, i) => (
        <Iris key={f} x={48 + i * 96} f={f} />
      ))}
      <Label x={8} y={156} anchor="start" tone="muted">Lỗ to, nhiều sáng</Label>
      <Label x={472} y={156} anchor="end" tone="muted">Lỗ nhỏ, ít sáng</Label>
    </Svg>
  )
}

const shutterSteps = [
  { label: '1s', trail: 48 },
  { label: '1/15', trail: 34 },
  { label: '1/60', trail: 20 },
  { label: '1/100', trail: 12 },
  { label: '1/250', trail: 5 },
  { label: '1/1000', trail: 0 },
]

export function ShutterScale() {
  return (
    <Svg height={136}>
      {shutterSteps.map(({ label, trail }, i) => {
        const x = 40 + i * 80
        const ghosts = trail === 0 ? 1 : 9
        return (
          <g key={label}>
            <rect className="f-panel" x={x - 36} y="8" width="72" height="68" rx="4" />
            {Array.from({ length: ghosts }, (_, g) => {
              const offset = ghosts === 1 ? 0 : (g / (ghosts - 1) - 0.5) * trail
              return (
                <circle key={g} className="f-accent" cx={x + offset} cy={42 - offset * 0.3} r="11" opacity={ghosts === 1 ? 1 : 0.1 + 0.9 / (1 + trail / 4)} />
              )
            })}
            <text className="f-num" x={x} y={98}>{label}</text>
          </g>
        )
      })}
      <Label x={4} y={127} anchor="start" tone="muted">Chậm: sáng, dễ nhòe</Label>
      <Label x={476} y={127} anchor="end" tone="muted">Nhanh: tối, đứng hình</Label>
    </Svg>
  )
}

/** Dãy số giả ngẫu nhiên cố định, để chấm nhiễu luôn nằm yên giữa các lần vẽ. */
function scatter(count: number, seed: number): [number, number][] {
  let state = seed
  const next = () => {
    state = (state * 16807) % 2147483647
    return state / 2147483647
  }
  return Array.from({ length: count }, () => [next(), next()])
}

const isoZones = [
  { iso: '100 – 800', label: 'An toàn', dots: scatter(14, 7) },
  { iso: '1600', label: 'Chấp nhận được', dots: scatter(110, 21) },
  { iso: '3200 – 6400', label: 'Rỗ rõ', dots: scatter(420, 99) },
]

export function IsoScale() {
  return (
    <Svg height={180}>
      {isoZones.map(({ iso, label, dots }, i) => {
        const x = 6 + i * 160
        return (
          <g key={iso}>
            <rect className="f-panel" x={x} y="6" width="148" height="112" rx="4" />
            <path className="f-mid" d={`M${x + 44} 48h50v42q0 14-14 14h-22q-14 0-14-14Z`} />
            <path className="f-line f-thick f-cup" d={`M${x + 94} 56h6q12 0 12 13t-12 13h-6`} />
            {dots.map(([dx, dy], d) => (
              <circle key={d} className={d % 3 === 0 ? 'f-grain-light' : 'f-grain'} cx={x + 3 + dx * 142} cy={9 + dy * 106} r="1.3" />
            ))}
            <text className="f-num" x={x + 74} y={144}>{iso}</text>
            <Label x={x + 74} y={167} tone="muted">{label}</Label>
          </g>
        )
      })}
    </Svg>
  )
}
