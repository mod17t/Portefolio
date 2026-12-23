import { useMemo } from 'react'
import { EPAISSEUR, formesDuMotif } from '../lib/bogolan'

const chemin = (points) => points.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(3)} ${y.toFixed(3)}`).join('')

/** Contenu SVG d'un motif, à placer dans un repère de 1 × 1. */
export function FormesMotif({ index, graine = 1 }) {
  const formes = useMemo(() => formesDuMotif(index, graine), [index, graine])
  return formes.map((f, i) => {
    if (f.type === 'point') return <circle key={i} cx={f.x} cy={f.y} r={f.r} fill="currentColor" />
    if (f.type === 'plein') return <path key={i} d={`${chemin(f.points)}Z`} fill="currentColor" />
    return (
      <path
        key={i}
        d={chemin(f.points)}
        fill="none"
        stroke="currentColor"
        strokeWidth={EPAISSEUR}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    )
  })
}

export default function Motif({ index, graine, className }) {
  return (
    <svg viewBox="0 0 1 1" className={className} aria-hidden="true">
      <FormesMotif index={index} graine={graine} />
    </svg>
  )
}
