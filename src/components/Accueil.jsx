import { portfolio } from '../data/portfolio'
import Vitrine from './Vitrine'

export default function Accueil() {
  return (
    <section id="accueil" className="accueil">
      <div className="accueil-texte">
        <h1>
          {portfolio.nom}, <span>{portfolio.titre}</span>
        </h1>
        <div>
          <p>{portfolio.intro}</p>
          <p className="actions">
            <a href="#contact" className="bouton">
              M’écrire
            </a>
            {portfolio.cvUrl && (
              <a href={portfolio.cvUrl} className="lien" target="_blank" rel="noreferrer">
                Ouvrir mon CV
              </a>
            )}
          </p>
        </div>
      </div>
      <Vitrine />
    </section>
  )
}
