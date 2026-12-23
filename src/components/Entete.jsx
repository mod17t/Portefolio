import { useEffect, useState } from 'react'
import { portfolio } from '../data/portfolio'
import Motif from './Motif'

const SECTIONS = [
  ['#experience', 'Expérience'],
  ['#detex', 'DeteX'],
  ['#competences', 'Compétences'],
  ['#formation', 'Formation'],
  ['#contact', 'Contact'],
]

export default function Entete() {
  const [ouvert, setOuvert] = useState(false)

  useEffect(() => {
    if (!ouvert) return
    const fermer = (e) => e.key === 'Escape' && setOuvert(false)
    window.addEventListener('keydown', fermer)
    return () => window.removeEventListener('keydown', fermer)
  }, [ouvert])

  return (
    <header className="entete">
      <a href="#accueil" className="marque" onClick={() => setOuvert(false)}>
        <Motif index={0} graine={3} />
        {portfolio.nom}
      </a>
      <button
        type="button"
        className="menu-bouton"
        aria-expanded={ouvert}
        aria-controls="navigation"
        onClick={() => setOuvert((o) => !o)}
      >
        {ouvert ? 'Fermer' : 'Menu'}
      </button>
      <nav id="navigation" className={ouvert ? 'ouvert' : ''} aria-label="Sections">
        {SECTIONS.map(([href, nom]) => (
          <a key={href} href={href} onClick={() => setOuvert(false)}>
            {nom}
          </a>
        ))}
      </nav>
    </header>
  )
}
