import { Label, Marker, Svg } from './parts.tsx'

const ribs = (from: number, to: number, step: number) =>
  Array.from({ length: Math.floor((to - from) / step) + 1 }, (_, i) => from + i * step)

export function CameraTop() {
  return (
    <Svg height={270}>
      <rect className="f-soft" x="172" y="14" width="116" height="104" rx="8" />
      <path className="f-line" d="M172 34h116M172 48h116M172 88h116" />
      <path
        className="f-body"
        d="M44 130q0-14 14-14h270q10 0 14-10l8-20q5-14 20-14h36q22 0 22 22v110q0 22-22 22H66q-22 0-22-22Z"
      />
      <path className="f-soft" d="M184 104h92l14 104H170Z" />
      <rect className="f-line" x="206" y="150" width="48" height="40" rx="3" />
      <path className="f-line" d="M214 150v40M246 150v40" />
      <circle className="f-soft" cx="322" cy="172" r="29" />
      <circle className="f-line" cx="322" cy="172" r="19" />
      <text className="f-num" x="322" y="177">Av</text>
      <path className="f-solid" d="M353 192l12 8-6 9-13-8Z" />
      <circle className="f-soft" cx="394" cy="94" r="13" />
      <rect className="f-soft" x="374" y="120" width="40" height="17" rx="4" />
      <path className="f-line" d={ribs(380, 408, 5.6).map((x) => `M${x} 120v17`).join('')} />
      <rect className="f-soft" x="379" y="150" width="30" height="16" rx="8" />
      <Marker n={1} x={458} y={74} to={[404, 91]} />
      <Marker n={2} x={458} y={128} to={[412, 128]} />
      <Marker n={3} x={458} y={172} to={[408, 159]} />
      <Marker n={4} x={300} y={252} to={[314, 196]} />
      <Marker n={5} x={372} y={252} to={[357, 203]} />
      <Marker n={6} x={120} y={252} to={[186, 180]} />
      <Label x={158} y={70} anchor="end" tone="muted">Ống kính</Label>
    </Svg>
  )
}

export function CameraBack() {
  return (
    <Svg height={320}>
      <path
        className="f-body"
        d="M28 92q0-20 20-20h100l16-28q5-8 14-8h92q9 0 14 8l16 28h134q20 0 20 20v194q0 20-20 20H48q-20 0-20-20Z"
      />
      <rect className="f-soft" x="186" y="52" width="76" height="38" rx="8" />
      <rect className="f-line" x="198" y="60" width="52" height="22" rx="3" />
      <rect className="f-soft" x="52" y="84" width="46" height="16" rx="8" />
      <rect className="f-soft" x="106" y="84" width="46" height="16" rx="8" />
      <rect className="f-screen" x="48" y="112" width="246" height="172" rx="6" />
      <g className="f-screen-text">
        <text x="66" y="146">Av</text>
        <text x="66" y="188">1/125</text>
        <text x="176" y="188">F5.6</text>
        <text x="176" y="146">ISO 400</text>
        <text className="f-screen-small" x="66" y="226">-3..2..1..0..1..2..+3</text>
        <text className="f-screen-small" x="66" y="262">ONE SHOT</text>
        <text className="f-screen-small" x="176" y="262">AWB</text>
      </g>
      <circle className="f-soft" cx="384" cy="96" r="9" />
      <circle className="f-soft" cx="424" cy="96" r="9" />
      <rect className="f-soft" x="312" y="140" width="46" height="20" rx="10" />
      <circle className="f-soft" cx="394" cy="150" r="11" />
      <circle className="f-soft" cx="368" cy="215" r="40" />
      <circle className="f-line" cx="368" cy="215" r="17" />
      <text className="f-num f-num-small" x="368" y="219">SET</text>
      <path className="f-solid" d="M368 180l5 7h-10ZM368 250l5-7h-10ZM333 215l7-5v10ZM403 215l-7-5v10Z" />
      <circle className="f-soft" cx="342" cy="280" r="9" />
      <circle className="f-soft" cx="392" cy="280" r="9" />
      <Marker n={1} x={335} y={116} to={[335, 144]} />
      <Marker n={2} x={434} y={150} to={[404, 150]} />
      <Marker n={3} x={436} y={232} to={[404, 222]} />
      <Marker n={4} x={440} y={42} to={[426, 90]} />
      <Marker n={5} x={384} y={42} to={[384, 90]} />
      <Marker n={6} x={102} y={42} to={[102, 90]} />
    </Svg>
  )
}

export function CameraSide() {
  return (
    <Svg height={280}>
      <path className="f-body" d="M322 84q0-10 10-10h78q14 0 14 14v136q0 14-14 14h-78q-10 0-10-10Z" />
      <path className="f-line" d="M352 74l-22-34M392 74l-30-40" />
      <rect className="f-soft" x="306" y="20" width="64" height="22" rx="4" />
      <path className="f-soft" d="M424 96h12v34h-12Z" />
      <rect className="f-soft" x="92" y="100" width="30" height="112" rx="4" />
      <path className="f-line" d={ribs(98, 116, 6).map((x) => `M${x} 100v112`).join('')} />
      <rect className="f-soft" x="122" y="96" width="24" height="120" />
      <rect className="f-soft" x="146" y="90" width="72" height="132" rx="4" />
      <path className="f-line" d={ribs(152, 212, 6).map((x) => `M${x} 90v132`).join('')} />
      <path className="f-soft" d="M218 94h96l8 6v112l-8 6h-96Z" />
      <g>
        <rect className="f-switch" x="232" y="122" width="76" height="22" rx="4" />
        <rect className="f-accent" x="234" y="124" width="36" height="18" rx="3" />
        <text className="f-num f-num-small f-on-accent" x="252" y="138">AF</text>
        <text className="f-num f-num-small" x="289" y="138">MF</text>
        <rect className="f-switch" x="232" y="168" width="76" height="22" rx="4" />
        <rect className="f-accent" x="234" y="170" width="36" height="18" rx="3" />
        <text className="f-num f-num-small f-on-accent" x="252" y="184">ON</text>
        <text className="f-num f-num-small" x="289" y="184">OFF</text>
      </g>
      <circle className="f-soft" cx="350" cy="108" r="13" />
      <path className="f-solid" d="M353 99l-9 11h5l-2 8 9-11h-5Z" />
      <Marker n={1} x={452} y={56} to={[362, 104]} />
      <Marker n={2} x={262} y={60} to={[262, 122]} />
      <Marker n={3} x={270} y={254} to={[270, 190]} />
      <Marker n={4} x={182} y={254} to={[182, 214]} />
      <Marker n={5} x={106} y={254} to={[106, 206]} />
    </Svg>
  )
}

const dialPositions = [
  { label: 'M', angle: -40 },
  { label: 'Av', angle: 0 },
  { label: 'Tv', angle: 40 },
  { label: 'P', angle: 80 },
  { label: 'A+', angle: 125 },
  { label: 'flash', angle: 165 },
]
const otherPositions = [198, 220, 242, 264, 286]

const onCircle = (angle: number, radius: number): [number, number] => {
  const rad = ((angle - 90) * Math.PI) / 180
  return [170 + radius * Math.cos(rad), 142 + radius * Math.sin(rad)]
}

const arc = (from: number, to: number, radius: number) => {
  const [x1, y1] = onCircle(from, radius)
  const [x2, y2] = onCircle(to, radius)
  return `M${x1} ${y1}A${radius} ${radius} 0 0 1 ${x2} ${y2}`
}

export function ModeDial() {
  return (
    <Svg height={270}>
      <circle className="f-soft" cx="170" cy="142" r="104" />
      <circle className="f-line" cx="170" cy="142" r="44" />
      <path className="f-zone f-zone-you" d={arc(-58, 98, 114)} />
      <path className="f-zone f-zone-auto" d={arc(106, 184, 114)} />
      <path className="f-solid" d="M170 38l-7-14h14Z" />
      {dialPositions.map(({ label, angle }) => {
        const [x, y] = onCircle(angle, 74)
        return label === 'flash' ? (
          <g key={label} transform={`translate(${x} ${y})`}>
            <path className="f-solid" d="M3-13l-11 14h6l-3 11 12-15h-6Z" />
            <path className="f-line f-thick" d="M-13-11l26 24" />
          </g>
        ) : (
          <text key={label} className={`f-num f-num-large${label === 'Av' ? ' f-num-accent' : ''}`} x={x} y={y + 7}>
            {label}
          </text>
        )
      })}
      {otherPositions.map((angle) => {
        const [x, y] = onCircle(angle, 74)
        return <circle key={angle} className="f-dim" cx={x} cy={y} r="5" />
      })}
      <path className="f-key f-key-you" d="M322 86h22" />
      <Label x={352} y={91} anchor="start">Bạn chỉnh</Label>
      <path className="f-key f-key-auto" d="M322 122h22" />
      <Label x={352} y={127} anchor="start">Máy lo hết</Label>
      <circle className="f-dim" cx="333" cy="158" r="5" />
      <Label x={352} y={163} anchor="start" tone="muted">Chế độ cảnh</Label>
    </Svg>
  )
}
