import { useState } from 'react'

interface AgentSpec {
  name: string
  schedule: string
  model: string
  tools: string[]
  steps: string[]
}

const PRESETS = [
  'Каждое утро собирай отчёт по трекеру и присылай в Telegram',
  'Раз в час проверяй конкурентов в вебе и пиши сводку в Slack',
  'Анализируй рекламные креативы и предлагай варианты текстов',
]

function buildSpec(prompt: string): AgentSpec {
  const t = prompt.toLowerCase()
  const tools: string[] = []
  const steps: string[] = []

  if (/трекер|keitaro|отчёт|отчет/.test(t)) {
    tools.push('Tracker API')
    steps.push('Забрать статистику кликов и конверсий из трекера')
  }
  if (/веб|конкурент|поиск|исслед/.test(t)) {
    tools.push('Web research')
    steps.push('Найти и прочитать релевантные страницы')
  }
  if (/креатив|текст|генер/.test(t)) {
    tools.push('LLM generation')
    steps.push('Разобрать креативы и сгенерировать варианты')
  }
  if (tools.length === 0) {
    tools.push('LLM reasoning')
    steps.push('Разложить задачу на шаги и выполнить')
  }

  const notify = /telegram|телеграм/.test(t) ? 'Telegram' : /slack|слак/.test(t) ? 'Slack' : /whatsapp|ватсап/.test(t) ? 'WhatsApp' : null
  if (notify) {
    tools.push(`${notify} notify`)
    steps.push(`Отправить итог в ${notify}`)
  } else {
    steps.push('Вернуть результат в интерфейс')
  }

  let schedule = 'по запросу'
  if (/утро|ежедневно|каждый день/.test(t)) schedule = 'каждый день, 09:00'
  else if (/час/.test(t)) schedule = 'каждый час'
  else if (/недел/.test(t)) schedule = 'раз в неделю'

  const model = /креатив|текст|генер/.test(t) ? 'Claude' : /веб|исслед|конкурент/.test(t) ? 'Gemini' : 'OpenAI'
  const name = prompt.trim().split(/\s+/).slice(0, 4).join(' ') || 'Агент'
  return { name, schedule, model, tools, steps }
}

export default function AgentLab({ onUnlock }: { onUnlock: () => void }) {
  const [prompt, setPrompt] = useState(PRESETS[0])
  const [spec, setSpec] = useState<AgentSpec | null>(null)

  const generate = () => {
    if (!prompt.trim()) return
    setSpec(buildSpec(prompt))
    onUnlock()
  }

  return (
    <article className="demo">
      <header>
        <span className="num">02</span>
        <h2>Конструктор агентов</h2>
      </header>
      <p className="hint">
        Опишите задачу — получите спецификацию агента. Это правиловая демо-версия без внешних ключей;
        в моём AI Agent SaaS такую спецификацию создаёт LLM (Claude, OpenAI, Gemini), инструменты подключаются
        через MCP и Composio, расписание — через Inngest.
      </p>
      <div className="chips">
        {PRESETS.map((p) => (
          <button key={p} className="chip" onClick={() => setPrompt(p)}>
            {p.slice(0, 28)}…
          </button>
        ))}
      </div>
      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        rows={3}
        aria-label="Описание задачи для агента"
      />
      <button className="btn" onClick={generate} disabled={!prompt.trim()}>
        Создать агента
      </button>
      {spec && (
        <div className="spec">
          <dl>
            <dt>Агент</dt>
            <dd>{spec.name}</dd>
            <dt>Расписание</dt>
            <dd>{spec.schedule}</dd>
            <dt>Модель</dt>
            <dd>{spec.model}</dd>
            <dt>Инструменты</dt>
            <dd>{spec.tools.join(' · ')}</dd>
          </dl>
          <ol>
            {spec.steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </div>
      )}
    </article>
  )
}
