import { useState } from 'react'
import { portfolio } from '../data/portfolio'
import Toile from './Toile'

export default function Accueil() {
  const [graine, setGraine] = useState(1709)

  return (
    <section id="accueil" className="accueil">
      <div className="accueil-texte">
        <h1>
          <span className="l-prenom">{portfolio.prenom} </span>
          <span className="l-nom">{portfolio.nomFamille} </span>
          <span className="l-titre">{portfolio.titre}</span>
        </h1>
        <p>{portfolio.intro}</p>
        <div className="actions">
          <a href="#experience" className="bouton">
            Voir mon expérience
          </a>
          <a href="#contact" className="lien">
            M’écrire
          </a>
          {portfolio.cvUrl && (
            <a href={portfolio.cvUrl} className="lien" target="_blank" rel="noreferrer">
              Ouvrir mon CV
            </a>
          )}
        </div>
      </div>
      <div className="accueil-toile">
        <Toile graine={graine} />
        <button type="button" onClick={() => setGraine((g) => g + 1)}>
          Peindre une autre toile
        </button>
      </div>
    </section>
  )
}
