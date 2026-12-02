import { useState } from 'react'
import { MISTAKES, STAGES, WORKFLOW_META } from '../data/workflow'

export default function Workflow() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="workflow" className="block">
      <h2>AI Workflow</h2>
      <p className="lead">Как это приложение было сделано: что делал AI, что делал я.</p>

      <ul className="tags">
        {WORKFLOW_META.tools.map((t) => (
          <li key={t}>{t}</li>
        ))}
        {WORKFLOW_META.totalMinutes !== null && <li>Всего: {WORKFLOW_META.totalMinutes} мин</li>}
        {WORKFLOW_META.tokens !== null && <li>Токены: {WORKFLOW_META.tokens.toLocaleString('ru-RU')}</li>}
      </ul>

      <div className="acc">
        {STAGES.map((s, i) => (
          <div key={s.title} className={open === i ? 'acc-item open' : 'acc-item'}>
            <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}>
              <span>{s.title}</span>
              <small>
                {s.who}
                {s.minutes !== null ? ` · ${s.minutes} мин` : ''}
              </small>
            </button>
            {open === i && (
              <div className="acc-body">
                <p>{s.summary}</p>
                {s.prompt && <blockquote>{s.prompt}</blockquote>}
              </div>
            )}
          </div>
        ))}
      </div>

      {MISTAKES.length > 0 && (
        <div className="mistakes">
          <h3>Где AI ошибся</h3>
          <ul>
            {MISTAKES.map((m) => (
              <li key={m.problem}>
                <b>{m.problem}</b> — {m.fix}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}
