const BRAZO = 26
const GROSOR = 2.4

function Esquina({ x, y, giroX, giroY }) {
  return (
    <path
      d={`M${x} ${y + giroY * BRAZO} L${x} ${y} L${x + giroX * BRAZO} ${y}`}
      fill="none"
      stroke="currentColor"
      strokeWidth={GROSOR}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  )
}

export default function EsquinasEncuadre() {
  return (
    <svg className="encuadre trazo" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <g vectorEffect="non-scaling-stroke">
        <Esquina x={5} y={5} giroX={1} giroY={1} />
        <Esquina x={95} y={5} giroX={-1} giroY={1} />
        <Esquina x={95} y={95} giroX={-1} giroY={-1} />
        <Esquina x={5} y={95} giroX={1} giroY={-1} />
      </g>
    </svg>
  )
}
