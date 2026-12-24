import { Fragment, useRef } from 'react'
import { portfolio } from '../data/portfolio'
import { mouvementReduit } from '../lib/mouvement'

const GRAISSE = 550
const PORTEE = 90 // en pixels, autour du pointeur

// Les lettres s'épaississent l'une après l'autre à l'arrivée, puis à l'approche de la souris.
export default function Nom() {
  const titre = useRef(null)

  const approcher = (e) => {
    if (e.pointerType !== 'mouse' || mouvementReduit()) return
    for (const lettre of titre.current.querySelectorAll('.lettre')) {
      const r = lettre.getBoundingClientRect()
      const distance = Math.abs(e.clientX - r.left - r.width / 2)
      lettre.style.fontWeight = Math.round(GRAISSE + 250 * Math.max(0, 1 - distance / PORTEE))
    }
  }
  const quitter = () => {
    for (const lettre of titre.current.querySelectorAll('.lettre')) lettre.style.fontWeight = ''
  }

  let rang = 0
  const mots = portfolio.nom.split(' ')

  return (
    <h1 ref={titre} aria-label={portfolio.nom} onPointerMove={approcher} onPointerLeave={quitter}>
      {/* Un groupe par mot : la ligne ne se coupe qu'entre deux mots */}
      {mots.map((mot, m) => (
        <Fragment key={mot}>
          <span className="mot" aria-hidden="true">
            {[...mot].map((lettre, i) => (
              <span key={i} className="lettre" style={{ '--i': rang++ }}>
                {lettre}
              </span>
            ))}
            {m === mots.length - 1 && <span className="emoji">😄</span>}
          </span>{' '}
        </Fragment>
      ))}
    </h1>
  )
}
