import { Label, Person, SideCamera, Svg, Tree } from './parts.tsx'

const afPoints: [number, number][] = [
  [0, -68], [-76, -34], [76, -34], [-140, 0], [0, 0], [140, 0], [-76, 34], [76, 34], [0, 68],
]

export function AfPoints() {
  const cx = 240
  const cy = 150
  return (
    <Svg height={300}>
      <rect className="f-panel" x="4" y="4" width="472" height="292" rx="6" />
      <path className="f-mid" d="M206 296v-34q0-50 52-58h88q52 8 52 58v34Z" />
      <path className="f-mid" d="M284 176h36v40h-36Z" />
      <ellipse className="f-skin" cx="302" cy="128" rx="49" ry="60" />
      <path className="f-solid" d="M250 128q-6-72 52-72t52 72q-8-34-34-40-44 6-70 40Z" />
      <circle className="f-solid" cx="284" cy="122" r="4.5" />
      <circle className="f-solid" cx="320" cy="122" r="4.5" />
      <path className="f-line f-thick" d="M288 158q14 10 28 0" />
      {afPoints.map(([dx, dy]) => {
        const active = dx === 76 && dy === -34
        return (
          <rect
            key={`${dx},${dy}`}
            className={active ? 'f-af f-af-active' : 'f-af'}
            x={cx + dx - 9}
            y={cy + dy - 9 + (active ? 6 : 0)}
            width="18"
            height="18"
          />
        )
      })}
    </Svg>
  )
}

function Distance({ from, to, y, children }: { from: number; to: number; y: number; children: string }) {
  return (
    <g>
      <path className="f-line f-thick" d={`M${from} ${y}H${to}M${from} ${y - 6}v12M${to} ${y - 6}v12`} />
      <Label x={(from + to) / 2} y={y + 24}>{children}</Label>
    </g>
  )
}

export function PortraitDistance() {
  return (
    <Svg height={226}>
      <path className="f-line" d="M8 158h464" />
      <Person x={42} y={158} h={104} className="f-mid" />
      <SideCamera x={62} y={74} />
      <Person x={196} y={158} h={104} className="f-accent" />
      <g opacity="0.5">
        <Tree x={392} y={158} h={132} />
        <Tree x={440} y={158} h={112} />
        <Tree x={352} y={158} h={92} />
      </g>
      <Label x={42} y={28}>Bạn</Label>
      <Label x={196} y={28}>Người mẫu</Label>
      <Label x={400} y={18} tone="muted">Phông</Label>
      <Distance from={62} to={196} y={182}>1.5 – 2m</Distance>
      <Distance from={196} to={392} y={182}>2 – 3m trở lên</Distance>
    </Svg>
  )
}

const dofRows = [
  { f: 'F5.6', from: 176, to: 270 },
  { f: 'F11', from: 118, to: 470 },
]

export function DepthOfField() {
  return (
    <Svg height={262}>
      {dofRows.map(({ f, from, to }, row) => {
        const ground = 104 + row * 128
        return (
          <g key={f}>
            <rect className="f-accent-soft" x={from} y={ground - 88} width={to - from} height={88 + 8} rx="4" />
            <path className="f-line" d={`M8 ${ground}h464`} />
            <SideCamera x={30} y={ground - 40} />
            <text className="f-num f-num-large" x={36} y={ground - 74}>{f}</text>
            <Person x={146} y={ground} h={62} />
            <Person x={222} y={ground} h={62} className="f-accent" />
            <Person x={310} y={ground} h={62} />
            <Tree x={420} y={ground} h={80} />
          </g>
        )
      })}
      <Label x={222} y={128} tone="muted">Lấy nét vào người giữa</Label>
    </Svg>
  )
}
