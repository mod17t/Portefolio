import { portfolio } from '../data/portfolio'
import Liens from './Liens'

// Icônes au trait, sur une grille de 40
const ICONES = {
  sommet: <path d="M4 33 16 15l6 9 4-6 10 15ZM16 15V5l7 3-7 3" />,
  code: <path d="M12 11 3 20l9 9M28 11l9 9-9 9M23 7l-6 26" />,
  cube: <path d="M20 5 33 12.5v15L20 35 7 27.5v-15ZM7 12.5 20 20l13-7.5M20 20v15" />,
  nuage: (
    <path d="M12 31a8 8 0 0 1-1-15.900A10.500 10.500 0 0 1 31 14.500 8.300 8.300 0 0 1 29 31ZM16 21h8v6h-8ZM17.500 21v-2a2.500 2.500 0 0 1 5 0v2" />
  ),
  boucle: <path d="M33 17A14 14 0 0 0 8.5 12M7 23a14 14 0 0 0 24.5 5M8 5v7.5h7.5M32 35v-7.5h-7.5" />,
  etincelle: (
    <path d="M17 7c1.6 9 4 11.400 13 13-9 1.600-11.400 4-13 13-1.600-9-4-11.400-13-13 9-1.600 11.400-4 13-13ZM31 4v8M27 8h8M31 29v6M28 32h6" />
  ),
  ballon: (
    <>
      <circle cx="20" cy="20" r="15" />
      <path d="M5 20h30M20 5v30M9.400 9.400c5.800 5.800 5.800 15.400 0 21.200M30.600 9.400c-5.800 5.800-5.800 15.400 0 21.200" />
    </>
  ),
  chaussure: (
    <path d="M5 12v17h30c0-5-3.500-7-8-8l-9-10c-2 3.500-8 4.500-13 1ZM5 24.500h29M18.500 18.500l3.500-3M22 22l3.500-3" />
  ),
  haltere: <path d="M14 20h12M14 10v20M26 10v20M9 13v14M31 13v14M5 17.500v5M35 17.500v5" />,
}

export default function Passions() {
  return (
    <section className="cadre passions" id="passions">
      <div className="passage" data-fil="passage">
        <h2>
          J’adore
          <span className="emoji" data-apparait aria-hidden="true">
            🤩
          </span>
        </h2>
      </div>
      <ul>
        {portfolio.passions.map(({ icone, nom, texte, liens }) => (
          <li key={icone} data-etape>
            <span className="galet" data-fil="point" aria-hidden="true">
              <svg viewBox="0 0 40 40">{ICONES[icone]}</svg>
            </span>
            <div className="passion">
              <h3>{nom}</h3>
              {texte.split('\n').map((paragraphe) => (
                <p key={paragraphe}>{paragraphe}</p>
              ))}
              {liens && <Liens liens={liens} />}
            </div>
          </li>
        ))}
      </ul>
      <span className="embouchure" data-fil="point" />
    </section>
  )
}
