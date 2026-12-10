# Запуск Zapret Manager без сборки (dev-режим)

Проект лежит в папке `zapret-1.1.0`, код приложения — в подпапке `zapret-manager`.
Собранные релизы лежат в `zapret-manager\release\` и для запуска из кода не нужны.

## Что нужно на машине

- **Node.js 22** (LTS) — https://nodejs.org
- **pnpm** — ставится через `corepack enable` (идёт с Node) или `npm i -g pnpm`
- **Rust** (stable, MSVC) — https://rustup.rs
- Windows 10/11 x64, WebView2 ставится сам при установке стабильной версии;
  для dev-режима нужен установленный Microsoft Edge/WebView2 Runtime.

## Запуск из папки (без сборки релиза)

```powershell
cd zapret-1.1.0\zapret-manager

# 1. Зависимости (один раз; при повторном запуске — быстро, из кэша)
pnpm install

# 2. Запуск приложения в dev-режиме (vite + Tauri, с горячей перезагрузкой)
pnpm tauri dev
```

Первый `tauri dev` компилирует Rust-бэкенд — это занимает несколько минут.
Дальше приложение стартует за секунды, правки фронтенда подхватываются на лету.

Если `pnpm` не находится в PATH, а Node ставился в нестандартную папку,
добавьте папку Node в PATH или запускайте полный путь к `pnpm.cmd`.

## Альтернативы

```powershell
# Только фронтенд в браузере (без Tauri-бэкенда: сеть/VPN не заработают,
# интерфейс и логика экранов работают на моках)
pnpm dev
# открыть http://localhost:1420

# Проверка перед релизом (типы, линтер, тесты, cargo)
pnpm release:check

# Полная сборка установщиков в release\
pnpm tauri build
pnpm release:artifacts
```

## Структура папок

- `zapret-manager\src\` — интерфейс (React + TypeScript + Tailwind)
- `zapret-manager\src-tauri\` — backend на Rust (команды, трей, VPN, обновления)
- `zapret-manager\release\` — готовые установщики последнего релиза (оставлен для удобства)
- `zapret-manager\resources\` — вшитые ресурсы: стратегии zapret, winws, Xray, списки

## Частые проблемы

- **Первый запуск висит на компиляции Rust** — нормально, следующие старты быстрые.
- **Порт 1420 занят** — закройте предыдущий `pnpm tauri dev` / vite (Ctrl+C в его консоли).
- **Ошибка WebView2** — установите Microsoft Edge WebView2 Runtime.
- **Стратегии не скачиваются** — первый запуск распаковывает встроенные ресурсы сам,
  интернет для этого не требуется.
