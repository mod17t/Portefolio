// Recalcule les images des objets : lancer « npm run dev -- --port 5199 », puis « node outils/rendre.mjs ».
// Nécessite Playwright et écrit dans src/assets/ et src/data/images.json.
import { createRequire } from 'node:module'
import { writeFileSync } from 'node:fs'

const { chromium } = createRequire(import.meta.url)('playwright')
const src = new URL('../src/', import.meta.url)
const infos = {}
const navigateur = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] })
const taches = [['gac', 1500, 1200], ['aesmaly', 1500, 1200], ['detex', 1500, 1200], ['detection', 1800, 1080]]
await Promise.all(
  taches.map(async ([nom, l, h]) => {
    const page = await navigateur.newPage()
    page.on('pageerror', (e) => console.error(nom, e.message))
    await page.goto('http://localhost:5199/outils/rendu.html')
    await page.waitForFunction(() => window.pret)
    const r = await page.evaluate(([n, a, b]) => window.rendre(n, a, b), [nom, l, h])
    writeFileSync(new URL(`assets/objet-${nom}.webp`, src), Buffer.from(r.url.split(',')[1], 'base64'))
    infos[nom] = { width: r.l, height: r.h, ...(nom === 'detection' && { cadres: r.cadres }) }
  }),
)
const tri = Object.fromEntries(taches.map(([nom]) => [nom, infos[nom]]))
writeFileSync(new URL('data/images.json', src), `${JSON.stringify(tri, null, 2)}\n`)
await navigateur.close()
