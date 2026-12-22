const GRID = 21

function inFinderZone(x: number, y: number) {
  return (x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12)
}

function moduleOn(x: number, y: number) {
  if (inFinderZone(x, y)) return false
  const hash =
    Math.imul(x + 1, 73856093) ^
    Math.imul(y + 1, 19349663) ^
    Math.imul(x + y + 3, 83492791)
  return ((hash >>> 0) % 100) < 45
}

const modules: { x: number; y: number }[] = []
for (let y = 0; y < GRID; y += 1) {
  for (let x = 0; x < GRID; x += 1) {
    if (moduleOn(x, y)) modules.push({ x, y })
  }
}

const finders = [
  [0, 0],
  [GRID - 7, 0],
  [0, GRID - 7],
] as const

type QrCellsProps = {
  dark?: string
  light?: string
}

export function QrCells({ dark = '#0E1F1A', light = '#FFFFFF' }: QrCellsProps) {
  return (
    <>
      <rect width={GRID} height={GRID} fill={light} />
      {modules.map(({ x, y }) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={dark} />
      ))}
      {finders.map(([fx, fy]) => (
        <g key={`${fx}-${fy}`} transform={`translate(${fx} ${fy})`}>
          <rect width="7" height="7" fill={dark} />
          <rect x="1" y="1" width="5" height="5" fill={light} />
          <rect x="2" y="2" width="3" height="3" fill={dark} />
        </g>
      ))}
    </>
  )
}

type QrPatternProps = {
  className?: string
}

export function QrPattern({ className }: QrPatternProps) {
  return (
    <svg
      className={className}
      viewBox={`0 0 ${GRID} ${GRID}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      <QrCells />
    </svg>
  )
}
