// Objets 3D de la vitrine, construits en code (aucun modèle externe).
// Convention : le sol est à y = 0, chaque objet fait environ 2,5 unités de large.
import {
  CatmullRomCurve3,
  CircleGeometry,
  CylinderGeometry,
  DoubleSide,
  ExtrudeGeometry,
  Group,
  LatheGeometry,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  PlaneGeometry,
  Shape,
  SphereGeometry,
  TorusGeometry,
  TubeGeometry,
  Vector2,
  Vector3,
} from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

export const COULEURS = {
  encre: '#10333b',
  tomate: '#ee4b2b',
  soleil: '#ffbe2e',
  menthe: '#7fd1b0',
  ciel: '#4f8df7',
  blanc: '#f8fafa',
  orange: '#f58634',
}

const plastique = (color, options) =>
  new MeshPhysicalMaterial({ color, roughness: 0.38, clearcoat: 0.55, clearcoatRoughness: 0.25, ...options })
const mat = (color) => new MeshStandardMaterial({ color, roughness: 0.75 })
const verre = () => new MeshPhysicalMaterial({ color: '#17414b', roughness: 0.08, clearcoat: 1 })

function piece(geometrie, materiau, x = 0, y = 0, z = 0) {
  const m = new Mesh(geometrie, materiau)
  m.position.set(x, y, z)
  m.castShadow = true
  m.receiveShadow = true
  return m
}

const boite = (l, h, p, r, materiau, x, y, z) =>
  piece(new RoundedBoxGeometry(l, h, p, 5, r), materiau, x, y, z)

/** Tube suivant une suite de points. */
function tube(points, rayon, materiau, tendu = true) {
  const g = new Group()
  if (!tendu) {
    g.add(piece(new TubeGeometry(new CatmullRomCurve3(points), 48, rayon, 12), materiau))
    return g
  }
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1]
    const b = points[i]
    const m = piece(new CylinderGeometry(rayon, rayon, a.distanceTo(b), 14), materiau)
    m.position.copy(a).add(b).multiplyScalar(0.5)
    m.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), b.clone().sub(a).normalize())
    g.add(m)
  }
  points.forEach((p) => g.add(piece(new SphereGeometry(rayon, 14, 10), materiau, p.x, p.y, p.z)))
  return g
}

const v = (x, y, z = 0) => new Vector3(x, y, z)

function roue(rayon, largeur, moyeu) {
  const g = new Group()
  const pneu = piece(new CylinderGeometry(rayon, rayon, largeur, 40), mat('#1d2b30'))
  pneu.rotation.x = Math.PI / 2
  const jante = piece(new CylinderGeometry(rayon * 0.58, rayon * 0.58, largeur + 0.03, 32), plastique(moyeu))
  jante.rotation.x = Math.PI / 2
  g.add(pneu, jante)
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2
    const trou = piece(new CylinderGeometry(rayon * 0.09, rayon * 0.09, largeur + 0.05, 12), mat('#1d2b30'))
    trou.rotation.x = Math.PI / 2
    trou.position.set(Math.cos(a) * rayon * 0.34, Math.sin(a) * rayon * 0.34, 0)
    g.add(trou)
  }
  return g
}

export function camionnette() {
  const g = new Group()
  const rouge = plastique(COULEURS.tomate)
  const L = 1.34 // largeur de la caisse
  const b = 0.13

  const s = new Shape()
  s.moveTo(-1.45, 0.3)
  s.lineTo(-1.5, 1.38)
  s.quadraticCurveTo(-1.5, 1.6, -1.28, 1.6)
  s.lineTo(0.42, 1.6)
  s.quadraticCurveTo(0.62, 1.6, 0.74, 1.44)
  s.lineTo(1.06, 0.98)
  s.quadraticCurveTo(1.44, 0.94, 1.52, 0.78)
  s.lineTo(1.55, 0.3)
  s.lineTo(1.3, 0.3)
  s.absarc(0.93, 0.3, 0.37, 0, Math.PI, false)
  s.lineTo(-0.5, 0.3)
  s.absarc(-0.87, 0.3, 0.37, 0, Math.PI, false)
  s.closePath()
  const caisse = new ExtrudeGeometry(s, {
    depth: L - 2 * b,
    bevelThickness: b,
    bevelSize: b,
    bevelOffset: -b,
    bevelSegments: 8,
    curveSegments: 24,
  })
  caisse.translate(0, 0, -(L - 2 * b) / 2)
  g.add(piece(caisse, rouge))

  // Vitre latérale et bande blanche
  const vitre = new Shape()
  vitre.moveTo(0.02, 1.02)
  vitre.lineTo(0.02, 1.38)
  vitre.quadraticCurveTo(0.02, 1.43, 0.08, 1.43)
  vitre.lineTo(0.42, 1.43)
  vitre.quadraticCurveTo(0.53, 1.43, 0.6, 1.34)
  vitre.lineTo(0.8, 1.02)
  vitre.closePath()
  for (const cote of [1, -1]) {
    const f = piece(new ExtrudeGeometry(vitre, { depth: 0.012, bevelEnabled: false }), verre())
    f.position.z = cote * (L / 2 + 0.002) - (cote < 0 ? 0.012 : 0)
    g.add(f)
    g.add(boite(1.18, 0.5, 0.03, 0.014, plastique(COULEURS.blanc), -0.78, 1.13, cote * (L / 2)))
    g.add(boite(0.13, 0.035, 0.05, 0.015, plastique(COULEURS.blanc), 0.1, 0.86, cote * (L / 2 + 0.01)))
  }

  // Pare-brise, posé sur la pente du capot
  const pare = piece(new RoundedBoxGeometry(0.46, 0.03, L - 0.3, 4, 0.014), verre())
  pare.position.set(0.915, 1.225, 0)
  pare.rotation.z = -Math.atan2(0.46, 0.32)
  g.add(pare)

  for (const z of [0.44, -0.44]) {
    const phare = piece(new SphereGeometry(0.105, 24, 16), plastique('#fff3cf'), 1.5, 0.7, z)
    phare.scale.x = 0.45
    g.add(phare)
  }
  g.add(boite(0.16, 0.16, L - 0.06, 0.07, plastique(COULEURS.encre), 1.53, 0.38, 0))
  g.add(boite(0.14, 0.16, L - 0.06, 0.06, plastique(COULEURS.encre), -1.46, 0.38, 0))

  const roues = []
  for (const x of [0.93, -0.87]) {
    for (const z of [0.54, -0.54]) {
      const r = roue(0.3, 0.24, COULEURS.blanc)
      r.position.set(x, 0.3, z)
      roues.push(r)
      g.add(r)
    }
  }
  g.userData.roues = roues
  return g
}

/** Écran de bureau. `image` est la texture affichée. */
export function ecran(image) {
  const g = new Group()
  const blanc = plastique(COULEURS.blanc)
  g.add(boite(2.62, 1.58, 0.13, 0.06, blanc, 0, 1.36, 0))
  const dalle = new Mesh(
    new PlaneGeometry(2.48, 1.395),
    new MeshBasicMaterial({ map: image, color: image ? '#ffffff' : COULEURS.menthe, toneMapped: false }),
  )
  dalle.position.set(0, 1.375, 0.068)
  g.add(dalle)
  const pied = boite(0.34, 0.75, 0.09, 0.04, blanc, 0, 0.42, -0.1)
  pied.rotation.x = 0.12
  g.add(pied)
  g.add(boite(0.98, 0.07, 0.62, 0.034, blanc, 0, 0.035, 0))
  return g
}

/** Caméra de surveillance. `userData.tete` s'oriente avec lookAt. */
export function camera() {
  const g = new Group()
  const blanc = plastique(COULEURS.blanc)
  const encre = plastique(COULEURS.encre)

  g.add(piece(new CylinderGeometry(0.46, 0.5, 0.1, 48), blanc, 0, 0.05, 0))
  g.add(piece(new CylinderGeometry(0.095, 0.095, 0.78, 24), blanc, 0, 0.45, 0))
  g.add(piece(new SphereGeometry(0.17, 28, 20), encre, 0, 0.88, 0))

  const tete = new Group()
  tete.position.set(0, 1.28, 0)
  const profil = [
    [0, -0.95], [0.3, -0.95], [0.38, -0.91], [0.42, -0.82], [0.42, 0.7], [0.4, 0.76], [0.36, 0.76], [0.35, 0.68], [0, 0.68],
  ].map(([x, y]) => new Vector2(x, y))
  const corps = piece(new LatheGeometry(profil, 56), blanc)
  corps.material.side = DoubleSide
  corps.rotation.x = Math.PI / 2
  tete.add(corps)

  const visiere = piece(new CylinderGeometry(0.475, 0.475, 1.62, 48, 1, true, -1.15, 2.3), plastique(COULEURS.soleil, { side: DoubleSide }))
  visiere.rotation.x = Math.PI / 2
  visiere.rotation.y = Math.PI
  visiere.position.z = 0.12
  tete.add(visiere)

  const face = piece(new CircleGeometry(0.352, 48), verre(), 0, 0, 0.69)
  tete.add(face)
  const bague = piece(new TorusGeometry(0.2, 0.035, 16, 48), encre, 0, 0, 0.7)
  tete.add(bague)
  const lentille = piece(
    new SphereGeometry(0.185, 32, 20, 0, Math.PI * 2, 0, Math.PI / 2),
    new MeshPhysicalMaterial({ color: '#2a6fd0', roughness: 0.04, clearcoat: 1, metalness: 0.2 }),
    0, 0, 0.68,
  )
  lentille.rotation.x = Math.PI / 2
  lentille.scale.y = 0.5
  tete.add(lentille)
  const reflet = new Mesh(new CircleGeometry(0.035, 20), new MeshBasicMaterial({ color: '#ffffff' }))
  reflet.position.set(-0.06, 0.07, 0.79)
  tete.add(reflet)
  const voyant = new Mesh(new CircleGeometry(0.026, 20), new MeshBasicMaterial({ color: COULEURS.tomate }))
  voyant.position.set(0, -0.285, 0.694)
  tete.add(voyant)

  g.add(tete)
  g.userData.tete = tete
  return g
}

export function ballon(r = 0.42) {
  const g = new Group()
  g.add(piece(new SphereGeometry(r, 48, 32), new MeshStandardMaterial({ color: COULEURS.orange, roughness: 0.65 })))
  const noir = mat('#26343a')
  const e = r * 0.022
  const a = piece(new TorusGeometry(r, e, 10, 72), noir)
  const b = piece(new TorusGeometry(r, e, 10, 72), noir)
  b.rotation.y = Math.PI / 2
  g.add(a, b)
  for (const s of [1, -1]) {
    const c = piece(new TorusGeometry(r * 0.8, e, 10, 64), noir, s * r * 0.6, 0, 0)
    c.rotation.y = Math.PI / 2
    g.add(c)
  }
  g.position.y = r
  const socle = new Group()
  socle.add(g)
  return socle
}

// --- Objets que DeteX sait chercher ---

export function casque() {
  const g = new Group()
  const jaune = plastique(COULEURS.soleil)
  const dome = piece(new SphereGeometry(0.5, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), jaune, 0, 0.08, 0)
  dome.scale.set(1.2, 0.98, 0.98)
  g.add(dome)
  const bord = piece(new CylinderGeometry(0.56, 0.6, 0.07, 48), jaune, 0.05, 0.06, 0)
  bord.scale.x = 1.26
  g.add(bord)
  for (const z of [-0.17, 0, 0.17]) {
    const nervure = piece(new TorusGeometry(0.5, 0.035, 12, 48, Math.PI), jaune, 0, 0.09, z)
    nervure.scale.set(1.2, z ? 0.93 : 1.02, 1)
    g.add(nervure)
  }
  return g
}

export function telephone() {
  const g = new Group()
  const t = new Group()
  t.add(boite(0.62, 1.24, 0.08, 0.038, plastique(COULEURS.encre), 0, 0.64, 0))
  const dalle = new Mesh(new PlaneGeometry(0.54, 1.14), new MeshBasicMaterial({ color: COULEURS.ciel }))
  dalle.position.set(0, 0.64, 0.0415)
  t.add(dalle)
  const barre = (l, y, c) => {
    const m = new Mesh(new PlaneGeometry(l, 0.13), new MeshBasicMaterial({ color: c }))
    m.position.set(0, y, 0.043)
    t.add(m)
  }
  barre(0.42, 0.94, '#ffffff')
  barre(0.42, 0.76, '#cfe0ff')
  barre(0.42, 0.58, '#cfe0ff')
  t.rotation.x = -0.16
  g.add(t)
  g.add(boite(0.5, 0.06, 0.34, 0.028, plastique(COULEURS.blanc), 0, 0.03, 0.02))
  return g
}

export function velo() {
  const g = new Group()
  const cadre = plastique(COULEURS.tomate)
  const noir = mat('#26343a')
  const metal = new MeshStandardMaterial({ color: '#c9d5d8', roughness: 0.3, metalness: 0.6 })
  for (const x of [-0.82, 0.86]) {
    g.add(piece(new TorusGeometry(0.5, 0.045, 14, 60), noir, x, 0.545, 0))
    for (let i = 0; i < 6; i++) {
      const rayon = piece(new CylinderGeometry(0.008, 0.008, 1, 6), metal, x, 0.545, 0)
      rayon.rotation.z = (i / 6) * Math.PI
      g.add(rayon)
    }
  }
  const [arr, ped, selle, dir, av] = [v(-0.82, 0.545), v(-0.08, 0.5), v(-0.3, 1.16), v(0.58, 1.18), v(0.86, 0.545)]
  g.add(tube([arr, ped, selle, arr], 0.034, cadre), tube([selle, dir, ped], 0.04, cadre))
  g.add(tube([v(0.52, 1.36), dir, av], 0.034, cadre), tube([selle, v(-0.34, 1.32)], 0.026, metal))
  g.add(boite(0.42, 0.075, 0.18, 0.035, noir, -0.35, 1.36, 0))
  g.add(tube([v(0.6, 1.42, -0.3), v(0.52, 1.38, 0), v(0.6, 1.42, 0.3)], 0.028, noir))
  const plateau = piece(new CylinderGeometry(0.13, 0.13, 0.05, 28), metal, -0.08, 0.5, 0.05)
  plateau.rotation.x = Math.PI / 2
  g.add(plateau, tube([v(-0.08, 0.5, 0.1), v(0.08, 0.3, 0.1)], 0.02, noir))
  g.add(boite(0.18, 0.04, 0.12, 0.018, noir, 0.08, 0.29, 0.17))
  return g
}

export function trottinette() {
  const g = new Group()
  const corps = plastique(COULEURS.menthe)
  const noir = mat('#26343a')
  g.add(boite(1.1, 0.09, 0.28, 0.04, corps, -0.08, 0.2, 0))
  g.add(boite(0.85, 0.02, 0.2, 0.009, noir, -0.12, 0.25, 0))
  for (const x of [-0.72, 0.68]) {
    const r = roue(0.16, 0.09, COULEURS.blanc)
    r.position.set(x, 0.16, 0)
    g.add(r)
  }
  g.add(tube([v(0.42, 0.22), v(0.62, 0.34), v(0.48, 1.36)], 0.045, corps))
  g.add(tube([v(0.68, 0.16), v(0.62, 0.34)], 0.04, corps))
  g.add(tube([v(0.48, 1.36, -0.3), v(0.48, 1.36, 0.3)], 0.034, noir))
  return g
}

export function socle(largeur, hauteur, profondeur, couleur) {
  return boite(largeur, hauteur, profondeur, 0.05, new MeshStandardMaterial({ color: couleur, roughness: 0.85 }), 0, hauteur / 2, 0)
}

/** Libère la mémoire graphique d'une scène. */
export function liberer(objet) {
  objet.traverse((o) => {
    if (!o.isMesh) return
    o.geometry.dispose()
    o.material.map?.dispose()
    o.material.dispose()
  })
}

