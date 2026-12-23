import { portfolio } from '../data/portfolio'

export default function Formation() {
  return (
    <section id="formation" className="section coton suite">
      <h2>Formation</h2>
      {portfolio.formation.map((f) => (
        <article key={f.titre} className="rang rang-serre">
          <p className="rang-repere">{f.periode}</p>
          <div className="rang-corps">
            <h3>{f.titre}</h3>
            <p>{f.lieu}</p>
            <p>{f.texte}</p>
          </div>
        </article>
      ))}
      <div className="rang rang-serre">
        <h3 className="rang-repere">Langues</h3>
        <p className="rang-corps">{portfolio.langues}</p>
      </div>
      <div className="rang rang-serre">
        <h3 className="rang-repere">En dehors du travail</h3>
        <p className="rang-corps">{portfolio.loisirs}</p>
      </div>
    </section>
  )
}
