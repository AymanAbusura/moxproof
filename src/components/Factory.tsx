import { useEffect, useRef, useState } from 'react'

const GEOS = [
  { code: 'de', name: 'Немецкий', rtl: false },
  { code: 'fr', name: 'Французский', rtl: false },
  { code: 'es', name: 'Испанский', rtl: false },
  { code: 'pl', name: 'Польский', rtl: false },
  { code: 'tr', name: 'Турецкий', rtl: false },
  { code: 'ar', name: 'Арабский', rtl: true },
]

const STEPS = ['Парсинг HTML', 'Перевод (DeepL)', 'Проверка вёрстки', 'Кросс-браузерный тест']

const TOTAL = 40000

export default function Factory({ onUnlock }: { onUnlock: () => void }) {
  const [selected, setSelected] = useState<string[]>(['de', 'ar'])
  const [log, setLog] = useState<string[]>([])
  const [running, setRunning] = useState(false)
  const [done, setDone] = useState(0)
  const timer = useRef<number | null>(null)

  useEffect(() => () => {
    if (timer.current) window.clearTimeout(timer.current)
  }, [])

  const toggle = (code: string) => {
    if (running) return
    setSelected((s) => (s.includes(code) ? s.filter((c) => c !== code) : [...s, code]))
  }

  const run = () => {
    if (running || selected.length === 0) return
    setRunning(true)
    setLog([])
    const queue: string[] = []
    for (const code of selected) {
      const geo = GEOS.find((g) => g.code === code)!
      STEPS.forEach((step) => queue.push(`[${code}] ${step}`))
      if (geo.rtl) queue.splice(queue.length - 1, 0, `[${code}] RTL: dir="rtl", зеркалирование отступов и иконок`)
      queue.push(`[${code}] ✓ готово`)
    }
    let i = 0
    const tick = () => {
      setLog((l) => [...l, queue[i]])
      if (queue[i].includes('✓')) setDone((d) => d + 1)
      i += 1
      if (i < queue.length) {
        timer.current = window.setTimeout(tick, 260)
      } else {
        setRunning(false)
        onUnlock()
      }
    }
    tick()
  }

  const pct = Math.min(100, (done / GEOS.length) * 100)

  return (
    <article className="demo">
      <header>
        <span className="num">01</span>
        <h2>Фабрика лендингов</h2>
      </header>
      <p className="hint">
        Выберите рынки и запустите пайплайн локализации. Это симуляция процесса, которым я пользуюсь в
        работе (DeepL + проверка вёрстки).
      </p>
      <div className="chips">
        {GEOS.map((g) => (
          <button
            key={g.code}
            className={selected.includes(g.code) ? 'chip on' : 'chip'}
            onClick={() => toggle(g.code)}
            aria-pressed={selected.includes(g.code)}
            disabled={running}
          >
            {g.name}
            {g.rtl ? ' · RTL' : ''}
          </button>
        ))}
      </div>
      <button className="btn" onClick={run} disabled={running || selected.length === 0}>
        {running ? 'Выполняется…' : `Запустить для ${selected.length} рынк.`}
      </button>
      <pre className="log" aria-live="polite">
        {log.length ? log.join('\n') : '> ожидание запуска'}
      </pre>
      <div className="stat">
        <span>Обработано в этой сессии: {done}</span>
        <span>Реальный счётчик за 4 года: {TOTAL.toLocaleString('ru-RU')}+</span>
      </div>
      <div className="bar">
        <i style={{ width: `${pct}%` }} />
      </div>
    </article>
  )
}
