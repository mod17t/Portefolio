import { portfolio } from '../data/portfolio'
import Detection from './Detection'

export default function Projet() {
  const { projet } = portfolio
  return (
    <section id="detex" className="projet">
      <div className="scene scene-detex">
        <img {...projet.image} loading="lazy" />
        <div>
          <h2>{projet.nom}</h2>
          <p className="cartel">
            {projet.etat}
            <br />
            {projet.technos}
          </p>
          <p className="grand">{projet.texte}</p>
          <ul className="puces">
            {projet.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      </div>
      <Detection />
    </section>
  )
}
