import { STACK } from '../data/content'

export default function Stack() {
  return (
    <section id="stack" className="block">
      <h2>Стек</h2>
      <p className="lead">Минимум зависимостей — всё в клиенте, секретов в репозитории нет.</p>
      <div className="grid">
        {STACK.map((g) => (
          <article key={g.title} className="card">
            <h3>{g.title}</h3>
            <ul className="tags">
              {g.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
            <p>{g.why}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
