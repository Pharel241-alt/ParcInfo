import { useNavigate } from 'react-router-dom'
import Banner from '../components/ui/Banner'
import Button from '../components/ui/Button'
import { categories } from '../data/mock'
import './categories.css'

function Categories() {
  const navigate = useNavigate()

  return (
    <>
      <Banner
        className="banner--center"
        title="Catégories"
        subtitle="Classer les équipements du parc"
        right={
          <Button variant="dark" className="banner__action">
            + Ajouter
          </Button>
        }
      />

      <div className="cat-list">
        {categories.map((categorie) => (
          <article key={categorie.nom} className="cat-row">
            <span className="cat-row__name">{categorie.nom}</span>
            <span className="cat-row__count">{categorie.nombre} équipements</span>
            <Button variant="soft" className="cat-row__btn" onClick={() => navigate('/categories')}>
              Modifier
            </Button>
          </article>
        ))}
      </div>
    </>
  )
}

export default Categories
