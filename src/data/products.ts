import type { Category, Product, Size } from '../types/product'
import { unsplash } from './images'

export const SIZES: Size[] = ['S', 'M', 'L', 'XL', 'XXL']
export const CATEGORIES: Record<Category, string> = { terror: 'Horror', metal: 'Metal', anime: 'Anime', disenos: 'Underground' }
const PHOTOS = ['F6yQDkghx2c', 'TIukIuWCMd8', 'd3qgE2YbLFM', '_KP6Ve-rnNw', 'htMsuMd3npg', 'cC2s8iQTUKs', 'o2Bl6Y9hPos', 'pEbZuhENtjg']

// nombre, categoría, precio ARS, popularidad, etiqueta
const RAW: [string, Category, number, number, string?][] = [
  ['Misa de medianoche', 'terror', 28900, 90, 'Best seller'],
  ['Hierro negro', 'metal', 27500, 75],
  ['Ronin espectral', 'anime', 29900, 88, 'New drop'],
  ['Culto al vacío', 'disenos', 26900, 95, 'Best seller'],
  ['La casa respira', 'terror', 28900, 60, 'New drop'],
  ['Ruido eterno', 'metal', 27500, 70],
  ['Niña demonio', 'anime', 29900, 65],
  ['Mala señal', 'disenos', 25900, 50, 'New drop'],
]

export const PRODUCTS: Product[] = RAW.map(([name, category, price, popularity, tag], i) => ({
  id: String(i + 1), name, category, price, popularity, tag,
  createdAt: i,
  description: `Remera de algodón peinado, corte oversize. Estampa original "${name}".`,
  images: [unsplash(PHOTOS[i], 900), unsplash(PHOTOS[(i + 3) % PHOTOS.length], 900)],
  variants: ['Negro', i % 2 ? 'Hueso' : 'Rojo'].flatMap((color, c) =>
    SIZES.map((size, s) => ({ size, color, stock: (i + s * 2 + c) % 6 }))),
}))
