import { spawn, execSync } from 'node:child_process'
import { chromium } from 'playwright'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const port = process.env.PORT || '4181'
const url = `http://127.0.0.1:${port}`

const server = spawn(
  process.execPath,
  [path.join(root, 'node_modules/vite/bin/vite.js'), 'preview', '--port', port, '--host', '127.0.0.1'],
  { cwd: root, stdio: 'ignore' },
)

async function waitForServer() {
  for (let i = 0; i < 60; i += 1) {
    try {
      const res = await fetch(url)
      if (res.ok) return
    } catch {
      // not ready yet
    }
    await new Promise((r) => setTimeout(r, 250))
  }
  throw new Error('preview server did not start')
}

const route = process.argv[2] || '/'
const selectors = process.argv.slice(3)

try {
  await waitForServer()
  const browser = await chromium.launch({ channel: 'chromium' })
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  await page.goto(`${url}${route}`, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  const boxes = await page.evaluate((sels) => {
    const out = []
    for (const sel of sels) {
      document.querySelectorAll(sel).forEach((el, i) => {
        const r = el.getBoundingClientRect()
        out.push(`${sel}[${i}] x=${r.x.toFixed(1)} y=${r.y.toFixed(1)} w=${r.width.toFixed(1)} h=${r.height.toFixed(1)} bottom=${r.bottom.toFixed(1)}`)
      })
    }
    return out
  }, selectors)
  console.log(boxes.join('\n'))
  await browser.close()
} finally {
  try {
    if (process.platform === 'win32') execSync(`taskkill /PID ${server.pid} /T /F`, { stdio: 'ignore' })
    else server.kill()
  } catch {
    // already stopped
  }
}
