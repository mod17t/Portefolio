// Le fil : une courbe qui part du titre, traverse l'accueil puis relie les étapes
// du parcours. Elle se dessine au défilement.
const PAS = 400
const MOBILE = 800 // même seuil que dans index.css

export function monterFil(svg, { calme }) {
  const [fond, trait] = svg.children
  const page = svg.parentElement
  const trouver = (s) => page.querySelector(s)
  const etapes = [...page.querySelectorAll('.etape')]

  let longueur = 1
  let hauteurs = [] // hauteur atteinte par le fil à chaque pas
  let reperes = [] // hauteur de chaque étape
  let avance = 0
  let image = 0

  const peindre = () => {
    if (calme) avance = 1
    trait.style.strokeDashoffset = longueur * (1 - avance)
    const y = hauteurs[Math.round(avance * PAS)]
    // Un attribut et non une classe : React réécrit className quand une étape s'ouvre
    etapes.forEach((e, i) => e.toggleAttribute('data-atteinte', y >= reperes[i] - 2))
  }

  const tracer = () => {
    const base = page.getBoundingClientRect()
    const centre = (e) => {
      const r = e.getBoundingClientRect()
      return [r.left + r.width / 2 - base.left, r.top + r.height / 2 - base.top]
    }
    const points = etapes.map((e) => centre(e.querySelector('.point')))
    const bas = trouver('.haut').getBoundingClientRect().bottom - base.top
    const [x1, y1] = points[0]
    let d

    if (window.innerWidth > MOBILE) {
      const titre = trouver('.titre span').getBoundingClientRect()
      const x0 = titre.right - base.left + 22
      const y0 = titre.top + titre.height / 2 - base.top + 1
      const droite = trouver('.accueil').getBoundingClientRect().right - base.left - 40
      d = `M${x0} ${y0}C${x0 + (droite - x0) * 0.55} ${y0} ${droite} ${y0 - 46} ${droite} ${y0 + 100}`
      d += `C${droite} ${bas + 10} ${x1} ${bas - 150} ${x1} ${y1}`
    } else {
      d = `M${x1} ${bas}L${x1} ${y1}`
    }

    const fin = trouver('.parcours').getBoundingClientRect().bottom - base.top
    let a = points[0]
    for (const b of [...points.slice(1), [points.at(-1)[0], fin]]) {
      const k = (b[1] - a[1]) / 2
      d += `C${a[0]} ${a[1] + k} ${b[0]} ${b[1] - k} ${b[0]} ${b[1]}`
      a = b
    }

    fond.setAttribute('d', d)
    trait.setAttribute('d', d)
    longueur = trait.getTotalLength()
    trait.style.strokeDasharray = `${longueur} ${longueur}`
    let max = 0
    hauteurs = Array.from({ length: PAS + 1 }, (_, i) => {
      max = Math.max(max, trait.getPointAtLength((longueur * i) / PAS).y)
      return max
    })
    reperes = points.map((p) => p[1])
    peindre()
  }

  const but = () => {
    const vue = window.scrollY + window.innerHeight
    if (vue >= document.documentElement.scrollHeight - 4) return 1
    const y = window.scrollY + window.innerHeight * 0.66
    const i = hauteurs.findIndex((h) => h >= y)
    return i < 0 ? 1 : i / PAS
  }

  const animer = () => {
    const ecart = but() - avance
    avance += Math.abs(ecart) < 0.0008 ? ecart : ecart * 0.075
    peindre()
    image = avance === but() ? 0 : requestAnimationFrame(animer)
  }
  const lancer = () => {
    if (!calme && !image) image = requestAnimationFrame(animer)
  }

  tracer()
  // Un temps d'attente pour laisser le nom s'animer d'abord
  let pret = false
  const depart = setTimeout(() => {
    pret = true
    lancer()
  }, 500)
  const suivre = () => pret && lancer()
  const taille = new ResizeObserver(() => {
    tracer()
    suivre()
  })
  taille.observe(page)
  // Le titre change de largeur quand Montserrat arrive : le départ du fil doit suivre
  taille.observe(trouver('.titre span'))
  window.addEventListener('scroll', suivre, { passive: true })

  return () => {
    clearTimeout(depart)
    cancelAnimationFrame(image)
    taille.disconnect()
    window.removeEventListener('scroll', suivre)
  }
}
