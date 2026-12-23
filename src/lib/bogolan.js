// Motifs géométriques inspirés du bogolan.
// Chaque motif est décrit dans un carré de 1 × 1, puis légèrement déformé
// pour garder l'irrégularité d'un trait peint à la main.

const trait = (...points) => ({ type: 'trait', points })
const plein = (...points) => ({ type: 'plein', points })
const point = (x, y, r = 0.07) => ({ type: 'point', x, y, r })

export const MOTIFS = [
  {
    nom: 'losange',
    formes: [
      trait([0.5, 0.06], [0.94, 0.5], [0.5, 0.94], [0.06, 0.5], [0.5, 0.06]),
      trait([0.5, 0.28], [0.72, 0.5], [0.5, 0.72], [0.28, 0.5], [0.5, 0.28]),
      point(0.5, 0.5, 0.06),
    ],
  },
  {
    nom: 'croix',
    formes: [
      trait([0.5, 0.1], [0.5, 0.9]),
      trait([0.1, 0.5], [0.9, 0.5]),
      point(0.24, 0.24),
      point(0.76, 0.24),
      point(0.24, 0.76),
      point(0.76, 0.76),
    ],
  },
  {
    nom: 'zigzag',
    formes: [0.2, 0.5, 0.8].map((y) =>
      trait([0, y + 0.1], [0.25, y - 0.1], [0.5, y + 0.1], [0.75, y - 0.1], [1, y + 0.1]),
    ),
  },
  {
    nom: 'chevron',
    formes: [0.12, 0.38, 0.64].map((y) => trait([0.08, y], [0.5, y + 0.26], [0.92, y])),
  },
  {
    nom: 'points',
    formes: [0.2, 0.5, 0.8].flatMap((y) => [0.2, 0.5, 0.8].map((x) => point(x, y, 0.075))),
  },
  {
    nom: 'sablier',
    formes: [
      plein([0.12, 0.1], [0.88, 0.1], [0.5, 0.5]),
      plein([0.12, 0.9], [0.88, 0.9], [0.5, 0.5]),
    ],
  },
  {
    nom: 'échelle',
    formes: [
      trait([0.2, 0], [0.2, 1]),
      trait([0.8, 0], [0.8, 1]),
      ...[0.17, 0.5, 0.83].map((y) => trait([0.2, y], [0.8, y])),
    ],
  },
  {
    nom: 'étoile',
    formes: [
      trait([0.14, 0.14], [0.86, 0.86]),
      trait([0.86, 0.14], [0.14, 0.86]),
      trait([0.5, 0.08], [0.5, 0.92]),
    ],
  },
  {
    nom: 'spirale',
    formes: [
      trait([0.12, 0.9], [0.12, 0.12], [0.88, 0.12], [0.88, 0.88], [0.36, 0.88], [0.36, 0.38], [0.64, 0.38], [0.64, 0.62]),
    ],
  },
  {
    nom: 'triangles',
    formes: [0.04, 0.54].flatMap((y) => [
      plein([0.02, y + 0.4], [0.25, y], [0.48, y + 0.4]),
      plein([0.52, y + 0.4], [0.75, y], [0.98, y + 0.4]),
    ]),
  },
  {
    nom: 'filet',
    formes: [
      trait([0, 0.5], [0.5, 0], [1, 0.5], [0.5, 1], [0, 0.5]),
      trait([0, 0], [1, 1]),
      trait([1, 0], [0, 1]),
    ],
  },
  {
    nom: 'peigne',
    formes: [
      trait([0.06, 0.16], [0.94, 0.16]),
      ...[0.14, 0.38, 0.62, 0.86].map((x) => trait([x, 0.16], [x, 0.9])),
    ],
  },
  {
    nom: 'carré',
    formes: [
      trait([0.1, 0.1], [0.9, 0.1], [0.9, 0.9], [0.1, 0.9], [0.1, 0.1]),
      plein([0.36, 0.36], [0.64, 0.36], [0.64, 0.64], [0.36, 0.64]),
    ],
  },
]

export const EPAISSEUR = 0.095

/** Générateur pseudo-aléatoire : la même graine redonne toujours le même tissu. */
export function hasard(graine) {
  let a = graine >>> 0
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Formes d'un motif, avec un léger tremblé propre à chaque graine. */
export function formesDuMotif(index, graine) {
  const alea = hasard(graine * 131 + index)
  const bouge = (v) => v + (alea() - 0.5) * 0.045
  return MOTIFS[index].formes.map((forme) =>
    forme.type === 'point'
      ? { ...forme, x: bouge(forme.x), y: bouge(forme.y), r: forme.r * (0.85 + alea() * 0.35) }
      : { ...forme, points: forme.points.map(([x, y]) => [bouge(x), bouge(y)]) },
  )
}

const TONS = ['nuit', 'nuit', 'nuit', 'clair', 'clair', 'coton']

/** Compose une toile : des bandes verticales cousues, découpées en blocs de motifs. */
export function composerToile(largeur, hauteur, graine, unite) {
  const alea = hasard(graine)
  const choisir = (liste) => liste[Math.floor(alea() * liste.length)]
  const nbBandes = Math.max(2, Math.round(largeur / unite))
  const bande = largeur / nbBandes
  const couture = Math.max(2, bande * 0.025)
  const tuiles = []
  const lisieres = []
  let voisins = []

  for (let b = 0; b < nbBandes; b++) {
    const x0 = b * bande + couture / 2
    const l = bande - couture
    let y = -alea() * bande * 0.8
    let motif = -1
    let ton = ''
    const blocs = []

    while (y < hauteur) {
      const colonnes = choisir([1, 1, 2, 2, 3])
      const cote = l / colonnes
      const rangs = colonnes === 1 ? choisir([1, 1, 2]) : choisir([1, 2, 3])
      const hBloc = cote * rangs

      const occupe = voisins.filter((v) => v.y < y + hBloc && v.y + v.h > y)
      let essais = 0
      let m, t
      do {
        m = Math.floor(alea() * MOTIFS.length)
        t = choisir(TONS)
        essais++
      } while (
        essais < 20 &&
        (m === motif || t === ton || occupe.some((v) => v.motif === m || (t === 'coton' && v.ton === t)))
      )
      motif = m
      ton = t
      blocs.push({ y, h: hBloc, motif, ton })

      for (let r = 0; r < rangs; r++) {
        for (let c = 0; c < colonnes; c++) {
          const ty = y + r * cote
          if (ty > hauteur || ty + cote < 0) continue
          tuiles.push({
            x: x0 + c * cote,
            y: ty,
            c: cote,
            ton,
            formes: formesDuMotif(motif, Math.floor(alea() * 1e6)),
            depart: b * 70 + (Math.max(0, ty) / hauteur) * 600,
            chaleur: 0,
          })
        }
      }
      y += hBloc

      const hLisiere = bande * choisir([0.1, 0.16])
      lisieres.push({ x: x0, y, l, h: hLisiere })
      y += hLisiere
    }
    voisins = blocs
  }
  return { tuiles, lisieres }
}

/** Chaque lettre a son motif : 13 motifs × 2 teintes = 26 lettres. */
export function motifsDuNom(nom) {
  return [...nom.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()].map((lettre) => {
    const i = lettre.charCodeAt(0) - 97
    if (i < 0 || i > 25) return { espace: true }
    return { index: i % 13, inverse: i >= 13, graine: i + 1 }
  })
}
