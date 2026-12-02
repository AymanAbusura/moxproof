export type ReasonId = 'scale' | 'ai' | 'quality'

export interface Reason {
  id: ReasonId
  num: string
  title: string
  claim: string
  proof: string[]
}

export const PROFILE = {
  name: 'Айман Абусура',
  role: 'Fullstack-разработчик · ИИ-разработка и автоматизация',
  github: 'https://github.com/AymanAbusura',
  portfolio: 'https://aymanabusura.vercel.app/',
}

export const REASONS: Reason[] = [
  {
    id: 'scale',
    num: '01',
    title: 'Я довожу до результата в больших объёмах',
    claim: '40 000+ лендингов и прелендингов за 4 года — это не про «быстро накидать», а про систему.',
    proof: [
      'Автоматизированный перевод через DeepL API с сохранением HTML-структуры и вёрстки',
      'RTL-вёрстка и локализация под арабоязычные рынки',
      'Кроссбраузерность и адаптив как стандарт, а не доработка',
    ],
  },
  {
    id: 'ai',
    num: '02',
    title: 'Я строю AI-продукты, а не только пользуюсь AI',
    claim: 'Свои LLM-платформы: генерация лендингов, AI Agent SaaS, локальная транскрибация.',
    proof: [
      'AI Agent SaaS: Claude, OpenAI, Gemini, MCP и Composio, расписание на Inngest',
      'AI-платформа для лендингов и анализа креативов: React, Node.js, Prisma, Redis, BullMQ',
      'Локальная транскрибация на Ollama без отправки данных во внешние сервисы',
    ],
  },
  {
    id: 'quality',
    num: '03',
    title: 'Я думаю о надёжности и краевых случаях',
    claim: 'Защита от повторной отправки, автотесты на Playwright и Puppeteer, нормальная инфраструктура.',
    proof: [
      'Механизмы защиты форм от дублей отправки',
      'Автоматизация UI-сценариев: Playwright, Puppeteer',
      'Хостинги, DNS, SSL, Docker, Nginx — довожу сервис до живой ссылки',
    ],
  },
]

export interface StackGroup {
  title: string
  items: string[]
  why: string
}

export const STACK: StackGroup[] = [
  {
    title: 'Frontend',
    items: ['React 18', 'TypeScript', 'Vite', 'CSS (без UI-китов)'],
    why: 'Приложение статичное и интерактивное — Vite даёт мгновенный dev-цикл, TypeScript ловит ошибки до запуска.',
  },
  {
    title: 'Backend / БД',
    items: ['Не используется'],
    why: 'Бэкенд здесь не нужен: все демо работают на клиенте. Так в репозитории физически нет секретов и API-ключей.',
  },
  {
    title: 'AI и разработка',
    items: ['Claude (Sonnet 5.5)', 'Claude Code-подобное окружение с файлами и шеллом'],
    why: 'Модель писала код по моему брифу, я ставил задачи, проверял и правил результат.',
  },
  {
    title: 'Хостинг',
    items: ['Vercel', 'GitHub'],
    why: 'Деплой из репозитория за минуту, публичная ссылка и автоматические обновления при пуше.',
  },
]
