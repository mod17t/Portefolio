import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { portfolio } from '../data/portfolio'
import BandeNom from './BandeNom'

const VIDE = { name: '', email: '', title: '', message: '' }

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
      await emailjs.send(serviceId, templateId, form, { publicKey })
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
    <section id="contact" className="section indigo contact">
      <div className="contact-texte">
        <h2>Écrivez-moi</h2>
        <p className="grand">
          <a href={`mailto:${portfolio.email}`} className="lien">
            {portfolio.email}
          </a>
        </p>
        <p className="liens">
          {portfolio.liens.map((l) => (
            <a key={l.url} href={l.url} className="lien" target="_blank" rel="noreferrer">
              {l.nom}
            </a>
          ))}
        </p>
      </div>

      <form onSubmit={envoyer}>
        {champ('name', 'Votre nom', { type: 'text', autoComplete: 'name', maxLength: 60 })}
        <div className="signature">
          <BandeNom nom={form.name.trim().slice(0, 18) || portfolio.nom} />
          <p>
            {form.name.trim()
              ? 'Votre nom, une lettre par motif.'
              : 'Mon nom, une lettre par motif. Écrivez le vôtre pour voir sa bande.'}
          </p>
        </div>
        {champ('email', 'Votre e-mail', { type: 'email', autoComplete: 'email' })}
        {champ('title', 'Sujet', { type: 'text' })}
        <div className="champ">
          <label htmlFor="c-message">Message</label>
          <textarea id="c-message" name="message" rows={5} required value={form.message} onChange={changer} />
        </div>
        <button type="submit" className="bouton" disabled={etat === 'envoi'}>
          {etat === 'envoi' ? 'Envoi en cours…' : 'Envoyer le message'}
        </button>
        <p className="retour" role="status">
          {etat === 'envoye' && 'Message envoyé. Je vous réponds par e-mail.'}
          {etat === 'erreur' && (
            <>
              Le message n’est pas parti. Réessayez, ou écrivez directement à{' '}
              <a href={`mailto:${portfolio.email}`}>{portfolio.email}</a>.
            </>
          )}
        </p>
      </form>
    </section>
  )
}
