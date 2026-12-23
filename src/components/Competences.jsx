import { portfolio } from '../data/portfolio'

export default function Competences() {
  return (
    <section id="competences" className="bloc">
      <h2>Compétences</h2>
      <div className="colonnes">
        {portfolio.competences.map((c) => (
          <div key={c.contexte}>
            <h3>{c.contexte}</h3>
            <ul>
              {c.liste.map((nom) => (
                <li key={nom}>{nom}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
