import { useState } from 'react'
import { MOTIFS, hasard } from '../lib/bogolan'
import { FormesMotif } from './Motif'

const COLONNES = 8
const RANGS = 5
const alea = hasard(27)
const GRILLE = Array.from({ length: COLONNES * RANGS }, (_, i) => ({
  x: i % COLONNES,
  y: Math.floor(i / COLONNES),
  motif: Math.floor(alea() * MOTIFS.length),
  graine: i + 1,
}))

// On propose les motifs les plus présents dans la grille
const CIBLES = MOTIFS.map((m, index) => ({
  index,
  nom: m.nom,
  total: GRILLE.filter((c) => c.motif === index).length,
}))
  .sort((a, b) => b.total - a.total)
  .slice(0, 4)

/** Illustration du principe : on choisit un objet, les cadres le repèrent partout. */
export default function Detection() {
  const [cible, setCible] = useState(CIBLES[0])
  const trouves = GRILLE.filter((c) => c.motif === cible.index)

  return (
    <figure className="detection">
      <svg
        viewBox={`-0.1 -0.1 ${COLONNES + 0.2} ${RANGS + 0.2}`}
        role="img"
        aria-label={`Grille de motifs, ${trouves.length} motifs « ${cible.nom} » encadrés`}
      >
        {GRILLE.map((c) => (
          <g
            key={c.graine}
            transform={`translate(${c.x + 0.2} ${c.y + 0.2}) scale(0.6)`}
            className={c.motif === cible.index ? 'objet objet-vu' : 'objet'}
          >
            <FormesMotif index={c.motif} graine={c.graine} />
          </g>
        ))}
        {trouves.map((c, i) => (
          <rect
            key={`${cible.index}-${c.graine}`}
            x={c.x + 0.05}
            y={c.y + 0.05}
            width="0.9"
            height="0.9"
            className="cadre"
            style={{ animationDelay: `${i * 60}ms` }}
          />
        ))}
      </svg>
      <figcaption>
        <div className="cibles" role="group" aria-label="Motif à repérer">
          {CIBLES.map((c) => (
            <button
              key={c.index}
              type="button"
              aria-pressed={c.index === cible.index}
              onClick={() => setCible(c)}
            >
              {c.nom}
            </button>
          ))}
        </div>
        <p>
          <span aria-live="polite">
            {trouves.length} motifs « {cible.nom} » repérés.
          </span>{' '}
          Illustration du principe, pas une capture du logiciel.
        </p>
      </figcaption>
    </figure>
  )
}
