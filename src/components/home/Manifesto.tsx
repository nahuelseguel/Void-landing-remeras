import { useRef } from 'react'
import { useRevealAnimation } from '../../animations/useHomeAnimations'
import { IMAGES } from '../../data/images'

export default function Manifesto() {
  const ref = useRef<HTMLElement>(null)
  useRevealAnimation(ref)
  return (
    <section ref={ref} data-scroll-panel data-scroll-end="+=150%" className="home-manifesto">
      <div className="home-manifesto__layout">
        <h2 className="home-manifesto__title">
          {['Not made', 'for', 'everyone.'].map(w => (
            <span key={w} className="home-manifesto__line-mask"><span data-word className="home-manifesto__line">{w}</span></span>
          ))}
        </h2>
        <div className="home-manifesto__image-frame">
          <img data-parallax src={IMAGES.manifesto} loading="lazy" alt="Editorial de indumentaria negra"
            className="home-manifesto__image" />
        </div>
        <p className="home-manifesto__copy">
          Para quienes encuentran su identidad en lo diferente. Diseños que nacen del cine, la música, el arte y la cultura que nunca sigue las reglas.
        </p>
      </div>
    </section>
  )
}
