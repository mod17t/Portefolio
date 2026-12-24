import { useRef } from 'react'
import { portfolio } from '../data/portfolio'
import { mouvementReduit } from '../lib/mouvement'

const GRAISSE = 550
const PORTEE = 90 // en pixels, autour du pointeur

// Les lettres s'épaississent l'une après l'autre à l'arrivée, puis à l'approche de la souris.
export default function Nom() {
  const titre = useRef(null)

  const approcher = (e) => {
    if (e.pointerType !== 'mouse' || mouvementReduit()) return
    for (const lettre of titre.current.children) {
      const r = lettre.getBoundingClientRect()
      const distance = Math.abs(e.clientX - r.left - r.width / 2)
      lettre.style.fontWeight = Math.round(GRAISSE + 250 * Math.max(0, 1 - distance / PORTEE))
    }
  }
  const quitter = () => {
    for (const lettre of titre.current.children) lettre.style.fontWeight = ''
  }

  return (
    <h1 ref={titre} aria-label={portfolio.nom} onPointerMove={approcher} onPointerLeave={quitter}>
      {[...portfolio.nom].map((lettre, i) => (
        <span key={i} aria-hidden="true" style={{ '--i': i }}>
          {lettre === ' ' ? '\u00a0' : lettre}
        </span>
      ))}
      <span className="emoji" aria-hidden="true">
        😄
      </span>
    </h1>
  )
}
