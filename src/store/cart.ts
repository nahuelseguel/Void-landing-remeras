import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Size } from '../types/product'

export interface CartItem { key: string; name: string; image: string; price: number; size: Size; color: string; quantity: number; stock: number }
interface CartState {
  items: CartItem[]; open: boolean
  setOpen: (open: boolean) => void
  add: (item: CartItem) => void
  setQty: (key: string, quantity: number) => void
}
export const useCart = create<CartState>()(persist(set => ({
  items: [], open: false,
  setOpen: open => set({ open }),
  add: item => set(s => {
    const old = s.items.find(i => i.key === item.key)
    const next = { ...item, quantity: Math.min(item.stock, item.quantity + (old?.quantity ?? 0)) }
    return { open: true, items: old ? s.items.map(i => i.key === item.key ? next : i) : [...s.items, next] }
  }),
  // cantidad 0 elimina el producto
  setQty: (key, q) => set(s => ({ items: s.items.flatMap(i => i.key !== key ? [i] : q < 1 ? [] : [{ ...i, quantity: Math.min(q, i.stock) }]) })),
}), { name: 'void-cult-cart', partialize: s => ({ items: s.items }) }))
export const selectCount = (s: CartState) => s.items.reduce((n, i) => n + i.quantity, 0)
export const selectTotal = (s: CartState) => s.items.reduce((n, i) => n + i.quantity * i.price, 0)
