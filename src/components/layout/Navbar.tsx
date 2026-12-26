import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, Search, ShoppingBag, User, X } from 'lucide-react'
import { BRAND, NAV_LINKS } from '../../data/brand'
import { selectCount, useCart } from '../../store/cart'
import MobileMenu from './MobileMenu'

const ICON_CLASS_NAME = 'site-header__icon'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const count = useCart(selectCount)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => setOpen(false), [pathname])

  return (
    <>
      <header className={`site-header${scrolled && !open ? ' site-header--scrolled' : ''}`}>
        <div className="site-header__inner">
          <Link to="/" className="site-header__brand">{BRAND}</Link>
          <nav aria-label="Principal" className="site-header__navigation">
            {NAV_LINKS.map(l => (
              <NavLink key={l.to} to={l.to} end className={({ isActive }) => `site-header__link${isActive ? ' site-header__link--active' : ''}`}>{l.label}</NavLink>
            ))}
          </nav>
          <div className="site-header__actions">
            <Link to="/catalogo?buscar=1" aria-label="Buscar" className={ICON_CLASS_NAME}><Search size={20} /></Link>
            <Link to="/cuenta" aria-label="Mi cuenta" className={`${ICON_CLASS_NAME} site-header__account`}><User size={20} /></Link>
            <button onClick={() => useCart.getState().setOpen(true)} aria-label={`Carrito, ${count} productos`} className={ICON_CLASS_NAME}>
              <ShoppingBag size={20} />
              <span key={count} className="site-header__cart-count">{count}</span>
            </button>
            <button className={`${ICON_CLASS_NAME} site-header__menu-toggle`} onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? 'Cerrar menú' : 'Abrir menú'}>
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  )
}
