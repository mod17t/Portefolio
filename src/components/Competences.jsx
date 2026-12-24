import { useState } from 'react'
import { portfolio } from '../data/portfolio'

const { competences, filtres } = portfolio

export default function Competences() {
  const [filtre, setFiltre] = useState(null)
  const sert = (c) => Boolean(c.ou?.includes(filtre))
  const etat = (c) => (filtre ? (sert(c) ? 'active' : 'discrete') : undefined)
  const retenues = competences.flatMap((d) => d.liste).filter(sert)

  return (
    <section className="cadre competences" id="competences">
      <div className="passage" data-fil="passage">
        <h2>Mes compétences</h2>
        <div className="filtres" role="group" aria-label="Voir où je les ai mises en pratique">
          <span aria-hidden="true">Je les ai mises en pratique</span>
          {filtres.map(({ id, nom }) => (
            <button
              key={id}
              type="button"
              aria-pressed={filtre === id}
              onClick={() => setFiltre((f) => (f === id ? null : id))}
            >
              {nom}
            </button>
          ))}
        </div>
      </div>
      {/* La mise en couleur ne se voit pas avec un lecteur d'écran : on énonce la sélection */}
      <p className="invisible" role="status">
        {filtre && retenues.map((c) => c.nom).join(', ')}
      </p>

      <ul className="rives">
        {competences.map(({ domaine, liste }) => (
          <li key={domaine} data-etape>
            <span className="point" data-fil="point" aria-hidden="true" />
            <div className="rive">
              <h3>{domaine}</h3>
              <ul className="outils">
                {liste.map((c, i) => (
                  <li key={c.nom} className={etat(c)} style={{ '--rang': i }}>
                    {c.nom}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
