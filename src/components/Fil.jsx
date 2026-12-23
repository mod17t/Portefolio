import { useEffect, useRef } from 'react'
import { monterFil } from '../lib/fil'
import { mouvementReduit } from '../lib/mouvement'

export default function Fil() {
  const svg = useRef(null)
  useEffect(() => monterFil(svg.current, { calme: mouvementReduit() }), [])

  return (
    <svg ref={svg} className="fil" aria-hidden="true">
      <path />
      <path />
    </svg>
  )
}
