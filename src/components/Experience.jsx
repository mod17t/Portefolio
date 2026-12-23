import { portfolio } from '../data/portfolio'

export default function Experience() {
  return (
    <section id="experience">
      <h2 className="titre-section">Expérience</h2>
      {portfolio.experiences.map((e) => (
        <article key={e.id} id={e.id} className={`scene scene-${e.id}`}>
          <img {...e.image} loading="lazy" />
          <div>
            <h3>{e.entreprise}</h3>
            <p className="cartel">
              {e.poste}
              <br />
              {e.periode}, {e.lieu}
            </p>
            <p className="grand">{e.texte}</p>
            <ul className="puces">
              {e.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            {e.liens && (
              <p className="actions">
                {e.liens.map((l) => (
                  <a key={l.url} href={l.url} className="lien" target="_blank" rel="noreferrer">
                    {l.nom}
                  </a>
                ))}
              </p>
            )}
          </div>
        </article>
      ))}
    </section>
  )
}
