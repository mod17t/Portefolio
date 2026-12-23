import { portfolio } from '../data/portfolio'

export default function Experience() {
  return (
    <section id="experience" className="section coton">
      <h2>Expérience</h2>
      {portfolio.experiences.map((e) => (
        <article key={e.entreprise} className="rang">
          <div className="rang-repere">
            <h3>{e.entreprise}</h3>
            <p>{e.lieu}</p>
            <p>{e.periode}</p>
          </div>
          <div className="rang-corps">
            <h4>{e.poste}</h4>
            <p className="grand">{e.texte}</p>
            <ul className="puces">
              {e.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            {e.liens && (
              <p className="liens">
                {e.liens.map((l) => (
                  <a key={l.url} href={l.url} className="lien" target="_blank" rel="noreferrer">
                    {l.nom}
                  </a>
                ))}
              </p>
            )}
          </div>
          {e.images && (
            <div className="captures">
              <img src={e.images.ordinateur} alt={e.images.alt} width="1600" height="900" loading="lazy" />
              <img src={e.images.mobile} alt="" width="500" height="1000" loading="lazy" />
            </div>
          )}
        </article>
      ))}
    </section>
  )
}
