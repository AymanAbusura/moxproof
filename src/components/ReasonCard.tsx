import type { Reason } from '../data/content'

export default function ReasonCard({ reason, open }: { reason: Reason; open: boolean }) {
  return (
    <article className={open ? 'reason open' : 'reason'}>
      <span className="num">{reason.num}</span>
      {open ? (
        <>
          <h3>{reason.title}</h3>
          <p>{reason.claim}</p>
          <ul>
            {reason.proof.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </>
      ) : (
        <>
          <h3 className="locked">Закрыто</h3>
          <p>Пройдите стенд «{reason.num}» выше, чтобы открыть.</p>
        </>
      )}
    </article>
  )
}
