import { useState, type FormEvent, type ReactNode } from 'react'

export type FieldDef = [name: string, label: string, type: string]
/** Formulario con validación nativa, estado de carga y error del servidor. */
export default function ApiForm({ fields, cta, onSend, children }: { fields: FieldDef[]; cta: string; onSend: (d: object) => Promise<unknown>; children?: ReactNode }) {
  const [status, set] = useState({ loading: false, message: '' })
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    set({ loading: true, message: '' })
    try { await onSend(data); set({ loading: false, message: 'Datos enviados.' }) }
    catch (err) { set({ loading: false, message: (err as Error).message }) }
  }
  return (
    <form onSubmit={submit} className="api-form">
      {fields.map(([name, label, type]) => (
        <label key={name} className="api-form__label">{label}
          <input name={name} type={type} required className="input" minLength={type === 'password' ? 8 : 2} pattern={type === 'tel' ? '[0-9 +()\\-]{8,}' : undefined} />
        </label>
      ))}
      {children}
      <button className="btn api-form__submit" disabled={status.loading}>{status.loading ? 'Enviando…' : cta}</button>
      <p role="alert" className="api-form__message">{status.message}</p>
    </form>
  )
}
