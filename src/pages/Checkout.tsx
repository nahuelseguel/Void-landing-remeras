import { useState } from 'react'
import { Link } from 'react-router-dom'
import ApiForm, { type FieldDef } from '../components/ApiForm'
import { money } from '../hooks/useProducts'
import { createOrder } from '../services/api'
import { selectTotal, useCart } from '../store/cart'

const SHIPPING = { sucursal: ['Retiro en sucursal de correo', 5500], domicilio: ['Envío a domicilio', 8500] } as const
const FIELDS: FieldDef[] = [['name', 'Nombre y apellido', 'text'], ['email', 'Correo electrónico', 'email'], ['phone', 'Teléfono', 'tel'], ['address', 'Dirección de entrega', 'text'], ['city', 'Ciudad', 'text'], ['zip', 'Código postal', 'text']]

export default function Checkout() {
  const items = useCart(s => s.items)
  const subtotal = useCart(selectTotal)
  const [method, setMethod] = useState<keyof typeof SHIPPING>('domicilio')
  const cost = SHIPPING[method][1]
  if (!items.length) return <p className="checkout-page__empty">Tu carrito está vacío. <Link to="/catalogo" className="checkout-page__catalog-link">Ver catálogo</Link></p>
  return (
    <section className="checkout-page">
      <div>
        <h1 className="checkout-page__title">Checkout</h1>
        <ApiForm fields={FIELDS} cta="Confirmar pedido" onSend={buyer => createOrder({ buyer, method, items })}>
          <fieldset><legend className="checkout-page__shipping-legend">Método de envío</legend>
            {Object.entries(SHIPPING).map(([k, [label, price]]) => (
              <label key={k} className="checkout-page__shipping-option"><input type="radio" name="method" checked={method === k} onChange={() => setMethod(k as keyof typeof SHIPPING)} className="checkout-page__shipping-radio" />{label}, {money(price)}</label>
            ))}
          </fieldset>
          <p className="checkout-page__notice">El pago con Mercado Pago todavía no está habilitado: no se cobra nada.</p>
        </ApiForm>
      </div>
      <aside className="checkout-summary">
        <h2 className="checkout-summary__title">Tu pedido</h2>
        {items.map(i => <p key={i.key} className="checkout-summary__item"><span>{i.quantity} × {i.name} ({i.size}, {i.color})</span><span>{money(i.price * i.quantity)}</span></p>)}
        <p className="checkout-summary__subtotal">Subtotal <span>{money(subtotal)}</span></p>
        <p className="checkout-summary__shipping">Envío <span>{money(cost)}</span></p>
        <p className="checkout-summary__total">Total <span>{money(subtotal + cost)}</span></p>
      </aside>
    </section>
  )
}
