import { portfolio } from '../data/portfolio'

export default function Formation() {
  return (
    <section id="formation" className="bloc formation">
      <h2>Formation</h2>
      <div>
        {portfolio.formation.map((f) => (
          <article key={f.titre}>
            <h3>{f.titre}</h3>
            <p className="cartel">
              {f.lieu}
              <br />
              {f.periode}
            </p>
            <p>{f.texte}</p>
          </article>
        ))}
        <article>
          <h3>Langues</h3>
          <p>{portfolio.langues}</p>
        </article>
        <article>
          <h3>En dehors du travail</h3>
          <p>{portfolio.loisirs}</p>
        </article>
      </div>
    </section>
  )
}
