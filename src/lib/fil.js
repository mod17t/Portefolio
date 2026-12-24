// Le fil : une rivière qui part du titre et traverse toute la page jusqu'au contact.
// Elle avance au défilement et révèle chaque étape à son passage.
//
// Elle relie, dans l'ordre de la page, les éléments marqués data-fil :
//   "point"   : elle passe par leur centre ;
//   "passage" : elle les traverse de haut en bas, au milieu (sur mobile, elle longe leur gauche).
// Ne pas animer la position de ces éléments ni de leurs parents : le tracé la mesure.
const PAS = 900
const MOBILE = 800 // même seuil que dans index.css
const RAIL = 12 // axe du fil sur mobile, depuis le bord du contenu

export function monterFil(svg, { calme }) {
  const [fond, trait] = svg.children
  const page = svg.parentElement
  const jalons = [...page.querySelectorAll('[data-fil]')]
  const titre = page.querySelector('.titre span')
  const accueil = page.querySelector('.accueil')
  const haut = page.querySelector('.haut')

  let longueur = 1
  let hauteurs = [] // hauteur atteinte par le fil à chaque pas
  let etapes = [] // { element, y }
  let avance = 0
  let image = 0

  const peindre = () => {
    if (calme) avance = 1
    trait.style.strokeDashoffset = longueur * (1 - avance)
    const y = hauteurs[Math.round(avance * PAS)]
    // Des attributs et non des classes : React réécrit className quand une étape s'ouvre
    for (const { element, y: repere } of etapes) {
      const atteinte = y >= repere - 2
      element.toggleAttribute('data-atteinte', atteinte)
      if (atteinte) element.toggleAttribute('data-passee', true) // reste visible si l'on remonte
    }
  }

  const tracer = () => {
    const mobile = window.innerWidth <= MOBILE
    const base = page.getBoundingClientRect()
    const points = []
    etapes = []
    for (const jalon of jalons) {
      if (!jalon.getClientRects().length) continue // masqué sur mobile
      const r = jalon.getBoundingClientRect()
      const y = r.top - base.top
      if (jalon.dataset.fil === 'passage') {
        const x = r.left - base.left + (mobile ? RAIL : r.width / 2)
        if (mobile) points.push([x, y + r.height / 2])
        else points.push([x, y], [x, y + r.height])
      } else {
        points.push([r.left - base.left + r.width / 2, y + r.height / 2])
        const element = jalon.closest('[data-etape]')
        if (element) etapes.push({ element, y: y + r.height / 2 })
      }
    }

    const [x1, y1] = points[0]
    const bas = haut.getBoundingClientRect().bottom - base.top
    let d
    if (mobile) {
      // Le fil naît sous le bouton d'accueil (large de 106px, à 56px du bas)
      const xb = accueil.getBoundingClientRect().left - base.left + 53
      const yb = bas - 38
      const k = (y1 - yb) / 2
      d = `M${xb} ${yb}C${xb} ${yb + k} ${x1} ${y1 - k} ${x1} ${y1}`
    } else {
      const t = titre.getBoundingClientRect()
      const x0 = t.right - base.left + 22
      const y0 = t.top + t.height / 2 - base.top + 1
      const droite = accueil.getBoundingClientRect().right - base.left - 40
      d = `M${x0} ${y0}C${x0 + (droite - x0) * 0.55} ${y0} ${droite} ${y0 - 46} ${droite} ${y0 + 100}`
      d += `C${droite} ${bas + 10} ${x1} ${bas - 150} ${x1} ${y1}`
    }
    points.slice(1).forEach(([x, y], i) => {
      const [xa, ya] = points[i]
      const k = (y - ya) / 2
      d += `C${xa} ${ya + k} ${x} ${y - k} ${x} ${y}`
    })

    fond.setAttribute('d', d)
    trait.setAttribute('d', d)
    longueur = trait.getTotalLength()
    trait.style.strokeDasharray = `${longueur} ${longueur}`
    let max = 0
    hauteurs = Array.from({ length: PAS + 1 }, (_, i) => {
      max = Math.max(max, trait.getPointAtLength((longueur * i) / PAS).y)
      return max
    })
    peindre()
  }

  const but = () => {
    const vue = window.scrollY + window.innerHeight
    if (vue >= document.documentElement.scrollHeight - 4) return 1
    const y = window.scrollY + window.innerHeight * 0.68
    const i = hauteurs.findIndex((h) => h >= y)
    return i < 0 ? 1 : i / PAS
  }

  const animer = () => {
    const ecart = but() - avance
    avance += Math.abs(ecart) < 0.0004 ? ecart : ecart * 0.075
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
  taille.observe(titre)
  window.addEventListener('scroll', suivre, { passive: true })

  return () => {
    clearTimeout(depart)
    cancelAnimationFrame(image)
    taille.disconnect()
    window.removeEventListener('scroll', suivre)
  }
}
