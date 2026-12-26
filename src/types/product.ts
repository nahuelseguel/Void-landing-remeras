export type Category = 'terror' | 'metal' | 'anime' | 'disenos'
export type Size = 'S' | 'M' | 'L' | 'XL' | 'XXL'
export interface Variant { size: Size; color: string; stock: number }
export interface Product {
  id: string; name: string; description: string; price: number
  category: Category; popularity: number; createdAt: number; tag?: string; images: string[]; variants: Variant[]
}
