import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { X } from 'lucide-react'
import Qty from './Qty'
import { money } from '../hooks/useProducts'
import { selectTotal, useCart } from '../store/cart'

export default function CartDrawer() {
  const { items, open, setOpen, setQty } = useCart()
  const total = useCart(selectTotal)
  const ref = useRef<HTMLDialogElement>(null)
  // <dialog> modal: foco atrapado y cierre con Escape de forma nativa
  useEffect(() => { if (open) ref.current?.showModal(); else ref.current?.close() }, [open])
  return (
    <dialog ref={ref} onClose={() => setOpen(false)} aria-label="Carrito"
      className="drawer cart-drawer">
      <div className="cart-drawer__content">
        <div className="cart-drawer__header">
          <h2 className="cart-drawer__title">Tu carrito</h2>
          <button aria-label="Cerrar carrito" className="cart-drawer__close" onClick={() => setOpen(false)}><X /></button>
        </div>
        <ul className="cart-drawer__items">
          {!items.length && <li className="cart-drawer__empty">Está vacío. Sumá una remera desde el catálogo.</li>}
          {items.map(i => (
            <li key={i.key} className="cart-drawer__item">
              <img src={i.image} alt="" className="cart-drawer__image" />
              <div className="cart-drawer__item-details">
                <p className="cart-drawer__item-name">{i.name}</p>
                <p className="cart-drawer__item-meta">Talle {i.size}, {i.color}, {money(i.price)}</p>
                <Qty value={i.quantity} max={i.stock} onChange={n => setQty(i.key, n)} />
                <button className="cart-drawer__remove" onClick={() => setQty(i.key, 0)}>Eliminar</button>
              </div>
            </li>
          ))}
        </ul>
        <p className="cart-drawer__subtotal">Subtotal <span>{money(total)}</span></p>
        <p className="cart-drawer__total">Total <span>{money(total)}</span></p>
        <p className="cart-drawer__shipping-note">El envío se suma en el checkout.</p>
        {items.length > 0 && <Link to="/checkout" onClick={() => setOpen(false)} className="btn cart-drawer__checkout">Iniciar compra</Link>}
        <button className="cart-drawer__continue" onClick={() => setOpen(false)}>Seguir comprando</button>
      </div>
    </dialog>
  )
}
