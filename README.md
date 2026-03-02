# BlendFlowers v0.1

MVP-реализация игры на `HTML + CSS + JS + Node.js + Express + SQLite3 + CORS`.

## Стек
- `express`
- `sqlite3` + `sqlite`
- `cors`
- Клиент: чистый `HTML/CSS/JS`

## Запуск
1. Установить Node.js `18+`.
2. Установить зависимости:
   ```bash
   npm install
   ```
3. Запустить сервер:
   ```bash
   npm start
   ```
4. Открыть в браузере:
   - `http://localhost:3000`

## Что уже реализовано
- Поле и базовые инструменты: плуг, посадка, лейка, сбор, продажа.
- Жизненный цикл: `needs_water -> growing -> mature -> thirsty`.
- Таймеры роста и производственные циклы (`yieldInterval`) по тирам.
- Первичный туториал (первые обязательные шаги).
- Магазин семян после первого успешного сбора огненного цветка.
- Детерминированные рецепты слияния (по `fusion_table.md`).
- Спец-селекция между одинаковыми родителями с шансом мутации `50%`.
- Офлайн-прогресс с лимитом `8` часов.
- Расширение поля по прогрессу и монетам.
- Prestige-lite с выбором перка.
- Сохранение в `SQLite` (1 слот) + API для dev-reset.

## Структура
- `server.js` — запуск Express и API.
- `src/gameConfig.js` — баланс, тайминги, рецепты, правила.
- `src/gameEngine.js` — логика состояния и игровых действий.
- `src/db.js` — работа с SQLite.
- `public/` — клиент.
- `public/assets/` — ассеты интерфейса (иконки/фоны/аудио/шрифты).
- `data/blendflowers.sqlite` — файл сохранения.

## API
- `GET /api/config` — конфиг клиента.
- `GET /api/state` — текущее состояние.
- `POST /api/action` — игровое действие.
- `POST /api/dev/reset` — сброс сейва (для разработки).

Пример `POST /api/action`:
```json
{
  "type": "plant",
  "payload": { "cellId": 0, "seedKey": "fire" }
}
```

## Ассеты интерфейса
- Манифест: `public/assets/manifest.json`
- Локальная инструкция: `public/assets/README.md`
- Чеклист подготовки ассетов: `docs/ui_assets_checklist.md`
