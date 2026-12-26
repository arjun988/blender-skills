type NodeSpec = {
  x: number
  y: number
  w: number
  title: string
  header: string
  rows: string[]
  mono?: boolean
}

const specialists: (NodeSpec & { socket: string })[] = [
  { x: 585, y: 24, w: 185, title: 'environment-artist', header: '#00b98d', socket: '#00d6a3', rows: ['Modular kit · 42 pieces'] },
  { x: 585, y: 116, w: 185, title: 'materials', header: '#4fa64f', socket: '#63c763', rows: ['PBR · moss, wet stone'] },
  { x: 585, y: 208, w: 185, title: 'lighting', header: '#a8a823', socket: '#d6d63a', rows: ['Fog volumes · god rays'] },
  { x: 585, y: 300, w: 185, title: 'qa-review', header: '#5555b5', socket: '#8080e0', rows: ['Tris ✓  Naming ✓  Scale ✓'] },
]

const NODE_ROW = 22
const HEADER = 26

function wire(x1: number, y1: number, x2: number, y2: number) {
  const d = Math.max(50, (x2 - x1) * 0.5)
  return `M${x1} ${y1} C${x1 + d} ${y1}, ${x2 - d} ${y2}, ${x2} ${y2}`
}

function Node({ x, y, w, title, header, rows, mono }: NodeSpec) {
  const h = HEADER + rows.length * NODE_ROW + 12
  return (
    <g>
      <rect x={x + 2} y={y + 4} width={w} height={h} rx="7" fill="#000" opacity="0.35" />
      <rect x={x} y={y} width={w} height={h} rx="7" fill="#2a2d35" stroke="#000" strokeOpacity="0.6" />
      <path d={`M${x + 7} ${y} H${x + w - 7} Q${x + w} ${y} ${x + w} ${y + 7} V${y + HEADER} H${x} V${y + 7} Q${x} ${y} ${x + 7} ${y} Z`} fill={header} />
      <text x={x + 12} y={y + 17.5} fontSize="12" fontWeight="600" fill="#fff" fontFamily="var(--font-mono)">
        {title}
      </text>
      {rows.map((r, i) => (
        <text
          key={i}
          x={x + 12}
          y={y + HEADER + 18 + i * NODE_ROW}
          fontSize="11"
          fill="#c9ced8"
          fontFamily={mono ? 'var(--font-mono)' : 'var(--font-sans)'}
        >
          {r}
        </text>
      ))}
    </g>
  )
}

function Socket({ cx, cy, color }: { cx: number; cy: number; color: string }) {
  return <circle cx={cx} cy={cy} r="5" fill={color} stroke="#14161b" strokeWidth="1.5" />
}

/** Geometry-Nodes-style graph showing a prompt routed by blender-director to specialists and an engine export. */
export function NodeGraph() {
  const directorRows = ['Genre   soulslike', 'Style   dark-gritty', 'World   fantasy ruins', 'Budget  15k tris / prop', 'Target  Unreal Engine 5']
  const dirOut = [150, 178, 206, 234]
  const exportIn = [206, 228, 250, 272]

  return (
    <div className="overflow-x-auto">
      <svg viewBox="0 0 1000 400" className="min-w-[760px] w-full h-auto" role="img" aria-label="Node graph: a prompt routed by blender-director to environment-artist, materials, lighting and qa-review, then exported to Unreal">
        <defs>
          {specialists.map((s, i) => (
            <linearGradient key={s.title} id={`ng-w${i}`} x1="0" x2="1">
              <stop offset="0" stopColor="#f5792a" />
              <stop offset="1" stopColor={s.socket} />
            </linearGradient>
          ))}
        </defs>

        {/* Wires */}
        <g fill="none" strokeWidth="2.4">
          <path d={wire(212, 214, 285, 132)} stroke="#70b2ff" />
          <path d={wire(212, 214, 285, 132)} stroke="#fff" strokeOpacity="0.5" strokeWidth="1.2" className="wire-flow" />
          {specialists.map((s, i) => {
            const sy = s.y + HEADER + 16
            return (
              <g key={s.title}>
                <path d={wire(505, dirOut[i], s.x, sy)} stroke={`url(#ng-w${i})`} />
                <path d={wire(505, dirOut[i], s.x, sy)} stroke="#fff" strokeOpacity="0.45" strokeWidth="1.2" className="wire-flow" />
                <path d={wire(s.x + s.w, sy, 830, exportIn[i])} stroke={s.socket} strokeOpacity="0.85" />
                <path d={wire(s.x + s.w, sy, 830, exportIn[i])} stroke="#fff" strokeOpacity="0.4" strokeWidth="1.2" className="wire-flow" />
              </g>
            )
          })}
        </g>

        <Node x={20} y={160} w={192} title="Prompt" header="#4a5263" rows={['“Soulslike ruin kit,', 'game-ready, for UE5”']} />
        <Socket cx={212} cy={214} color="#70b2ff" />

        <Node x={285} y={96} w={220} title="blender-director" header="#d9661c" rows={directorRows} mono />
        <Socket cx={285} cy={132} color="#70b2ff" />
        {specialists.map((s, i) => (
          <Socket key={s.title} cx={505} cy={dirOut[i]} color={s.socket} />
        ))}

        {specialists.map((s) => (
          <g key={s.title}>
            <Node {...s} mono />
            <Socket cx={s.x} cy={s.y + HEADER + 16} color={s.socket} />
            <Socket cx={s.x + s.w} cy={s.y + HEADER + 16} color={s.socket} />
          </g>
        ))}

        <Node x={830} y={170} w={150} title="unreal-export" header="#9e3434" rows={['', '', '', '']} />
        {['FBX · cm scale', 'UCX_ collision', 'LOD0 – LOD3', 'Sockets · MAT_'].map((t, i) => (
          <text key={t} x={846} y={exportIn[i] + 4} fontSize="11" fill="#c9ced8" fontFamily="var(--font-mono)">
            {t}
          </text>
        ))}
        {specialists.map((s, i) => (
          <Socket key={s.title} cx={830} cy={exportIn[i]} color={s.socket} />
        ))}
      </svg>
    </div>
  )
}
