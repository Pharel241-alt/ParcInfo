import Banner from '../components/ui/Banner'
import Button from '../components/ui/Button'
import { equipementDetail } from '../data/mock'
import './qr.css'

const PATTERN = [
  '####..#.###',
  '#.#.....#.#',
  '###.#..####',
  '#..#..#..#.',
  '...........',
  '.#..#..#..#',
  '#..#..#..#.',
  '...........',
  '###.#..#..#',
  '#.##..#..#.',
  '###........',
]

function QrIllustration() {
  const cells = []
  PATTERN.forEach((row, r) => {
    row.split('').forEach((value, c) => {
      if (value !== '#') return
      cells.push(<rect key={`${r}-${c}`} x={c} y={r} width="1" height="1" rx="0.125" />)
    })
  })

  return (
    <svg
      width="264"
      height="264"
      viewBox="0 0 11 11"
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
      <Banner title="QR code de l’équipement" subtitle="Imprimer l’étiquette ou scanner pour ouvrir la fiche" />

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
            <p className="qr-card__caption">
              Illustration : le vrai code sera généré par l’application.
            </p>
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
