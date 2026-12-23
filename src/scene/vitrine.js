import { MathUtils, PerspectiveCamera, SRGBColorSpace, TextureLoader, Vector3 } from 'three'
import { ballon, camera, camionnette, ecran, liberer, socle } from './objets'
import { creerStudio } from './studio'
import capture from '../assets/aesmaly-ecran.webp'

const rebond = (t) => 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2
const DUREE = 750

/** Monte la vitrine dans `canvas`. L'image n'est recalculée que si quelque chose bouge. */
export async function monterVitrine(canvas, { calme }) {
  const image = await new TextureLoader().loadAsync(capture)
  image.colorSpace = SRGBColorSpace
  image.anisotropy = 8

  const { rendu, scene, ambiance, soleil } = creerStudio(canvas, { etendue: 8 })
  const vue = new PerspectiveCamera(14, 2, 1, 120)

  const van = camionnette()
  const moniteur = ecran(image)
  const cam = camera()
  const balle = ballon(0.27)
  const pieces = [moniteur, van, cam]
  const HAUTEURS = [0.34, 0.62, 0.34]
  const socles = [
    socle(3, HAUTEURS[0], 1.7, '#b5e3cd'),
    socle(3.5, HAUTEURS[1], 2.1, '#bcd6ff'),
    socle(2.4, HAUTEURS[2], 1.8, '#ffcf5c'),
  ]
  scene.add(...pieces, ...socles, balle)

  const tours = [0.26, -0.5, 0]
  const vise = new Vector3(-6, 2, 9)
  const regard = vise.clone()
  const etat = { actif: -1, elan: [0, 0, 0], places: [], debut: performance.now(), pret: calme }
  let boucle = 0
  let largeurVisible = 12.6
  let empile = false

  const poser = () => {
    etat.places.forEach(([x, z, h, e], i) => {
      socles[i].position.set(x, (h * e) / 2, z)
      const pousse = etat.pret ? 1 : rebond(MathUtils.clamp((performance.now() - etat.debut - i * 130) / DUREE, 0, 1))
      const elan = etat.elan[i]
      pieces[i].position.set(x, h * e, z)
      pieces[i].scale.setScalar(Math.max(0.001, pousse * e))
      pieces[i].rotation.y = tours[i]
      if (i === 1) {
        // La camionnette avance un peu, roues comprises
        const d = elan * 0.24 * e
        van.position.x += Math.cos(-tours[1]) * d
        van.position.z += Math.sin(-tours[1]) * d
        van.userData.roues.forEach((r) => (r.rotation.z = -(elan * 0.24) / 0.3))
      }
      if (i === 0) moniteur.rotation.y = tours[0] - elan * 0.42
      if (i === 2) cam.position.y += elan * 0.02
    })
    cam.updateMatrixWorld(true)
    cam.userData.tete.lookAt(regard)
  }

  const dessiner = () => {
    boucle = 0
    let bouge = false
    regard.lerp(vise, calme ? 1 : 0.12)
    if (regard.distanceTo(vise) > 0.02) bouge = true
    etat.elan = etat.elan.map((v, i) => {
      const but = etat.actif === i ? 1 : 0
      const suivant = calme || Math.abs(but - v) < 0.004 ? but : v + (but - v) * 0.13
      if (suivant !== but) bouge = true
      return suivant
    })
    if (!etat.pret) {
      if (performance.now() - etat.debut > DUREE + 300) etat.pret = true
      bouge = true
    }
    poser()
    rendu.render(scene, vue)
    if (bouge) demander()
  }
  const demander = () => {
    if (!boucle) boucle = requestAnimationFrame(dessiner)
  }

  return {
    /** `centres` : abscisse en pixels du milieu de chaque colonne. */
    dimensionner(largeur, hauteur, centres) {
      empile = largeur < 700
      largeurVisible = empile ? 5.5 : 12.6
      rendu.setPixelRatio(Math.min(2, window.devicePixelRatio || 1))
      rendu.setSize(largeur, hauteur, false)
      vue.aspect = largeur / hauteur
      const hauteurVisible = largeurVisible / vue.aspect
      const distance = hauteurVisible / 2 / Math.tan(MathUtils.degToRad(vue.fov / 2))
      const pente = MathUtils.degToRad(empile ? 20 : 12)
      const cible = new Vector3(0, hauteurVisible / 2 - (empile ? 0.72 : 1.36), 0)
      vue.position.set(0, cible.y + Math.sin(pente) * distance, Math.cos(pente) * distance)
      vue.far = distance * 2.5
      vue.lookAt(cible)
      vue.updateProjectionMatrix()
      const x = (px) => (px / largeur - 0.5) * largeurVisible
      etat.places = empile
        ? [[-1.3, 0.3, 0.3, 0.8], [0, -2.5, 2.7, 1], [1.4, 0.3, 0.3, 0.86]]
        : [[x(centres[0]), 0, HAUTEURS[0], 0.95], [x(centres[1]), 0, HAUTEURS[1], 1], [x(centres[2]), 0, HAUTEURS[2], 1.05]]

      socles.forEach((s, i) => {
        const [, , h, e] = etat.places[i]
        s.scale.set(e, (h * e) / HAUTEURS[i], e)
      })
      balle.visible = !empile
      balle.position.set((x(centres[1]) + x(centres[2])) / 2 + 0.15, 0, 0.7)
      balle.rotation.set(0.4, 0.6, 0.2)
      soleil.position.set(-5, empile ? 11 : 9, 6)
      demander()
    },
    regarder(rx, ry) {
      vise.set((rx - 0.5) * largeurVisible * 1.3, (0.75 - ry) * 6, 8)
      demander()
    },
    activer(i) {
      etat.actif = i
      demander()
    },
    demonter() {
      cancelAnimationFrame(boucle)
      liberer(scene)
      ambiance.dispose()
      rendu.dispose()
    },
  }
}
