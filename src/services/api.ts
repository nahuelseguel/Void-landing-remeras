// Capa de datos. Con VITE_API_URL definida consulta la API Laravel; si no, usa datos de prueba.
import { PRODUCTS } from '../data/products'
import type { Product } from '../types/product'

const API = import.meta.env.VITE_API_URL as string | undefined

async function request<T>(path: string, body?: unknown): Promise<T> {
  if (!API) throw new Error('Esta función todavía no está conectada al servidor.')
  const res = await fetch(API + path, {
    method: body ? 'POST' : 'GET',
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  })
  if (!res.ok) throw new Error('El servidor no pudo completar el pedido. Probá de nuevo.')
  return res.json()
}
export const getProducts = async (): Promise<Product[]> => (API ? request('/products') : PRODUCTS)
export const createOrder = (order: unknown) => request('/orders', order)
export const sendAuth = (action: 'login' | 'register' | 'recover', data: unknown) => request('/auth/' + action, data)
