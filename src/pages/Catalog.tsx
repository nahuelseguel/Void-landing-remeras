import { useEffect, useState } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { useProducts, money } from '../hooks/useProducts'
import { CATEGORIES, SIZES } from '../data/products'
import type { Category } from '../types/product'
import { useNavigate } from 'react-router-dom'
import erwinSound from '../sound/erwin-speech-japanese.mp3'
import iSeeUSound from '../sound/i-see-u.mp3'
import vegetaSound from '../sound/vegeta-guitar.mp3'

const FIELD_CLASS_NAME = 'catalog-controls__field'
const MAX = 30000
const CATEGORY_SOUNDS: Partial<Record<Category, string>> = {
  anime: erwinSound,
  terror: iSeeUSound,
  metal: vegetaSound,
}

export default function Catalog() {
  const { category } = useParams()
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const { products, loading, error } = useProducts()
  const [f, set] = useState({ q: '', size: '', color: '', max: MAX, sort: params.get('orden') ?? 'popular' })
  const change = (patch: Partial<typeof f>) => set({ ...f, ...patch })

  useEffect(() => {
    const sound = category ? CATEGORY_SOUNDS[category as Category] : undefined
    if (!sound) return

    const audio = new Audio(sound)
    const maxVolume = 0.18
    const fadeOut = category === 'terror' || category === 'metal'
    audio.volume = maxVolume
    let disposed = false

    const fadeVolumeOut = () => {
      if (!Number.isFinite(audio.duration) || audio.duration <= 0) return

      const fadeDuration = Math.min(1.25, audio.duration * 0.35)
      const remaining = audio.duration - audio.currentTime
      if (remaining <= fadeDuration) {
        audio.volume = maxVolume * Math.max(0, remaining / fadeDuration)
      }
    }

    const playAfterGesture = () => {
      window.removeEventListener('pointerdown', playAfterGesture)
      window.removeEventListener('keydown', playAfterGesture)
      if (disposed) return

      void audio.play().catch(error => {
        console.error('No se pudo reproducir el sonido de la categoría.', error)
      })
    }

    const play = () => {
      void audio.play().catch(error => {
        if (disposed) return

        if (error instanceof DOMException && error.name === 'NotAllowedError') {
          window.addEventListener('pointerdown', playAfterGesture, { once: true })
          window.addEventListener('keydown', playAfterGesture, { once: true })
        } else {
          console.error('No se pudo reproducir el sonido de la categoría.', error)
        }
      })
    }

    if (fadeOut) audio.addEventListener('timeupdate', fadeVolumeOut)
    play()
    return () => {
      disposed = true
      audio.pause()
      if (fadeOut) audio.removeEventListener('timeupdate', fadeVolumeOut)
      window.removeEventListener('pointerdown', playAfterGesture)
      window.removeEventListener('keydown', playAfterGesture)
    }
  }, [category])

  const list = products.filter(p =>
    (!category || p.category === category) && p.price <= f.max &&
    p.name.toLowerCase().includes(f.q.trim().toLowerCase()) &&
    ((!f.size && !f.color) || p.variants.some(v => v.stock > 0 && (!f.size || v.size === f.size) && (!f.color || v.color === f.color))))
    .sort((a, b) => f.sort === 'asc' ? a.price - b.price : f.sort === 'desc' ? b.price - a.price : f.sort === 'nuevo' ? b.createdAt - a.createdAt : b.popularity - a.popularity)

  const select = (label: string, value: string, onChange: (v: string) => void, options: string[][]) => (
    <select aria-label={label} className={FIELD_CLASS_NAME} value={value} onChange={e => onChange(e.target.value)}>
      {options.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
    </select>
  )
  return (
    <section className="catalog-page">
      <h1 className="catalog-page__title">{CATEGORIES[category as Category] ?? 'Catálogo'}</h1>
      <p className="catalog-page__status">{loading ? 'Cargando…' : error || `${list.length} productos`}</p>
      <div className="catalog-page__filters">
        <input type="search" aria-label="Buscar" placeholder="Buscar diseño" autoFocus={params.has('buscar')} className={`${FIELD_CLASS_NAME} catalog-controls__search`} value={f.q} onChange={e => change({ q: e.target.value })} />
        {select('Categoría', category ?? '', v => navigate(v ? `/catalogo/${v}` : '/catalogo'), [['', 'Todas las categorías'], ...Object.entries(CATEGORIES)])}
        {select('Talle', f.size, size => change({ size }), [['', 'Todos los talles'], ...SIZES.map(s => [s, s])])}
        {select('Color', f.color, color => change({ color }), [['', 'Todos los colores'], ...['Negro', 'Hueso', 'Rojo'].map(c => [c, c])])}
        {select('Orden', f.sort, sort => change({ sort }), [['popular', 'Más populares'], ['nuevo', 'Novedades'], ['asc', 'Menor precio'], ['desc', 'Mayor precio']])}
        <label className="catalog-controls__price">Hasta {money(f.max)}
          <input type="range" min={25000} max={MAX} step={500} value={f.max} onChange={e => change({ max: +e.target.value })} className="catalog-controls__range" />
        </label>
      </div>
      {!loading && !list.length && <p>No hay remeras con esos filtros. Probá quitando alguno.</p>}
      <div className="catalog-page__grid">{list.map(p => <ProductCard key={p.id} p={p} />)}</div>
    </section>
  )
}
