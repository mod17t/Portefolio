import { portfolio } from '../data/portfolio'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>
          © {new Date().getFullYear()} {portfolio.name} — Tous droits réservés.
        </p>
        <p className="footer-made">
          Conçu et développé avec <span aria-hidden="true">⚛️</span> ReactJS
        </p>
      </div>
    </footer>
  )
}
