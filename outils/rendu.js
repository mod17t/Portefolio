// Page de développement : calcule les images fixes du site à partir des objets 3D.
// Appelée par outils/rendre.mjs, elle n'est pas incluse dans le site publié.
import { Group, PerspectiveCamera, TextureLoader, SRGBColorSpace, Vector3 } from 'three'
import { ballon, camera, camionnette, casque, ecran, telephone, trottinette, velo } from '../src/scene/objets'
import { creerStudio } from '../src/scene/studio'
import capture from '../src/assets/aesmaly-ecran.webp'

const canvas = document.getElementById('c')
const image = await new TextureLoader().loadAsync(capture)
image.colorSpace = SRGBColorSpace
image.anisotropy = 8

const place = (o, x, z, tour = 0, echelle = 1) => {
  o.position.set(x, 0, z)
  o.rotation.y = tour
  o.scale.setScalar(echelle)
  return o
}

const PLANS = {
  gac() {
    return { objets: [place(camionnette(), -0.35, 0, -0.55), place(telephone(), 1.62, 0.85, -0.3, 0.95)], vise: [0.2, 0.72, 0], de: [0.6, 2.3, 9], fov: 24 }
  },
  aesmaly() {
    return { objets: [place(ecran(image), 0, 0, 0.32, 1.1)], vise: [0, 1.05, 0], de: [-0.4, 1.9, 9], fov: 21 }
  },
  detex() {
    const c = place(camera(), 0, 0, 0, 1.25)
    c.userData.tete.lookAt(-3.2, 1.1, 5)
    return { objets: [c], vise: [-0.1, 1.05, 0], de: [0.8, 2.1, 9], fov: 21 }
  },
  detection() {
    const noms = { casque: place(casque(), -0.95, 1.45, 0.5, 0.85), telephone: place(telephone(), 0.55, 1.0, -0.25, 0.85), velo: place(velo(), -1.7, -0.2, 0.35, 1.12), trottinette: place(trottinette(), 2.0, -0.35, 0.45, 1.15), ballon: place(ballon(0.3), 2.55, 1.35, 0.7) }
    return { objets: Object.values(noms), noms, vise: [0.3, 0.62, 0], de: [0.3, 4.4, 9.4], fov: 27 }
  },
}

window.rendre = async (nom, largeur, hauteur) => {
  const { rendu, scene } = creerStudio(canvas, { etendue: 5, ombre: 4096, sombre: nom.startsWith('dete') })
  const plan = PLANS[nom]()
  const g = new Group()
  g.add(...plan.objets)
  scene.add(g)
  const vue = new PerspectiveCamera(plan.fov, largeur / hauteur, 0.1, 60)
  vue.position.set(...plan.de)
  vue.lookAt(...plan.vise)
  rendu.setPixelRatio(1)
  rendu.setSize(largeur, hauteur)
  rendu.render(scene, vue)
  // Rogne le vide autour des objets
  const plat = document.createElement('canvas')
  plat.width = largeur
  plat.height = hauteur
  const ctx = plat.getContext('2d')
  ctx.drawImage(canvas, 0, 0)
  const pixels = ctx.getImageData(0, 0, largeur, hauteur).data
  let [gx0, gy0, gx1, gy1] = [largeur, hauteur, 0, 0]
  for (let y = 0; y < hauteur; y++) {
    for (let x = 0; x < largeur; x++) {
      if (pixels[(y * largeur + x) * 4 + 3] < 12) continue
      gx0 = Math.min(gx0, x); gx1 = Math.max(gx1, x); gy0 = Math.min(gy0, y); gy1 = Math.max(gy1, y)
    }
  }
  const marge = nom === 'detection' ? 46 : 6
  gx0 = Math.max(0, gx0 - marge); gy0 = Math.max(0, gy0 - marge)
  gx1 = Math.min(largeur, gx1 + marge); gy1 = Math.min(hauteur, gy1 + marge)
  const [l, h] = [gx1 - gx0, gy1 - gy0]
  const rogne = document.createElement('canvas')
  rogne.width = l
  rogne.height = h
  rogne.getContext('2d').drawImage(plat, gx0, gy0, l, h, 0, 0, l, h)
  const url = rogne.toDataURL('image/webp', 0.88)

  // Cadres exacts des objets, en pourcentage de l'image
  const cadres = {}
  scene.updateMatrixWorld(true)
  for (const [cle, objet] of Object.entries(plan.noms ?? {})) {
    const p = new Vector3()
    let [x0, y0, x1, y1] = [1, 1, 0, 0]
    objet.traverse((o) => {
      if (!o.isMesh) return
      const pos = o.geometry.attributes.position
      for (let i = 0; i < pos.count; i++) {
        p.fromBufferAttribute(pos, i).applyMatrix4(o.matrixWorld).project(vue)
        const x = (((p.x + 1) / 2) * largeur - gx0) / l
        const y = (((1 - p.y) / 2) * hauteur - gy0) / h
        x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y)
      }
    })
    // Un peu d'air entre l'objet et son cadre
    const [ax, ay] = [14 / l, 14 / h]
    cadres[cle] = [x0 - ax, y0 - ay, x1 - x0 + 2 * ax, y1 - y0 + 2 * ay].map((n) => +(n * 100).toFixed(2))
  }
  return { url, l, h, cadres }
}
window.pret = true
