import { Link } from 'react-router-dom'
import ApiForm, { type FieldDef } from '../components/ApiForm'
import { sendAuth } from '../services/api'

const email: FieldDef = ['email', 'Correo electrónico', 'email']
const password: FieldDef = ['password', 'Contraseña (mínimo 8 caracteres)', 'password']
const MODES = {
  login: { title: 'Entrar', cta: 'Iniciar sesión', fields: [email, password] },
  register: { title: 'Unite al culto', cta: 'Crear cuenta', fields: [['name', 'Nombre', 'text'] as FieldDef, email, password] },
  recover: { title: 'Recuperar', cta: 'Enviar enlace', fields: [email] },
}
export default function Auth({ mode }: { mode: keyof typeof MODES }) {
  const m = MODES[mode]
  return (
    <section className="auth-page">
      <h1 className="auth-page__title">{m.title}</h1>
      <ApiForm key={mode} fields={m.fields} cta={m.cta} onSend={d => sendAuth(mode, d)} />
      <nav className="auth-page__links">
        <Link to="/cuenta">Iniciar sesión</Link><Link to="/registro">Crear cuenta</Link><Link to="/recuperar">Olvidé mi contraseña</Link>
      </nav>
    </section>
  )
}
