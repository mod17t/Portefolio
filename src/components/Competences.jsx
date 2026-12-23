import { portfolio } from '../data/portfolio'

export default function Competences() {
  return (
    <section className="cadre competences" id="competences">
      <h2>Compétences</h2>
      <div className="groupes">
        {portfolio.competences.map(({ contexte, liste }) => (
          <div key={contexte}>
            <h3>{contexte}</h3>
            <ul>
              {liste.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <dl>
        {portfolio.complements.map(({ titre, texte }) => (
          <div key={titre}>
            <dt>{titre}</dt>
            <dd>{texte}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
