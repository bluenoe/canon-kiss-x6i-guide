import { Label, Person, Svg, Tree } from './parts.tsx'

function Scene({ height }: { height: number }) {
  const ground = height * 0.74
  return (
    <g>
      <rect className="f-panel" width="480" height={height} />
      <circle className="f-dim" cx="392" cy="54" r="20" />
      <path className="f-dim" d={`M0 ${ground}L92 ${ground - 116}l66 72 60-92 104 116 62-60 96 80v14Z`} />
      <rect className="f-ground" y={ground} width="480" height={height - ground} />
      <Tree x={70} y={ground + 14} h={110} />
      <Tree x={404} y={ground + 10} h={92} />
      <Tree x={142} y={ground + 4} h={60} />
      <Person x={240} y={height * 0.86} h={134} />
    </g>
  )
}

const frames = [18, 24, 35, 55]

export function FocalLength() {
  const W = 480
  const H = 320
  return (
    <Svg height={H}>
      <Scene height={H} />
      {frames.map((mm) => {
        const scale = 18 / mm
        const x = (W - W * scale) / 2
        const y = (H - H * scale) / 2
        return (
          <g key={mm}>
            {mm !== 18 && <rect className="f-frame" x={x} y={y} width={W * scale} height={H * scale} />}
            <rect className="f-tag" x={x} y={y} width="50" height="22" />
            <text className="f-num f-num-small f-on-accent" x={x + 25} y={y + 16}>{`${mm}mm`}</text>
          </g>
        )
      })}
    </Svg>
  )
}

export function Crop() {
  const W = 480
  const H = 320
  const w = W / 1.6
  const h = H / 1.6
  return (
    <Svg height={H}>
      <Scene height={H} />
      <path
        className="f-shade"
        fillRule="evenodd"
        d={`M0 0h${W}v${H}H0ZM${(W - w) / 2} ${(H - h) / 2}v${h}h${w}v${-h}Z`}
      />
      <rect className="f-frame" x={(W - w) / 2} y={(H - h) / 2} width={w} height={h} />
      <rect className="f-tag" x={(W - w) / 2} y={(H - h) / 2} width="128" height="24" />
      <text className="f-num f-num-small f-on-accent" x={(W - w) / 2 + 64} y={(H - h) / 2 + 17}>Kiss X6i (APS-C)</text>
      <rect className="f-tag f-tag-neutral" width="88" height="24" />
      <text className="f-num f-num-small f-on-neutral" x="44" y="17">Full-frame</text>
    </Svg>
  )
}

const segments = [
  { from: 18, to: 24, range: '18–23', f: 3.5 },
  { from: 24, to: 29, range: '24–28', f: 4 },
  { from: 29, to: 39, range: '29–38', f: 4.5 },
  { from: 39, to: 47, range: '39–46', f: 5 },
  { from: 47, to: 55, range: '47–55', f: 5.6 },
]

export function VariableAperture() {
  const x = (mm: number) => 10 + ((mm - 18) / 37) * 460
  const BASE = 176
  return (
    <Svg height={226}>
      {segments.map(({ from, to, range, f }) => {
        const light = (3.5 / f) ** 2
        const height = light * 132
        const center = (x(from) + x(to)) / 2
        return (
          <g key={from}>
            <rect className="f-bar" x={x(from) + 1} y={BASE - height} width={x(to) - x(from) - 2} height={height} />
            <text className="f-num f-num-large" x={center} y={BASE - height - 9}>{`F${f}`}</text>
            <text className="f-num f-num-small" x={center} y={BASE + 18}>{range}</text>
          </g>
        )
      })}
      <path className="f-line" d={`M10 ${BASE}h460`} />
      <Label x={240} y={BASE + 42} tone="muted">Mức zoom (mm). Cột cao là nhiều ánh sáng.</Label>
    </Svg>
  )
}
