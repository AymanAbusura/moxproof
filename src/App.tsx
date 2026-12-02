import { useCallback, useState } from 'react'
import { PROFILE, REASONS, type ReasonId } from './data/content'
import Factory from './components/Factory'
import AgentLab from './components/AgentLab'
import SafeForm from './components/SafeForm'
import Workflow from './components/Workflow'
import Stack from './components/Stack'
import ReasonCard from './components/ReasonCard'

type Unlocked = Record<ReasonId, boolean>

export default function App() {
  const [unlocked, setUnlocked] = useState<Unlocked>({ scale: false, ai: false, quality: false })

  const unlock = useCallback((id: ReasonId) => {
    setUnlocked((prev) => (prev[id] ? prev : { ...prev, [id]: true }))
  }, [])

  const count = Object.values(unlocked).filter(Boolean).length
  const done = count === REASONS.length

  return (
    <>
      <header className="topbar">
        <span className="logo">A/</span>
        <nav>
          <a href="#demo">Демо</a>
          <a href="#workflow">AI Workflow</a>
          <a href="#stack">Стек</a>
        </nav>
        <span className="progress" aria-live="polite">
          {count}/{REASONS.length} причин
        </span>
      </header>

      <main>
        <section className="hero">
          <p className="eyebrow">тестовое задание · MOX</p>
          <h1>
            Не читай, что я умею.
            <br />
            <span className="accent">Запусти и проверь.</span>
          </h1>
          <p className="lead">
            Три мини-стенда ниже — это три причины работать со мной. Каждый можно потрогать: ваши действия
            меняют результат. Откроете все три — получите итог.
          </p>
          <div className="meter" role="progressbar" aria-valuemin={0} aria-valuemax={3} aria-valuenow={count}>
            {REASONS.map((r) => (
              <span key={r.id} className={unlocked[r.id] ? 'seg on' : 'seg'} />
            ))}
          </div>
        </section>

        <section id="demo" className="demos">
          <Factory onUnlock={() => unlock('scale')} />
          <AgentLab onUnlock={() => unlock('ai')} />
          <SafeForm onUnlock={() => unlock('quality')} />
        </section>

        <section className="verdict" aria-live="polite">
          <h2>{done ? 'Итог: три причины открыты' : 'Что вы узнаете'}</h2>
          <div className="reasons">
            {REASONS.map((r) => (
              <ReasonCard key={r.id} reason={r} open={unlocked[r.id]} />
            ))}
          </div>
          {done && (
            <div className="cta">
              <p>Если близко — давайте работать вместе.</p>
              <a className="btn" href={PROFILE.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a className="btn ghost" href={PROFILE.portfolio} target="_blank" rel="noreferrer">
                Портфолио
              </a>
            </div>
          )}
        </section>

        <Workflow />
        <Stack />
      </main>

      <footer>
        <span>{PROFILE.name}</span>
        <span>{PROFILE.role}</span>
      </footer>
    </>
  )
}
