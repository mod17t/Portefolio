import { portfolio } from '../data/portfolio'
import Detection from './Detection'

export default function Projet() {
  const { projet } = portfolio
  return (
    <section id="detex" className="section indigo projet">
      <div>
        <h2>{projet.nom}</h2>
        <p className="etat">{projet.etat}</p>
        <p className="grand">{projet.texte}</p>
        <ul className="puces">
          {projet.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        <p>{projet.technos}</p>
      </div>
      <Detection />
    </section>
  )
}
