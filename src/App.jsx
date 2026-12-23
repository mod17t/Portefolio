import { portfolio } from './data/portfolio'
import Entete from './components/Entete'
import Accueil from './components/Accueil'
import Experience from './components/Experience'
import Projet from './components/Projet'
import Competences from './components/Competences'
import Formation from './components/Formation'
import Contact from './components/Contact'

export default function App() {
  return (
    <>
      <a href="#contenu" className="evitement">
        Aller au contenu
      </a>
      <Entete />
      <main id="contenu">
        <Accueil />
        <Experience />
        <Projet />
        <Competences />
        <Formation />
        <Contact />
      </main>
      <footer>
        <p>
          © {new Date().getFullYear()} {portfolio.nom}. Motifs inspirés du bogolan, dessinés en code.
        </p>
      </footer>
    </>
  )
}
