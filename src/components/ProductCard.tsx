import { Link } from 'react-router-dom'
import { money } from '../hooks/useProducts'
import { CATEGORIES } from '../data/products'
import type { Product } from '../types/product'

export default function ProductCard({ p, tall }: { p: Product; tall?: boolean }) {
  const stock = p.variants.some(v => v.stock > 0)
  return (
    <Link to={`/producto/${p.id}`} className="product-card">
      <div className={`product-card__media ${tall ? 'product-card__media--portrait' : 'product-card__media--standard'}`}>
        <img src={p.images[0]} alt={p.name} loading="lazy" className="product-card__image" />
        <img src={p.images[1]} alt="" loading="lazy" className="product-card__image product-card__image--alternate" />
        {p.tag && <span className="product-card__tag">{p.tag}</span>}
      </div>
      <div className="product-card__details">
        <div>
          <h3 className="product-card__name">{p.name}</h3>
          <p className="product-card__category">{CATEGORIES[p.category]}, {stock ? 'disponible' : 'agotada'}</p>
        </div>
        <span className="product-card__price">{money(p.price)}</span>
      </div>
    </Link>
  )
}
