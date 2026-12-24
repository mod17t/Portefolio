import { useEffect, useRef } from 'react'
import { monterApparitions } from './lib/apparitions'
import Accueil from './components/Accueil'
import Parcours from './components/Parcours'
import Competences from './components/Competences'
import Langues from './components/Langues'
import Passions from './components/Passions'
import Contact from './components/Contact'
import Fil from './components/Fil'

export default function App() {
  const page = useRef(null)
  useEffect(() => monterApparitions(page.current), [])

  return (
    <div className="page" ref={page}>
      <a href="#parcours" className="evitement">
        Aller au contenu
      </a>
      <Accueil />
      <main>
        <Parcours />
        <Competences />
        <Langues />
        <Passions />
        <Contact />
      </main>
      <Fil />
    </div>
  )
}
