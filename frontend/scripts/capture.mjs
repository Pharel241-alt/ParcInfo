import { spawn, execSync } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const port = process.env.PORT || '4180'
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

try {
  await waitForServer()
  const shots = spawn(process.execPath, [path.join(root, 'scripts/screenshots.mjs')], {
    cwd: root,
    stdio: 'inherit',
    env: { ...process.env, BASE_URL: url },
  })
  const code = await new Promise((resolve) => shots.on('exit', resolve))
  process.exitCode = code ?? 1
} finally {
  try {
    if (process.platform === 'win32') {
      execSync(`taskkill /PID ${server.pid} /T /F`, { stdio: 'ignore' })
    } else {
      server.kill()
    }
  } catch {
    // already stopped
  }
}
