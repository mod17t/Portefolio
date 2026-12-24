import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { portfolio } from '../data/portfolio'
import Liens from './Liens'

const VIDE = { name: '', email: '', message: '' }
const SUJET = 'Message depuis le portfolio'

export default function Contact() {
  const [form, setForm] = useState(VIDE)
  const [etat, setEtat] = useState('repos') // repos | envoi | envoye | erreur

  const changer = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    if (etat !== 'envoi') setEtat('repos')
  }

  const envoyer = async (e) => {
    e.preventDefault()
    const { serviceId, templateId, publicKey } = portfolio.emailjs
    setEtat('envoi')
    try {
      // Les clés correspondent aux variables {{name}} {{email}} {{title}} {{message}} du modèle EmailJS
      await emailjs.send(serviceId, templateId, { ...form, title: SUJET }, { publicKey })
      setEtat('envoye')
      setForm(VIDE)
    } catch (erreur) {
      console.error('EmailJS, échec de l’envoi :', erreur)
      setEtat('erreur')
    }
  }

  const champ = (name, label, props) => (
    <div className="champ">
      <label htmlFor={`c-${name}`}>{label}</label>
      <input id={`c-${name}`} name={name} required value={form[name]} onChange={changer} {...props} />
    </div>
  )

  return (
    <section className="bas" id="contact">
      <div className="cadre contact">
        <div>
          <h2 data-etape>
            Me contacter
            <span className="point" data-fil="point" aria-hidden="true" />
          </h2>
          <div data-apparait>
            <a className="email" href={`mailto:${portfolio.email}`}>
              {portfolio.email}
            </a>
            <Liens liens={portfolio.liens} />
          </div>
        </div>

        <form onSubmit={envoyer} data-apparait style={{ '--rang': 1 }}>
          {champ('name', 'Nom', { type: 'text', autoComplete: 'name', maxLength: 60 })}
          {champ('email', 'E\u2060-\u2060mail', { type: 'email', autoComplete: 'email' })}
          <div className="champ">
            <label htmlFor="c-message">Message</label>
            <textarea id="c-message" name="message" required value={form.message} onChange={changer} />
          </div>
          <button type="submit" className="bouton" disabled={etat === 'envoi'}>
            {etat === 'envoi' ? 'Envoi en cours…' : 'Envoyer le message'}
          </button>
          <p className="retour" role="status">
            {etat === 'envoye' && 'Message envoyé, merci\u00a0! Je vous répondrai par e-mail.'}
            {etat === 'erreur' && (
              <>
                Le message n’est pas parti. Réessayez, ou écrivez-moi directement à{' '}
                <a href={`mailto:${portfolio.email}`}>{portfolio.email}</a>.
              </>
            )}
          </p>
        </form>
      </div>
      <footer className="cadre">
        © {new Date().getFullYear()} {portfolio.nom}, Lyon
      </footer>
    </section>
  )
}
