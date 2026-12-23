import type { ReactNode } from 'react'
import type { ProjectId } from '../data/portfolio'

const svgProps = {
  className:
    'block h-full w-full [transition:scale_0.2s_ease-out] group-hover:scale-[1.02]',
  viewBox: '0 0 420 260',
  preserveAspectRatio: 'xMidYMid slice',
  shapeRendering: 'crispEdges',
  'aria-hidden': true,
  focusable: false,
} as const

const verticalLines = [30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330, 360, 390]
const horizontalLines = [30, 60, 90, 120, 150, 180, 210, 240]

function PixelGrid() {
  return (
    <g stroke="var(--art-primary)" strokeOpacity="0.07" strokeWidth="1">
      {verticalLines.map((x) => (
        <line key={`v${x}`} x1={x} y1="0" x2={x} y2="260" />
      ))}
      {horizontalLines.map((y) => (
        <line key={`h${y}`} x1="0" y1={y} x2="420" y2={y} />
      ))}
    </g>
  )
}

function Scene({ children }: { children: ReactNode }) {
  return (
    <svg {...svgProps}>
      <rect width="420" height="260" fill="var(--art-bg)" />
      <PixelGrid />
      {children}
    </svg>
  )
}

function PixelPlus({ x, y, fill }: { x: number; y: number; fill: string }) {
  return (
    <g fill={fill}>
      <rect x={x + 4} y={y} width="4" height="12" />
      <rect x={x} y={y + 4} width="12" height="4" />
    </g>
  )
}

function JagaDosisArt() {
  return (
    <Scene>
      <rect x="44" y="138" width="88" height="4" fill="var(--art-border)" opacity="0.55" />
      <rect x="38" y="92" width="48" height="36" fill="var(--art-primary)" />
      <rect
        x="86"
        y="92"
        width="48"
        height="36"
        fill="var(--art-raised)"
        stroke="var(--art-primary)"
        strokeWidth="2"
      />
      <rect x="46" y="100" width="26" height="5" fill="var(--art-bg)" opacity="0.45" />
      <rect x="100" y="112" width="22" height="5" fill="var(--art-primary)" opacity="0.6" />
      <PixelPlus x={44} y={56} fill="var(--art-secondary)" />
      <rect x="110" y="62" width="6" height="6" fill="var(--art-highlight)" />
      <rect x="30" y="170" width="8" height="8" fill="var(--art-primary)" opacity="0.5" />

      <rect
        x="162"
        y="22"
        width="96"
        height="216"
        rx="6"
        fill="var(--art-surface)"
        stroke="var(--art-border)"
        strokeWidth="2"
      />
      <rect x="170" y="36" width="80" height="178" fill="var(--art-bg)" />
      <rect x="196" y="28" width="28" height="4" fill="var(--art-border)" />
      <rect x="194" y="224" width="32" height="4" fill="var(--art-border)" />

      <rect x="178" y="46" width="38" height="5" fill="var(--art-muted)" />
      <rect x="234" y="46" width="8" height="5" fill="var(--art-primary)" />
      <rect
        x="178"
        y="62"
        width="64"
        height="58"
        fill="var(--art-raised)"
        stroke="var(--art-primary)"
        strokeWidth="1.5"
      />
      <rect x="186" y="72" width="22" height="10" fill="var(--art-primary)" />
      <rect
        x="197"
        y="72"
        width="11"
        height="10"
        fill="var(--art-bg)"
        stroke="var(--art-primary)"
      />
      <rect x="214" y="72" width="20" height="4" fill="var(--art-text)" />
      <rect x="214" y="80" width="14" height="4" fill="var(--art-muted)" />
      <rect x="186" y="94" width="48" height="5" fill="var(--art-primary)" opacity="0.5" />
      <rect x="186" y="104" width="30" height="4" fill="var(--art-border)" />

      <rect
        x="178"
        y="130"
        width="64"
        height="18"
        fill="var(--art-surface)"
        stroke="var(--art-border)"
      />
      <rect x="184" y="136" width="6" height="6" fill="var(--art-primary)" />
      <rect x="196" y="136" width="28" height="4" fill="var(--art-muted)" />
      <rect
        x="178"
        y="154"
        width="64"
        height="18"
        fill="var(--art-surface)"
        stroke="var(--art-border)"
      />
      <rect x="184" y="160" width="6" height="6" fill="var(--art-secondary)" />
      <rect x="196" y="160" width="22" height="4" fill="var(--art-muted)" />
      <rect x="178" y="190" width="64" height="14" fill="var(--art-primary)" />
      <rect x="198" y="195" width="24" height="4" fill="var(--art-bg)" />

      <rect
        x="282"
        y="64"
        width="100"
        height="70"
        fill="var(--art-raised)"
        stroke="var(--art-border)"
        strokeWidth="2"
      />
      <rect x="294" y="78" width="30" height="30" fill="var(--art-secondary)" />
      <rect x="307" y="82" width="4" height="14" fill="var(--art-bg)" />
      <rect x="307" y="92" width="11" height="4" fill="var(--art-bg)" />
      <rect x="334" y="82" width="34" height="5" fill="var(--art-text)" />
      <rect x="334" y="94" width="24" height="5" fill="var(--art-muted)" />
      <rect x="334" y="106" width="28" height="5" fill="var(--art-border)" />
      <rect x="334" y="118" width="18" height="5" fill="var(--art-primary)" />

      <rect x="322" y="152" width="20" height="6" fill="var(--art-highlight)" />
      <rect x="316" y="158" width="32" height="18" fill="var(--art-highlight)" />
      <rect x="310" y="176" width="44" height="8" fill="var(--art-highlight)" />
      <rect x="326" y="188" width="12" height="6" fill="var(--art-highlight)" />

      <rect
        x="282"
        y="198"
        width="100"
        height="28"
        fill="var(--art-surface)"
        stroke="var(--art-primary)"
        strokeWidth="1.5"
      />
      <path
        d="M294 212l6 6 12-12"
        fill="none"
        stroke="var(--art-primary)"
        strokeWidth="4"
      />
      <rect x="322" y="209" width="44" height="5" fill="var(--art-muted)" />
    </Scene>
  )
}

function ExamSealArt() {
  const qrPixels = [
    [198, 70],
    [206, 70],
    [198, 78],
    [212, 78],
    [204, 86],
    [212, 94],
    [198, 98],
    [206, 102],
    [214, 110],
    [222, 102],
    [230, 86],
    [222, 78],
  ]

  return (
    <Scene>
      <path
        d="M292 74V58h16"
        fill="none"
        stroke="var(--art-primary)"
        strokeWidth="3"
      />
      <path
        d="M392 186v16h-16"
        fill="none"
        stroke="var(--art-primary)"
        strokeWidth="3"
      />
      <rect x="44" y="76" width="8" height="8" fill="var(--art-highlight)" />
      <rect x="58" y="92" width="5" height="5" fill="var(--art-secondary)" />
      <rect x="36" y="188" width="10" height="10" fill="var(--art-primary)" opacity="0.4" />

      <rect
        x="156"
        y="22"
        width="100"
        height="216"
        rx="6"
        fill="var(--art-surface)"
        stroke="var(--art-border)"
        strokeWidth="2"
      />
      <rect x="164" y="36" width="84" height="178" fill="var(--art-bg)" />
      <rect x="192" y="28" width="28" height="4" fill="var(--art-border)" />
      <rect x="190" y="224" width="32" height="4" fill="var(--art-border)" />

      <rect x="172" y="46" width="34" height="5" fill="var(--art-muted)" />
      <rect x="230" y="46" width="10" height="5" fill="var(--art-secondary)" />
      <rect
        x="174"
        y="62"
        width="64"
        height="64"
        fill="var(--art-raised)"
        stroke="var(--art-secondary)"
        strokeWidth="1.5"
      />
      <rect
        x="180"
        y="68"
        width="14"
        height="14"
        fill="none"
        stroke="var(--art-primary)"
        strokeWidth="3"
      />
      <rect x="184" y="72" width="6" height="6" fill="var(--art-primary)" />
      <rect
        x="218"
        y="68"
        width="14"
        height="14"
        fill="none"
        stroke="var(--art-primary)"
        strokeWidth="3"
      />
      <rect x="222" y="72" width="6" height="6" fill="var(--art-primary)" />
      <rect
        x="180"
        y="106"
        width="14"
        height="14"
        fill="none"
        stroke="var(--art-primary)"
        strokeWidth="3"
      />
      <rect x="184" y="110" width="6" height="6" fill="var(--art-primary)" />
      {qrPixels.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="4" height="4" fill="var(--art-muted)" />
      ))}
      <rect x="174" y="94" width="64" height="3" fill="var(--art-secondary)" />

      <rect
        x="174"
        y="136"
        width="64"
        height="20"
        fill="var(--art-surface)"
        stroke="var(--art-primary)"
        strokeWidth="1.5"
      />
      <rect x="180" y="143" width="6" height="6" fill="var(--art-primary)" />
      <rect x="192" y="144" width="34" height="4" fill="var(--art-muted)" />
      <rect x="174" y="164" width="64" height="8" fill="var(--art-border)" />
      <rect x="174" y="178" width="44" height="8" fill="var(--art-border)" />
      <rect x="174" y="194" width="64" height="12" fill="var(--art-primary)" />
      <rect x="194" y="198" width="24" height="4" fill="var(--art-bg)" />

      <path
        d="M328 64h48v56h-8v12h-8v10h-16v-10h-8v-12h-8z"
        fill="var(--art-raised)"
        stroke="var(--art-secondary)"
        strokeWidth="2"
      />
      <path
        d="M340 98l8 8 14-16"
        fill="none"
        stroke="var(--art-primary)"
        strokeWidth="5"
      />

      <rect
        x="288"
        y="168"
        width="92"
        height="38"
        fill="var(--art-surface)"
        stroke="var(--art-border)"
        strokeWidth="2"
      />
      <rect x="298" y="180" width="10" height="10" fill="var(--art-highlight)" />
      <rect x="316" y="180" width="42" height="5" fill="var(--art-text)" />
      <rect x="316" y="190" width="26" height="4" fill="var(--art-muted)" />
    </Scene>
  )
}

function AttendioArt() {
  return (
    <Scene>
      <rect x="68" y="54" width="4" height="12" fill="var(--art-primary)" />
      <rect x="68" y="142" width="4" height="12" fill="var(--art-primary)" />
      <rect x="26" y="94" width="12" height="4" fill="var(--art-primary)" />
      <rect x="102" y="94" width="12" height="4" fill="var(--art-primary)" />
      <rect x="48" y="74" width="44" height="44" fill="var(--art-secondary)" />
      <rect x="54" y="118" width="32" height="12" fill="var(--art-secondary)" />
      <rect x="62" y="130" width="16" height="12" fill="var(--art-secondary)" />
      <rect x="60" y="86" width="20" height="20" fill="var(--art-bg)" />
      <rect x="66" y="92" width="8" height="8" fill="var(--art-primary)" />
      <rect x="38" y="182" width="8" height="8" fill="var(--art-highlight)" />
      <rect x="106" y="176" width="5" height="5" fill="var(--art-secondary)" />

      <rect
        x="160"
        y="22"
        width="100"
        height="216"
        rx="6"
        fill="var(--art-surface)"
        stroke="var(--art-border)"
        strokeWidth="2"
      />
      <rect x="168" y="36" width="84" height="178" fill="var(--art-bg)" />
      <rect x="196" y="28" width="28" height="4" fill="var(--art-border)" />
      <rect x="194" y="224" width="32" height="4" fill="var(--art-border)" />

      <rect
        x="174"
        y="46"
        width="72"
        height="82"
        fill="var(--art-surface)"
        stroke="var(--art-border)"
      />
      <rect x="174" y="64" width="72" height="4" fill="var(--art-primary)" opacity="0.25" />
      <rect x="174" y="92" width="72" height="4" fill="var(--art-primary)" opacity="0.25" />
      <rect x="174" y="112" width="72" height="4" fill="var(--art-primary)" opacity="0.25" />
      <rect x="194" y="46" width="4" height="82" fill="var(--art-primary)" opacity="0.25" />
      <rect x="226" y="46" width="4" height="82" fill="var(--art-primary)" opacity="0.25" />
      <rect x="204" y="66" width="12" height="18" fill="var(--art-secondary)" />
      <rect x="200" y="82" width="20" height="8" fill="var(--art-secondary)" />
      <rect x="206" y="90" width="8" height="8" fill="var(--art-secondary)" />
      <rect x="207" y="70" width="6" height="6" fill="var(--art-bg)" />
      <rect x="184" y="70" width="4" height="4" fill="var(--art-primary)" />
      <rect x="236" y="98" width="4" height="4" fill="var(--art-primary)" />

      <rect
        x="174"
        y="138"
        width="72"
        height="42"
        fill="var(--art-raised)"
        stroke="var(--art-primary)"
        strokeWidth="1.5"
      />
      <rect x="180" y="146" width="14" height="14" fill="var(--art-primary)" />
      <path
        d="M183 153l3 3 5-6"
        fill="none"
        stroke="var(--art-bg)"
        strokeWidth="2"
      />
      <rect x="200" y="146" width="34" height="5" fill="var(--art-text)" />
      <rect x="200" y="156" width="24" height="4" fill="var(--art-muted)" />
      <rect x="180" y="168" width="54" height="4" fill="var(--art-border)" />
      <rect x="174" y="190" width="72" height="16" fill="var(--art-primary)" />
      <rect x="196" y="196" width="28" height="4" fill="var(--art-bg)" />

      <rect
        x="282"
        y="70"
        width="100"
        height="86"
        fill="var(--art-raised)"
        stroke="var(--art-border)"
        strokeWidth="2"
      />
      <rect x="294" y="82" width="34" height="5" fill="var(--art-text)" />
      <rect x="294" y="124" width="10" height="20" fill="var(--art-primary)" />
      <rect x="310" y="112" width="10" height="32" fill="var(--art-secondary)" />
      <rect x="326" y="118" width="10" height="26" fill="var(--art-primary)" />
      <rect x="342" y="100" width="10" height="44" fill="var(--art-highlight)" />
      <rect x="358" y="128" width="10" height="16" fill="var(--art-border)" />

      <rect
        x="282"
        y="170"
        width="100"
        height="32"
        fill="var(--art-surface)"
        stroke="var(--art-primary)"
        strokeWidth="1.5"
      />
      <rect x="290" y="180" width="10" height="10" fill="var(--art-primary)" />
      <rect x="308" y="180" width="46" height="5" fill="var(--art-text)" />
      <rect x="308" y="190" width="28" height="4" fill="var(--art-muted)" />
    </Scene>
  )
}

function WebLaundryArt() {
  const rows = [
    { y: 96, status: 'var(--art-primary)' },
    { y: 120, status: 'var(--art-highlight)' },
    { y: 144, status: 'var(--art-secondary)' },
    { y: 168, status: 'var(--art-primary)' },
  ]

  return (
    <Scene>
      <PixelPlus x={16} y={58} fill="var(--art-highlight)" />
      <rect x="390" y="88" width="6" height="6" fill="var(--art-secondary)" />
      <rect x="26" y="196" width="8" height="8" fill="var(--art-primary)" opacity="0.5" />
      <rect x="388" y="208" width="8" height="8" fill="var(--art-highlight)" opacity="0.6" />

      <rect
        x="44"
        y="34"
        width="332"
        height="192"
        fill="var(--art-surface)"
        stroke="var(--art-border)"
        strokeWidth="2"
      />
      <rect x="44" y="34" width="332" height="26" fill="var(--art-raised)" />
      <line x1="44" y1="60" x2="376" y2="60" stroke="var(--art-border)" strokeWidth="2" />
      <rect x="56" y="44" width="6" height="6" fill="var(--art-primary)" />
      <rect x="68" y="44" width="6" height="6" fill="var(--art-highlight)" />
      <rect x="80" y="44" width="6" height="6" fill="var(--art-secondary)" />
      <rect
        x="104"
        y="42"
        width="150"
        height="10"
        fill="var(--art-bg)"
        stroke="var(--art-border)"
      />

      <rect
        x="68"
        y="78"
        width="92"
        height="126"
        fill="var(--art-bg)"
        stroke="var(--art-border)"
        strokeWidth="2"
      />
      <rect x="76" y="86" width="76" height="14" fill="var(--art-raised)" />
      <rect x="82" y="91" width="6" height="4" fill="var(--art-primary)" />
      <rect x="94" y="91" width="4" height="4" fill="var(--art-border)" />
      <rect x="102" y="91" width="4" height="4" fill="var(--art-border)" />
      <rect x="110" y="91" width="4" height="4" fill="var(--art-border)" />
      <rect
        x="92"
        y="112"
        width="44"
        height="44"
        fill="var(--art-surface)"
        stroke="var(--art-primary)"
        strokeWidth="3"
      />
      <rect x="100" y="120" width="28" height="28" fill="var(--art-bg)" />
      <rect x="100" y="140" width="28" height="8" fill="var(--art-primary)" opacity="0.25" />
      <rect x="104" y="124" width="8" height="8" fill="var(--art-primary)" />
      <rect x="116" y="136" width="8" height="8" fill="var(--art-secondary)" />
      <rect x="110" y="142" width="5" height="5" fill="var(--art-primary)" opacity="0.6" />
      <rect x="80" y="168" width="68" height="4" fill="var(--art-border)" />
      <rect x="76" y="180" width="20" height="4" fill="var(--art-highlight)" />

      <rect
        x="176"
        y="78"
        width="184"
        height="126"
        fill="var(--art-bg)"
        stroke="var(--art-border)"
        strokeWidth="2"
      />
      <rect x="176" y="78" width="184" height="18" fill="var(--art-border)" />
      {rows.map((row) => (
        <g key={row.y}>
          <line
            x1="176"
            y1={row.y + 24}
            x2="360"
            y2={row.y + 24}
            stroke="var(--art-border)"
          />
          <rect x="184" y={row.y + 8} width="8" height="8" fill={row.status} />
          <rect
            x="198"
            y={row.y + 6}
            width="52"
            height="5"
            fill="var(--art-text)"
            opacity="0.85"
          />
          <rect x="198" y={row.y + 15} width="32" height="4" fill="var(--art-border)" />
          <rect x="322" y={row.y + 9} width="26" height="5" fill="var(--art-muted)" />
        </g>
      ))}
    </Scene>
  )
}

const artById: Record<ProjectId, () => ReactNode> = {
  jagadosis: JagaDosisArt,
  examseal: ExamSealArt,
  attendio: AttendioArt,
  weblaundry: WebLaundryArt,
}

export function ProjectArt({ id }: { id: ProjectId }) {
  const Art = artById[id]
  return <Art />
}
