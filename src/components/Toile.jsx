import { useEffect, useRef } from 'react'
import { EPAISSEUR, composerToile } from '../lib/bogolan'

const NUIT = [29, 37, 99]
const CLAIR = [58, 73, 168]
const COTON = [243, 245, 252]
const OR = [245, 184, 46]
const FONDS = { nuit: NUIT, clair: CLAIR, coton: COTON }
const ENCRES = { nuit: COTON, clair: COTON, coton: NUIT }

const melange = (a, b, t) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(' ')})`
const freine = (t) => 1 - (1 - t) ** 3
const DUREE_TRAIT = 650

function peindreTuile(ctx, tuile, avance) {
  const { x, y, c, ton, formes, chaleur } = tuile
  ctx.fillStyle = melange(FONDS[ton], OR, chaleur)
  ctx.fillRect(x, y, c + 0.5, c + 0.5)
  if (avance <= 0) return

  const encre = melange(ENCRES[ton], NUIT, chaleur)
  ctx.fillStyle = encre
  ctx.strokeStyle = encre
  ctx.lineWidth = EPAISSEUR * c
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'

  ctx.save()
  ctx.beginPath()
  ctx.rect(x, y, c + 0.5, c + 0.5)
  ctx.clip()
  for (const f of formes) {
    ctx.beginPath()
    if (f.type === 'point') {
      ctx.arc(x + f.x * c, y + f.y * c, f.r * c * avance, 0, Math.PI * 2)
      ctx.fill()
      continue
    }
    let longueur = 0
    f.points.forEach(([px, py], i) => {
      ctx.lineTo(x + px * c, y + py * c)
      if (i) longueur += Math.hypot(px - f.points[i - 1][0], py - f.points[i - 1][1]) * c
    })
    if (f.type === 'plein') {
      ctx.closePath()
      ctx.globalAlpha = avance
      ctx.fill()
      ctx.globalAlpha = 1
    } else {
      if (avance < 1) ctx.setLineDash([longueur * avance, longueur + 1])
      ctx.stroke()
      ctx.setLineDash([])
    }
  }
  ctx.restore()
}

/** Toile peinte une fois à l'affichage ; les motifs se teintent au passage du pointeur. */
export default function Toile({ graine }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const calme = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let toile = null
    let image = 0
    let debut = performance.now()
    let peinte = calme
    let precedent = 0
    let tailleConnue = ''
    let derniereTuile = null

    const toutPeindre = (temps) => {
      ctx.fillStyle = '#141a49'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      let fini = true
      for (const t of toile.tuiles) {
        const brut = peinte ? 1 : Math.min(1, Math.max(0, (temps - debut - t.depart) / DUREE_TRAIT))
        if (brut < 1) fini = false
        peindreTuile(ctx, t, freine(brut))
      }
      ctx.fillStyle = `rgb(${COTON.join(' ')})`
      for (const l of toile.lisieres) {
        const e = Math.max(1.5, l.h * 0.2)
        ctx.fillRect(l.x, l.y + l.h * 0.22, l.l, e)
        ctx.fillRect(l.x, l.y + l.h * 0.6, l.l, e)
      }
      return fini
    }

    const boucle = (temps) => {
      image = 0
      if (!toile) return
      const ecart = Math.min(50, temps - precedent)
      precedent = temps

      if (!peinte) {
        peinte = toutPeindre(temps)
        image = requestAnimationFrame(boucle)
        return
      }
      let reste = false
      for (const t of toile.tuiles) {
        if (t.chaleur <= 0) continue
        if (t !== derniereTuile) t.chaleur = Math.max(0, t.chaleur - ecart / 1100)
        peindreTuile(ctx, t, 1)
        if (t.chaleur > 0 && t !== derniereTuile) reste = true
      }
      if (reste) image = requestAnimationFrame(boucle)
    }

    const relancer = () => {
      if (image) return
      precedent = performance.now()
      image = requestAnimationFrame(boucle)
    }

    const dimensionner = () => {
      const { width, height } = canvas.getBoundingClientRect()
      const cle = `${Math.round(width)}x${Math.round(height)}`
      if (!width || !height || cle === tailleConnue) return
      const premiere = !tailleConnue
      tailleConnue = cle
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      const unite = Math.min(150, Math.max(92, width / 5)) * dpr
      toile = composerToile(canvas.width, canvas.height, graine, unite)
      derniereTuile = null
      if (premiere) debut = performance.now()
      else peinte = true
      if (peinte) toutPeindre(performance.now())
      else {
        toutPeindre(debut)
        relancer()
      }
    }

    const survol = (e) => {
      if (!toile || !peinte) return
      const cadre = canvas.getBoundingClientRect()
      const x = ((e.clientX - cadre.left) / cadre.width) * canvas.width
      const y = ((e.clientY - cadre.top) / cadre.height) * canvas.height
      const t = toile.tuiles.find((u) => x >= u.x && x < u.x + u.c && y >= u.y && y < u.y + u.c)
      if (t === derniereTuile) return
      derniereTuile = t ?? null
      if (t) t.chaleur = 1
      relancer()
    }
    const sortie = () => {
      derniereTuile = null
      relancer()
    }

    const observateur = new ResizeObserver(dimensionner)
    observateur.observe(canvas)
    canvas.addEventListener('pointermove', survol)
    canvas.addEventListener('pointerdown', survol)
    canvas.addEventListener('pointerleave', sortie)
    return () => {
      cancelAnimationFrame(image)
      observateur.disconnect()
      canvas.removeEventListener('pointermove', survol)
      canvas.removeEventListener('pointerdown', survol)
      canvas.removeEventListener('pointerleave', sortie)
    }
  }, [graine])

  return <canvas ref={ref} className="toile" aria-hidden="true" />
}
