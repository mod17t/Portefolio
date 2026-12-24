import { portfolio } from '../data/portfolio'

export default function Langues() {
  return (
    <section className="cadre langues">
      <div className="passage" data-fil="passage">
        <h2>Je parle</h2>
      </div>
      <ul className="rives">
        {portfolio.langues.map(({ salut, code, nom, niveau }) => (
          <li key={code} data-etape>
            <span className="point" data-fil="point" aria-hidden="true" />
            <div className="rive">
              <p className="salut" lang={code} aria-hidden="true">
                {salut}
              </p>
              <h3>{nom}</h3>
              <p className="resume">{niveau}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
