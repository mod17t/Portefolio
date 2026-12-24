import Accueil from './components/Accueil'
import Parcours from './components/Parcours'
import Competences from './components/Competences'
import APropos from './components/APropos'
import Contact from './components/Contact'
import Fil from './components/Fil'

export default function App() {
  return (
    <div className="page">
      <a href="#parcours" className="evitement">
        Aller au contenu
      </a>
      <Accueil />
      <main>
        <Parcours />
        <Competences />
        <APropos />
        <Contact />
      </main>
      <Fil />
    </div>
  )
}
