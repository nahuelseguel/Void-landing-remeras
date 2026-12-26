import { useEffect, useState } from 'react'
import { getProducts } from '../services/api'
import type { Product } from '../types/product'
export function useProducts() {
  const [state, set] = useState({ products: [] as Product[], loading: true, error: '' })
  useEffect(() => {
    getProducts().then(products => set({ products, loading: false, error: '' }))
      .catch(e => set({ products: [], loading: false, error: e.message }))
  }, [])
  return state
}
export const money = (n: number) => '$' + n.toLocaleString('es-AR')
