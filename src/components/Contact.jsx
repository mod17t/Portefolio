import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { portfolio } from '../data/portfolio'
import Reveal from './Reveal'
import {
  MailIcon,
  SendIcon,
  GitHubIcon,
  CodewarsIcon,
  LinkedInIcon,
  DownloadIcon,
  PhoneIcon,
} from './Icons'

const EMPTY_FORM = { name: '', email: '', title: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(EMPTY_FORM)
  // idle | sending | success | error
  const [status, setStatus] = useState('idle')

  const { serviceId, templateId, publicKey } = portfolio.emailjs
  const emailjsConfigured = Boolean(serviceId && templateId && publicKey)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    if (status === 'success' || status === 'error') setStatus('idle')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    // Tant qu'EmailJS n'est pas configuré : repli sur le client mail
    if (!emailjsConfigured) {
      const subject = encodeURIComponent(`Opportunité : ${form.title}`)
      const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
      window.location.href = `mailto:${portfolio.email}?subject=${subject}&body=${body}`
      return
    }

    setStatus('sending')
    try {
      // Les clés correspondent aux variables {{name}} {{email}} {{title}} {{message}} du template
      await emailjs.send(
        serviceId,
        templateId,
        { name: form.name, email: form.email, title: form.title, message: form.message },
        { publicKey }
      )
      setStatus('success')
      setForm(EMPTY_FORM)
    } catch (error) {
      console.error('EmailJS — échec de l’envoi :', error)
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="section">
      <div className="container">
        <Reveal>
          <p className="section-kicker">Travaillons ensemble</p>
          <h2 className="section-title">Contact</h2>
        </Reveal>

        <div className="contact-grid">
          <Reveal delay={100}>
            <div className="contact-info">
              <h3>Une idée ? Un projet ?</h3>
              <p>
                Je suis toujours ouvert aux nouvelles opportunités, collaborations ou simplement
                pour échanger autour du développement web. Écrivez-moi, je réponds rapidement !
              </p>
              <a href={`mailto:${portfolio.email}`} className="contact-email">
                <MailIcon /> {portfolio.email}
              </a>
              {portfolio.phone && (
                <a href={`tel:${portfolio.phoneHref}`} className="contact-email">
                  <PhoneIcon /> {portfolio.phone}
                </a>
              )}
              <div className="contact-socials">
                {portfolio.socials.github && (
                  <a
                    href={portfolio.socials.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                  >
                    <GitHubIcon />
                  </a>
                )}
                {portfolio.socials.codewars && (
                  <a
                    href={portfolio.socials.codewars}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Codewars"
                  >
                    <CodewarsIcon />
                  </a>
                )}
                {portfolio.socials.linkedin && (
                  <a
                    href={portfolio.socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                  >
                    <LinkedInIcon />
                  </a>
                )}
              </div>
              {portfolio.cvUrl && (
                <a href={portfolio.cvUrl} target="_blank" rel="noreferrer" className="btn btn-ghost">
                  <DownloadIcon /> Télécharger mon CV
                </a>
              )}
            </div>
          </Reveal>

          <Reveal delay={200}>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-field">
                <label htmlFor="contact-name">Nom</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="Votre nom"
                  required
                  value={form.name}
                  onChange={handleChange}
                />
              </div>
              <div className="form-field">
                <label htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="votre@email.com"
                  required
                  value={form.email}
                  onChange={handleChange}
                />
              </div>
              <div className="form-field">
                <label htmlFor="contact-title">Sujet</label>
                <input
                  id="contact-title"
                  name="title"
                  type="text"
                  placeholder="Alternance, projet, question…"
                  required
                  value={form.title}
                  onChange={handleChange}
                />
              </div>
              <div className="form-field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder="Parlez-moi de votre projet…"
                  required
                  value={form.message}
                  onChange={handleChange}
                />
              </div>

              {status === 'success' && (
                <p className="form-status form-status-success" role="status">
                  Message envoyé, merci ! Je vous réponds au plus vite.
                </p>
              )}
              {status === 'error' && (
                <p className="form-status form-status-error" role="alert">
                  L'envoi a échoué. Réessayez ou écrivez-moi directement à{' '}
                  <a href={`mailto:${portfolio.email}`}>{portfolio.email}</a>.
                </p>
              )}

              <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
                <SendIcon /> {status === 'sending' ? 'Envoi en cours…' : 'Envoyer le message'}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
