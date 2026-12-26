// Fotos de Unsplash (licencia Unsplash). Reemplazalas por las de la marca.
export const unsplash = (id: string, width = 1800) =>
  `https://unsplash.com/photos/${id}/download?force=true&w=${width}`
export const IMAGES = {
  hero: unsplash('_hQfqHt0MTg'),
  manifesto: unsplash('_iJFTbmZSbU', 1100),
}
