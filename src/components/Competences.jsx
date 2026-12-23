import { portfolio } from '../data/portfolio'

export default function Competences() {
  return (
    <section id="competences" className="section coton">
      <h2>Compétences</h2>
      {portfolio.competences.map((c) => (
        <div key={c.contexte} className="rang rang-serre">
          <h3 className="rang-repere">{c.contexte}</h3>
          <ul className="rang-corps competences">
            {c.liste.map((nom) => (
              <li key={nom}>{nom}</li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  )
}
