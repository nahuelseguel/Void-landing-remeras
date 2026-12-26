import { Link, useParams } from 'react-router-dom'
export const INFO: Record<string, [string, string]> = {
  contacto: ['Contacto', 'Agregá acá el correo, el WhatsApp y las redes de la marca.'],
  envios: ['Envíos', 'Envíos a todo el país. Definí transportista, plazos y costos.'],
  cambios: ['Cambios y devoluciones', 'Texto provisorio. Redactalo según la normativa de defensa del consumidor, incluido el derecho de arrepentimiento.'],
  pagos: ['Medios de pago', 'Mercado Pago se integrará en una próxima etapa.'],
  terminos: ['Términos y condiciones', 'Pendiente de redacción legal.'],
}
export default function Info() {
  const [title, text] = INFO[useParams().slug ?? ''] ?? ['No encontrada', 'Esa página no existe.']
  return (
    <section className="info-page">
      <h1 className="info-page__title">{title}</h1>
      <p className="info-page__text">{text}</p><Link to="/" className="btn">Volver al inicio</Link>
    </section>
  )
}
