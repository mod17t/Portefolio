import { useEffect, useRef, useState } from 'react'
import { portfolio } from '../data/portfolio'

/** Trois objets, un par réalisation. Sans WebGL, des images fixes les remplacent. */
export default function Vitrine() {
  const cadre = useRef(null)
  const toile = useRef(null)
  const scene = useRef(null)
  const [fixe, setFixe] = useState(false)

  useEffect(() => {
    if (fixe) return
    let annule = false
    let observateur = null
    const calme = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const suivre = (e) => {
      const r = cadre.current.getBoundingClientRect()
      if (r.bottom < 0) return
      scene.current?.regarder((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height)
    }

    import('../scene/vitrine')
      .then(({ monterVitrine }) => (annule ? null : monterVitrine(toile.current, { calme })))
      .then((s) => {
        if (!s) return
        if (annule) return s.demonter()
        scene.current = s
        observateur = new ResizeObserver(() => {
          const r = cadre.current.getBoundingClientRect()
          const centres = [...cadre.current.querySelectorAll('.etiquette')].map((n) => {
            const b = n.getBoundingClientRect()
            return b.left - r.left + b.width / 2
          })
          s.dimensionner(r.width, toile.current.clientHeight, centres)
        })
        observateur.observe(cadre.current)
        if (!calme) window.addEventListener('pointermove', suivre, { passive: true })
      })
      .catch((erreur) => {
        console.warn('Vitrine 3D indisponible, images fixes affichées :', erreur)
        if (!annule) setFixe(true)
      })

    return () => {
      annule = true
      observateur?.disconnect()
      window.removeEventListener('pointermove', suivre)
      scene.current?.demonter()
      scene.current = null
    }
  }, [fixe])

  const activer = (i) => () => scene.current?.activer(i)

  return (
    <div className={fixe ? 'vitrine vitrine-fixe' : 'vitrine'} ref={cadre}>
      {!fixe && <canvas ref={toile} aria-hidden="true" />}
      <ul>
        {portfolio.vitrine.map((v, i) => (
          <li key={v.nom} className="etiquette">
            <a
              href={v.lien}
              onPointerEnter={activer(i)}
              onPointerLeave={activer(-1)}
              onFocus={activer(i)}
              onBlur={activer(-1)}
            >
              {fixe && <img src={v.image} alt="" />}
              <strong>{v.nom}</strong>
              <span>{v.detail}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
