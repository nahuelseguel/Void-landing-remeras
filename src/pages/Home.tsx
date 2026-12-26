import { useRef } from 'react'
import Hero from '../components/home/Hero'
import Manifesto from '../components/home/Manifesto'
import { Categories, Drop, Featured } from '../components/home/Sections'
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from '../animations/gsap'
import { useProducts } from '../hooks/useProducts'

export default function Home() {
  const ref = useRef<HTMLDivElement>(null)
  const { products } = useProducts()
  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.utils.toArray<HTMLElement>('[data-scroll-panel]').forEach(panel =>
        ScrollTrigger.create({
          trigger: panel,
          start: 'top top',
          end: panel.dataset.scrollEnd ?? '+=100%',
          pin: true,
          pinSpacing: false,
          anticipatePin: 1,
        }))
      ScrollTrigger.refresh()
    })
  }, { scope: ref, dependencies: [products.length], revertOnUpdate: true })
  return <div ref={ref}><Hero /><Categories /><Featured products={products} /><Manifesto /><Drop /></div>
}
