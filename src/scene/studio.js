// Éclairage et rendu communs à la vitrine et aux images pré-calculées.
import {
  DirectionalLight,
  Mesh,
  NeutralToneMapping,
  PCFShadowMap,
  PMREMGenerator,
  PlaneGeometry,
  Scene,
  ShadowMaterial,
  WebGLRenderer,
} from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

export function creerStudio(canvas, { etendue = 7, ombre = 2048, sombre = false } = {}) {
  const rendu = new WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: false })
  rendu.toneMapping = NeutralToneMapping
  rendu.toneMappingExposure = 0.92
  rendu.shadowMap.enabled = true
  rendu.shadowMap.type = PCFShadowMap

  const scene = new Scene()
  const pmrem = new PMREMGenerator(rendu)
  const ambiance = pmrem.fromScene(new RoomEnvironment(), 0.04)
  scene.environment = ambiance.texture
  scene.environmentIntensity = 0.62
  pmrem.dispose()

  const soleil = new DirectionalLight('#fff6ea', 2.3)
  soleil.position.set(-5, 9, 6)
  soleil.castShadow = true
  soleil.shadow.mapSize.set(ombre, ombre)
  soleil.shadow.radius = 6
  soleil.shadow.normalBias = 0.03
  Object.assign(soleil.shadow.camera, { left: -etendue, right: etendue, top: etendue, bottom: -etendue, near: 1, far: 30 })
  scene.add(soleil)

  const sol = new Mesh(new PlaneGeometry(60, 60), new ShadowMaterial({ color: sombre ? '#000000' : '#10333b', opacity: sombre ? 0.38 : 0.22 }))
  sol.rotation.x = -Math.PI / 2
  sol.receiveShadow = true
  scene.add(sol)

  return { rendu, scene, ambiance, soleil }
}
