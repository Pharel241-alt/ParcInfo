import Banner from '../components/ui/Banner'
import Button from '../components/ui/Button'
import { equipementDetail } from '../data/mock'
import './qr.css'

const GRID_SIZE = 21

function buildPattern() {
  const grid = Array.from({ length: GRID_SIZE }, () => Array(GRID_SIZE).fill(0))
  const inFinder = (r, c, top, left) => r >= top && r < top + 7 && c >= left && c < left + 7
  const drawFinder = (top, left) => {
    for (let r = 0; r < 7; r += 1) {
      for (let c = 0; c < 7; c += 1) {
        const border = r === 0 || r === 6 || c === 0 || c === 6
        const center = r >= 2 && r <= 4 && c >= 2 && c <= 4
        grid[top + r][left + c] = border || center ? 1 : 0
      }
    }
  }
  drawFinder(0, 0)
  drawFinder(0, 14)
  drawFinder(14, 0)

  let seed = 11
  for (let r = 0; r < GRID_SIZE; r += 1) {
    for (let c = 0; c < GRID_SIZE; c += 1) {
      if (inFinder(r, c, 0, 0) || inFinder(r, c, 0, 14) || inFinder(r, c, 14, 0)) continue
      if (r === 7 || c === 7) {
        grid[r][c] = (r + c) % 2 === 0 ? 1 : 0
        continue
      }
      seed = (seed * 1103515245 + 12345) % 2147483648
      grid[r][c] = seed % 100 < 48 ? 1 : 0
    }
  }
  return grid
}

const PATTERN = buildPattern()

function QrIllustration() {
  const cells = []
  PATTERN.forEach((row, r) => {
    row.forEach((value, c) => {
      if (!value) return
      cells.push(<rect key={`${r}-${c}`} x={c + 0.06} y={r + 0.06} width="0.88" height="0.88" rx="0.22" />)
    })
  })

  return (
    <svg
      width="256"
      height="256"
      viewBox={`0 0 ${GRID_SIZE} ${GRID_SIZE}`}
      fill="#1B1715"
      role="img"
      aria-label="Illustration de QR code"
    >
      {cells}
    </svg>
  )
}

function QrCode() {
  const eq = equipementDetail

  return (
    <>
      <Banner title="QR code de l'équipement" subtitle="Imprimer l'étiquette ou scanner pour ouvrir la fiche" />

      <div className="qr-page">
        <section className="qr-card">
          <div className="qr-card__inner">
            <div className="qr-box">
              <QrIllustration />
            </div>
            <p className="qr-card__label">
              {eq.code} · {eq.nom}
            </p>
            <Button variant="teal" fullWidth className="qr-card__btn">
              Télécharger l'étiquette
            </Button>
            <p className="qr-card__caption">Illustration : le vrai code sera généré par l'application.</p>
          </div>
        </section>

        <aside className="qr-aside">
          <p className="qr-aside__label">Au scan</p>
          <ol className="qr-aside__steps">
            <li>1. Ouvrir la fiche</li>
            <li>2. Voir l'affectation</li>
            <li>3. Déclarer une panne</li>
          </ol>
        </aside>
      </div>
    </>
  )
}

export default QrCode
