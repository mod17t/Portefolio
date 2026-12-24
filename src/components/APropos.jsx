import { portfolio } from '../data/portfolio'

const ICONES = {
  ballon: (
    <>
      <circle cx="20" cy="20" r="16" />
      <path d="M4 20h32M20 4v32M8.7 8.7c6.2 6.2 6.2 16.4 0 22.6M31.3 8.7c-6.2 6.2-6.2 16.4 0 22.6" />
    </>
  ),
  chrono: (
    <>
      <circle cx="20" cy="23" r="13" />
      <path d="M20 23v-7M16 4h8M20 4v6M30.5 11.5l2.5 2.5" />
    </>
  ),
  code: <path d="M12 11 3 20l9 9M28 11l9 9-9 9M23 7l-6 26" />,
}

export default function APropos() {
  return (
    <div className="cadre a-propos">
      <section>
        <h2 data-apparait>Mes langues</h2>
        <ul style={{ '--colonnes': 2 }}>
          {portfolio.langues.map(({ salut, code, nom, niveau }, i) => (
            <li key={code} data-apparait style={{ '--rang': i }}>
              <span className="signe" lang={code} aria-hidden="true">
                {salut}
              </span>
              <h3>{nom}</h3>
              <p>{niveau}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="interets">
        <h2 data-apparait>Mes centres d’intérêt</h2>
        <ul style={{ '--colonnes': 3 }}>
          {portfolio.interets.map(({ icone, nom, detail }, i) => (
            <li key={icone} data-apparait style={{ '--rang': i }}>
              <span className="signe" aria-hidden="true">
                <svg viewBox="0 0 40 40">{ICONES[icone]}</svg>
              </span>
              <div>
                <h3>{nom}</h3>
                {detail && <p>{detail}</p>}
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
