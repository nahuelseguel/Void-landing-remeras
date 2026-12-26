import { Link } from 'react-router-dom'
import { BRAND } from '../../data/brand'
import { INFO } from '../../pages/Info'
export default function Footer() {
  return (
    <footer className="site-footer">
      <p className="site-footer__brand">{BRAND}</p>
      <nav className="site-footer__links">{Object.entries(INFO).map(([slug, [t]]) => <Link key={slug} to={`/info/${slug}`} className="site-footer__link">{t}</Link>)}</nav>
      <p className="site-footer__copyright">Instagram y TikTok: próximamente. © 2026 {BRAND}.</p>
    </footer>
  )
}
