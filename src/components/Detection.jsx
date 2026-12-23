import { useState } from 'react'
import image from '../assets/objet-detection.webp'
import images from '../data/images.json'

const { cadres, ...dimensions } = images.detection // cadres : gauche, haut, largeur, hauteur, en %
const OBJETS = [
  { cle: 'casque', nom: 'Casque' },
  { cle: 'telephone', nom: 'Téléphone' },
  { cle: 'velo', nom: 'Vélo' },
  { cle: 'trottinette', nom: 'Trottinette' },
].map((o) => ({ ...o, cadre: cadres[o.cle] }))

/** Illustration du principe : on choisit les objets, la caméra les encadre. */
export default function Detection() {
  const [choisis, setChoisis] = useState(['casque'])

  const basculer = (cle) =>
    setChoisis((c) => (c.includes(cle) ? c.filter((x) => x !== cle) : [...c, cle]))

  return (
    <div className="detection">
      <div className="detection-choix">
        <h3 id="choix">Que doit repérer la caméra ?</h3>
        <div role="group" aria-labelledby="choix">
          {OBJETS.map((o) => (
            <button
              key={o.cle}
              type="button"
              aria-pressed={choisis.includes(o.cle)}
              onClick={() => basculer(o.cle)}
            >
              {o.nom}
            </button>
          ))}
        </div>
        <p>Illustration du principe, pas une capture du logiciel.</p>
      </div>
      <div className="detection-image">
        <img
          src={image}
          alt="Un vélo, un casque, un téléphone, une trottinette et un ballon posés au sol"
          {...dimensions}
          loading="lazy"
        />
        {OBJETS.filter((o) => choisis.includes(o.cle)).map((o) => (
          <span
            key={o.cle}
            className="cadre"
            style={{
              left: `${o.cadre[0]}%`,
              top: `${o.cadre[1]}%`,
              width: `${o.cadre[2]}%`,
              height: `${o.cadre[3]}%`,
            }}
          >
            <span>{o.nom}</span>
          </span>
        ))}
      </div>
    </div>
  )
}
