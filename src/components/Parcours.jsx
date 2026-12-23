import { useState } from 'react'
import { portfolio } from '../data/portfolio'
import Liens from './Liens'

function Etape({ etape }) {
  const [ouverte, setOuverte] = useState(Boolean(etape.ouverte))
  const { id, annee, precision, titre, resume, textes, liens, image } = etape

  return (
    <li className={ouverte ? 'etape ouverte' : 'etape'}>
      <p className="date">
        <b>{annee}</b> <span>{precision}</span>
      </p>
      <span className="point" aria-hidden="true" />
      <div className="corps">
        {textes ? (
          <h3>
            <button
              type="button"
              aria-expanded={ouverte}
              aria-controls={`detail-${id}`}
              onClick={() => setOuverte((o) => !o)}
            >
              <span>{titre}</span>
              <i aria-hidden="true" />
            </button>
          </h3>
        ) : (
          <h3>{titre}</h3>
        )}
        <p className="resume">{resume}</p>
        {textes && (
          <div className="detail" id={`detail-${id}`}>
            <div>
              {textes.map((t) => (
                <p key={t}>{t}</p>
              ))}
              {liens && <Liens liens={liens} />}
              {image && <img {...image} />}
            </div>
          </div>
        )}
      </div>
    </li>
  )
}

export default function Parcours() {
  return (
    <section className="cadre parcours" id="parcours">
      <h2>Parcours</h2>
      <ol>
        {portfolio.parcours.map((e) => (
          <Etape key={e.id} etape={e} />
        ))}
      </ol>
    </section>
  )
}
