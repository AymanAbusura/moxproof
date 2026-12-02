# Почему Ayman — интерактивное тестовое

Три интерактивных стенда раскрывают три причины работать вместе. Есть разделы **AI Workflow** и **Стек**.

## Запуск

```bash
npm install
npm run dev      # разработка
npm run build    # проверка типов + сборка в dist/
```

## Деплой на Vercel

1. Создайте репозиторий на GitHub и запушьте проект.
2. На vercel.com: Add New → Project → выберите репозиторий.
3. Framework Preset: Vite (определится сам). Build: `npm run build`, Output: `dist`.
4. Deploy. Публичная ссылка готова.

## Структура

- `src/data/content.ts` — причины, профиль, стек
- `src/data/workflow.ts` — AI Workflow (время, токены, ошибки — **заполните своими**)
- `src/components/` — три стенда, карточки причин, секции
- `AI_WORKLOG.md` — лог процесса разработки

## Секреты

Бэкенда и API-ключей нет, переменные окружения не используются.
# moxproof
