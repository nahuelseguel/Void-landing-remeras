import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { IMAGES, unsplash } from '../../data/images'
import type { Category, Product } from '../../types/product'
import ProductCard from '../ProductCard'

type CategoryTile = {
  slug: Category
  name: string
  photo: string
}

const TITLE_CLASS_NAME = 'home-section-title'
const CATEGORY_TILES: CategoryTile[] = [
  { slug: 'terror', name: 'Horror', photo: 'cC2s8iQTUKs' },
  { slug: 'metal', name: 'Metal', photo: 'QLwITi7_Z6U' },
  { slug: 'anime', name: 'Anime', photo: '0UYE4iHvDaA' },
  { slug: 'disenos', name: 'Underground', photo: 'Icz2t5ZsVEY' },
]

export function Categories() {
  return (
    <section data-scroll-panel data-scroll-end="+=150%" aria-label="Categorías" className="home-categories">
      {CATEGORY_TILES.map(({ slug, name, photo }) => (
        <Link key={slug} to={`/catalogo/${slug}`} className="home-categories__card">
          <img src={unsplash(photo, 1100)} alt="" loading="lazy" className="home-categories__image" />
          <div className="home-categories__overlay" />
          <h2 className={`${TITLE_CLASS_NAME} home-categories__title`}>{name}</h2>
          <ArrowUpRight aria-hidden="true" className="home-categories__icon" />
        </Link>
      ))}
    </section>
  )
}

export function Featured({ products }: { products: Product[] }) {
  const featuredProducts = [...products]
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, 6)

  return (
    <section data-scroll-panel data-scroll-end="+=150%" aria-labelledby="featured-designs-heading" className="home-featured">
      <h2 id="featured-designs-heading" className={`${TITLE_CLASS_NAME} home-featured__title`}>Selected designs</h2>
      <div className="home-featured__grid">
        {featuredProducts.map(product => (
          <div key={product.id} className="home-featured__card">
            <ProductCard p={product} />
          </div>
        ))}
      </div>
    </section>
  )
}

export function Drop() {
  return (
    <section data-scroll-panel className="drop-banner">
      <img src={IMAGES.hero} alt="" loading="lazy" className="drop-banner__image" />
      <h2 className="drop-banner__title">The next drop is coming.</h2>
      <Link to="/catalogo?orden=nuevo" className="btn drop-banner__link">Explorar colección</Link>
    </section>
  )
}
