import { portfolio } from '../data/portfolio'
import Nom from './Nom'

export default function Accueil() {
  return (
    <div className="haut">
      <header className="cadre entete">
        <span className="marque">{portfolio.nom}</span>
        <nav aria-label="Sections">
          <a href="#parcours">Mon parcours</a>
          <a href="#competences">Mes compétences</a>
          <a href="#contact">Me contacter</a>
        </nav>
      </header>
      <div className="cadre accueil">
        <Nom />
        <p className="titre">
          <span>{portfolio.titre}</span>
        </p>
        <p className="intro">{portfolio.intro}</p>
        <p className="actions">
          <a className="bouton" href="#contact">
            M’écrire
          </a>
          <a className="bouton contour" href={portfolio.cv} download>
            Télécharger mon CV
          </a>
        </p>
      </div>
    </div>
  )
}
