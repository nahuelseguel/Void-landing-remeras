import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown } from 'lucide-react'
import { useHeroAnimation } from '../../animations/useHomeAnimations'
import { IMAGES } from '../../data/images'

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  useHeroAnimation(ref)
  return (
    <section ref={ref} data-scroll-panel className="home-hero">
      <img data-photo src={IMAGES.hero} alt="Persona con remera negra, retrato de alto contraste" fetchPriority="high"
        className="home-hero__image" />
      <div className="home-hero__gradient" />
      <div className="home-hero__content">
        <h1 className="home-hero__title">
          <span className="home-hero__line-mask"><span data-line className="home-hero__line">Not made</span></span>
          <span className="home-hero__line-mask home-hero__line-mask--right">
            <span data-line className="home-hero__line home-hero__line--accent">for everyone</span>
          </span>
        </h1>
        <div data-late className="home-hero__details">  
          <p className="home-hero__copy">Remeras estampadas que salen del cine de terror, el metal, el anime y diseños personalizados.</p>
          <Link to="/catalogo" className="btn">Explorar colección</Link>
          <span className="home-hero__scroll">Deslizá <ArrowDown size={16} className="home-hero__scroll-icon" /></span>
        </div>
      </div>
      <div data-shade className="home-hero__shade" />
      <div data-curtain className="home-hero__curtain" style={{ transform: 'scaleY(0)' }} />
    </section>
  )
}
