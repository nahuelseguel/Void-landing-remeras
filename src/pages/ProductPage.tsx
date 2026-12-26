import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import Qty from '../components/Qty'
import { useProducts, money } from '../hooks/useProducts'
import { CATEGORIES, SIZES } from '../data/products'
import { useCart } from '../store/cart'
import type { Product, Size } from '../types/product'

export default function ProductPage() {
  const { id } = useParams()
  const { products, loading, error } = useProducts()
  const p = products.find(x => x.id === id)
  if (!p) return <p className="product-page__empty">{loading ? 'Cargando…' : error || 'No encontramos ese producto.'} <Link to="/catalogo" className="product-page__catalog-link">Ver catálogo</Link></p>
  return <Detail key={p.id} p={p} related={products.filter(x => x.id !== p.id && x.category === p.category)} />
}

function Detail({ p, related }: { p: Product; related: Product[] }) {
  const [color, setColor] = useState('Negro')
  const [size, setSize] = useState<Size | ''>('')
  const [qty, setQty] = useState(1)
  const { add, items } = useCart()
  const stock = p.variants.find(v => v.size === size && v.color === color)?.stock ?? 0
  const key = `${p.id}-${size}-${color}`
  const left = stock - (items.find(i => i.key === key)?.quantity ?? 0)
  const chip = (selected: boolean) => `product-detail__option${selected ? ' product-detail__option--selected' : ''}`
  return (
    <section className="product-detail">
      <div className="product-detail__layout">
        <div className="product-detail__gallery">
          {p.images.map((src, i) => <img key={src} src={src} alt={`${p.name}, foto ${i + 1}`} className="product-detail__image" />)}
        </div>
        <div className="product-detail__info">
          <p className="product-detail__category">{CATEGORIES[p.category]}</p>
          <h1 className="product-detail__title">{p.name}</h1>
          <p className="product-detail__price">{money(p.price)}</p>
          <p className="product-detail__description">{p.description}</p>
          <div className="product-detail__colors" role="group" aria-label="Color">
            {[...new Set(p.variants.map(v => v.color))].map(c => <button key={c} aria-pressed={c === color} className={chip(c === color)} onClick={() => { setColor(c); setSize(''); setQty(1) }}>{c}</button>)}
          </div>
          <div className="product-detail__sizes" role="group" aria-label="Talle">
            {SIZES.map(s => <button key={s} aria-pressed={s === size} className={chip(s === size)} disabled={!p.variants.some(v => v.size === s && v.color === color && v.stock > 0)} onClick={() => { setSize(s); setQty(1) }}>{s}</button>)}
          </div>
          <p role="status" className="product-detail__stock">{!size ? 'Elegí un talle' : left > 0 ? `${left} disponibles` : 'Ya tenés todo el stock en el carrito'}</p>
          <div className="product-detail__actions">
            <Qty value={qty} max={Math.max(1, left)} onChange={setQty} />
            <button className="btn product-detail__add" disabled={!size || left < 1} onClick={() => { if (size) add({ key, name: p.name, image: p.images[0], price: p.price, size, color, quantity: qty, stock }); setQty(1) }}>Agregar al carrito</button>
          </div>
          {[['Guía de talles (ancho x largo, cm)', 'S 54x70 · M 57x72 · L 60x74 · XL 63x76 · XXL 66x78. Medidas de ejemplo.'],
            ['Envíos', 'A todo el país. Costo y plazo se calculan en el checkout (valores de ejemplo).'],
            ['Cambios', 'Hasta 30 días, sin uso y con etiqueta. Texto provisorio.']].map(([t, d]) => (
            <details key={t} className="product-detail__disclosure"><summary className="product-detail__disclosure-title">{t}</summary><p className="product-detail__disclosure-text">{d}</p></details>
          ))}
        </div>
      </div>
      {related.length > 0 && <>
        <h2 className="product-detail__related-title">También del culto</h2>
        <div className="product-detail__related-grid">{related.map(r => <ProductCard key={r.id} p={r} />)}</div>
      </>}
    </section>
  )
}
