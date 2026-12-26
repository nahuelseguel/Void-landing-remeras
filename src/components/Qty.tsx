export default function Qty({ value, min = 1, max, onChange }: { value: number; min?: number; max: number; onChange: (n: number) => void }) {
  return (
    <div className="quantity">
      <button className="quantity__button" aria-label="Restar" disabled={value <= min} onClick={() => onChange(value - 1)}>−</button>
      <span className="quantity__value">{value}</span>
      <button className="quantity__button" aria-label="Sumar" disabled={value >= max} onClick={() => onChange(value + 1)}>+</button>
    </div>
  )
}
