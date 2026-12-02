import { useRef, useState, type FormEvent } from 'react'

export default function SafeForm({ onUnlock }: { onUnlock: () => void }) {
  const [guard, setGuard] = useState(true)
  const [rtl, setRtl] = useState(false)
  const [name, setName] = useState('Али')
  const [phone, setPhone] = useState('+971 50 000 0000')
  const [sent, setSent] = useState(0)
  const [blocked, setBlocked] = useState(0)
  const [busy, setBusy] = useState(false)
  const lastKey = useRef<string | null>(null)
  const blockedRef = useRef(0)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const key = `${name.trim()}|${phone.trim()}`
    if (guard) {
      if (busy || lastKey.current === key) {
        blockedRef.current += 1
        setBlocked(blockedRef.current)
        if (blockedRef.current >= 2) onUnlock()
        return
      }
      lastKey.current = key
      setBusy(true)
      window.setTimeout(() => setBusy(false), 900)
    }
    setSent((n) => n + 1)
  }

  const reset = () => {
    setSent(0)
    setBlocked(0)
    blockedRef.current = 0
    lastKey.current = null
    setBusy(false)
  }

  return (
    <article className="demo">
      <header>
        <span className="num">03</span>
        <h2>Форма без дублей</h2>
      </header>
      <p className="hint">
        Нажмите «Отправить» несколько раз подряд. С защитой лид уходит один раз, без неё — дубли. Заблокируйте
        2 повторные отправки, чтобы открыть причину. Переключатель RTL показывает, как форма ведёт себя в
        арабской вёрстке.
      </p>
      <div className="toggles">
        <label>
          <input type="checkbox" checked={guard} onChange={(e) => { setGuard(e.target.checked); reset() }} />
          Защита от дублей
        </label>
        <label>
          <input type="checkbox" checked={rtl} onChange={(e) => setRtl(e.target.checked)} />
          RTL
        </label>
      </div>
      <form onSubmit={submit} dir={rtl ? 'rtl' : 'ltr'} className="form">
        <input value={name} onChange={(e) => setName(e.target.value)} aria-label="Имя" placeholder="Имя" />
        <input value={phone} onChange={(e) => setPhone(e.target.value)} aria-label="Телефон" placeholder="Телефон" />
        <button className="btn" type="submit">
          Отправить
        </button>
      </form>
      <div className="stat">
        <span>Лидов отправлено: {sent}</span>
        <span>Дублей заблокировано: {blocked}</span>
      </div>
      <p className="note">
        {guard
          ? 'Защита включена: повторы с теми же данными и клики во время отправки отбрасываются.'
          : 'Защита выключена: каждый клик создаёт новый лид.'}
      </p>
    </article>
  )
}
