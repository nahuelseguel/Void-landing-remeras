import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { NAV_LINKS } from '../../data/brand'

export default function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey) }
  }, [open, onClose])

  return (
    <nav inert={!open} aria-label="Menú móvil"
      className={`mobile-menu${open ? ' mobile-menu--open' : ''}`}>
      {[...NAV_LINKS, { label: 'Mi cuenta', to: '/cuenta' }].map((l, i) => (
        <Link key={l.to} to={l.to} onClick={onClose} style={{ transitionDelay: open ? `${150 + i * 50}ms` : '0ms' }}
          className={`mobile-menu__link${open ? ' mobile-menu__link--open' : ''}`}>
          {l.label}
        </Link>
      ))}
    </nav>
  )
}
