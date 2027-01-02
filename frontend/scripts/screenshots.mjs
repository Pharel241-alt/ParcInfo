import { chromium } from 'playwright'
import { mkdir } from 'node:fs/promises'
import path from 'node:path'

const BASE = process.env.BASE_URL || 'http://127.0.0.1:4173'
const OUT = path.resolve(process.cwd(), 'screenshots')

const pages = [
  ['01-tableau-de-bord', '/'],
  ['02-equipements', '/equipements'],
  ['03-fiche', '/equipements/PC-014'],
  ['04-connexion', '/connexion'],
  ['05-ajout', '/equipements/nouveau'],
  ['06-affectations', '/affectations'],
  ['07-pannes', '/pannes'],
  ['08-interventions', '/interventions'],
  ['09-utilisateurs', '/utilisateurs'],
  ['10-traiter-intervention', '/interventions/PC-014'],
  ['11-mon-materiel', '/mon-materiel'],
  ['12-categories', '/categories'],
  ['13-creer-compte', '/utilisateurs/nouveau'],
  ['14-mot-de-passe-oublie', '/mot-de-passe-oublie'],
  ['15-notifications', '/notifications'],
  ['16-qr-code', '/equipements/PC-014/qr'],
]

await mkdir(OUT, { recursive: true })

const browser = await chromium.launch({ channel: 'chromium' })
const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 })
const page = await context.newPage()

for (const [name, route] of pages) {
  await page.goto(`${BASE}${route}`, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(250)
  await page.screenshot({ path: path.join(OUT, `${name}.png`) })
  console.log(`ok ${name}`)
}

await browser.close()
