# UniDone

[![CI/CD Pipeline](https://github.com/annarudenko2023/unidone/actions/workflows/ci-cd.yml/badge.svg)](https://github.com/annarudenko2023/unidone/actions/workflows/ci-cd.yml)

**UniDone** — простий трекер студентських завдань: додавай лаби, курсові й дедлайни, став пріоритети та відстежуй прогрес.

🌐 **Live Demo:** https://unidone.vercel.app <!-- замініть на свій Production URL з Vercel -->

## Ідея MVP

Студент має багато дрібних завдань з різних дисциплін. UniDone дає один список, де можна:

- додати завдання з пріоритетом (низький / середній / високий), категорією та дедлайном;
- позначити завдання виконаним і бачити загальний прогрес;
- фільтрувати завдання (усі / активні / виконані / термінові — через feature flag);
- не втратити дані: завдання зберігаються в `localStorage`.

## Стек технологій

| Сфера       | Інструменти                                              |
| ----------- | -------------------------------------------------------- |
| Frontend    | React 19, Vite                                           |
| Якість коду | ESLint, Prettier                                         |
| Тестування  | Vitest, Testing Library, Playwright, @vitest/coverage-v8 |
| CI/CD       | GitHub Actions, Vercel                                   |
| Аналітика   | PostHog (події, воронки, session replay, feature flags)  |
| Моніторинг  | Sentry (помилки, performance, алерти)                    |

## Запуск

```bash
git clone https://github.com/annarudenko2023/unidone.git
cd unidone
npm install
cp .env.example .env   # додайте ключі PostHog / Sentry (необов'язково)
npm run dev            # http://localhost:5173
```

## Скрипти

| Команда                 | Опис                                               |
| ----------------------- | -------------------------------------------------- |
| `npm run dev`           | сервер розробки                                    |
| `npm run build`         | продуктова збірка в `dist/`                        |
| `npm run preview`       | локальний запуск зібраного артефакту               |
| `npm run lint`          | статичний аналіз ESLint                            |
| `npm run test:unit`     | unit та інтеграційні тести                         |
| `npm run test:coverage` | тести + HTML-звіт покриття (`coverage/index.html`) |
| `npm run test:e2e`      | наскрізні тести Playwright                         |

## Структура

```
src/
  components/   UI-компоненти (TaskForm, TaskList, TaskItem, Filters, StatsBar)
  hooks/        useTasks — стан завдань
  lib/          бізнес-логіка (tasks.js), localStorage, PostHog, Sentry
tests/          unit та інтеграційні тести (Vitest)
e2e/            наскрізні тести (Playwright)
.github/        CI/CD pipeline (GitHub Actions)
```

## Стратегія розгалуження

GitFlow: `main` — стабільна версія, `develop` — інтеграція, `feature/*` — окремі задачі. Зміни потрапляють у `develop`/`main` лише через Pull Request з Code Review та зеленим CI.
