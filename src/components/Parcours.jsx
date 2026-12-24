import { useState } from 'react'
import { portfolio } from '../data/portfolio'
import Liens from './Liens'

function Etape({ etape }) {
  const [ouverte, setOuverte] = useState(true)
  const { id, annee, precision, titre, resume, texte, points, technos, liens, image } = etape
  const detaillee = Boolean(texte || points)

  return (
    <li className={ouverte ? 'etape ouverte' : 'etape'} data-etape>
      <p className="date" data-apparait>
        <b>{annee}</b> <span>{precision}</span>
      </p>
      <span className="point" data-fil="point" aria-hidden="true" />
      <div className="corps" data-apparait>
        {detaillee ? (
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
        {detaillee && (
          <div className="detail" id={`detail-${id}`}>
            <div>
              {texte?.split('\n').map((paragraphe) => (
                <p key={paragraphe}>{paragraphe}</p>
              ))}
              {points && (
                <ul>
                  {points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              )}
              {technos && <p className="technos">{technos}</p>}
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
      <h2 data-apparait>Mon parcours</h2>
      <ol>
        {portfolio.parcours.map((e) => (
          <Etape key={e.id} etape={e} />
        ))}
      </ol>
      <span className="virage" data-fil="point" />
    </section>
  )
}
