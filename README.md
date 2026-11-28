# Study Tracker — робота з даними користувача (ЛР №4)

Лабораторна робота №4 з дисципліни «Web-базовані інтелектуальні додатки та сервіси».
Особистий кабінет студента: реєстрація та вхід, серверні сесії, форми з валідацією на клієнті й сервері,
localStorage / sessionStorage і базові механізми захисту даних.

**Стек:** React 19 + Vite (клієнт), Node.js + Express 5 (сервер), MongoDB + Mongoose, express-session + connect-mongo,
zod, bcryptjs, helmet, express-rate-limit. Тести — Postman / Newman.

## Запуск

```bash
npm install
cp .env.example .env        # задайте SESSION_SECRET
npm run seed                # демо-акаунт demo@example.com / Demo12345 (лише локально)
npm run build && npm start  # http://localhost:3004
```

Режим розробки: `npm run server` (API, порт 3004) і `npm run dev` (Vite, порт 5174, проксі /api).
Тести API: `npm run test:api` (сервер має бути запущений) → `reports/newman-report.html`.

## Що реалізовано

| Вимога | Реалізація |
|---|---|
| Збір та обробка даних з форм | Керовані форми React (реєстрація, вхід, профіль, зміна пароля, завдання, видалення акаунта), перевірка при втраті фокуса й перед відправленням, індикатор надійності пароля, показ помилок сервера під полями |
| Локальне сховище | `localStorage`: тема, запамʼятований email, фільтри, автозбереження чернетки завдання; `sessionStorage`: активна вкладка форми входу. Паролі й токени не зберігаються |
| Сесії | `express-session` + MongoDB-сховище, cookie `sid` (HttpOnly, SameSite=Lax, Secure у production), TTL 2 год, перевидача сесії при вході та зміні пароля, завершення інших сесій після зміни пароля |
| Валідація на бекенді | Схеми `zod` для кожного запиту: типи, довжини, формати, enum, підтвердження пароля; відкидання невідомих полів (mass assignment); єдиний формат помилок `{ error: { status, message, details } }` |
| Захист даних | bcrypt-хеш паролів (12 раундів), CSRF-токен, обмеження спроб входу (5 / 15 хв), заголовки безпеки helmet (CSP тощо), блокування NoSQL-операторів, обмеження розміру запиту 10 КБ, доступ лише до власних даних, однакова відповідь для «немає email» і «невірний пароль» |

## API

| Метод | Шлях | Опис |
|---|---|---|
| GET | /api/auth/csrf | CSRF-токен поточної сесії |
| POST | /api/auth/register | Реєстрація |
| POST | /api/auth/login | Вхід |
| POST | /api/auth/logout | Вихід |
| GET | /api/auth/me | Поточний користувач і стан сесії |
| PATCH | /api/users/me | Оновлення профілю |
| PATCH | /api/users/me/password | Зміна пароля |
| DELETE | /api/users/me | Видалення акаунта |
| GET/POST | /api/tasks | Завдання користувача |
| GET/PATCH/DELETE | /api/tasks/:id | Окреме завдання |
| GET | /api/tasks/stats | Статистика |

Запити POST/PATCH/DELETE потребують заголовка `X-CSRF-Token`.
