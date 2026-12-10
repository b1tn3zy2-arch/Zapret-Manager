/**
 * Генерация иконок приложения и трея.
 *
 * Иконки рисуются вектором и растрируются браузером: так один и тот же
 * щит выглядит одинаково на всех размерах, а на 16 пикселях не
 * превращается в кашу из тонких линий. Фон прозрачный — иконка одинаково
 * читается и на светлой, и на тёмной панели задач.
 *
 * Запуск: npm run icons:build
 */
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
// Импортируем зависимости из модуля node:path.
import { dirname, join, resolve } from "node:path";
// Импортируем зависимости из модуля node:url.
import { fileURLToPath } from "node:url";

// Импортируем зависимости из модуля @playwright/test.
import { chromium } from "@playwright/test";

// Объявляем переменную root .
const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
// Объявляем переменную iconsDir .
const iconsDir = join(root, "src-tauri", "icons");
// Объявляем переменную trayDir .
const trayDir = join(iconsDir, "tray");
// Объявляем переменную sourcePng .
const sourcePng = join(iconsDir, "icon-source.png");

// Объявляем константу VIEWBOX.
const VIEWBOX = 1024;

/**
 * Иконка приложения и трея: щит.
 *
 * Обводка задаётся цветом состояния, поворот — для кадров
 * анимации подключения.
 */
function shieldSvg(
  // Выполняем операцию: color.
  color,
  // Выводим текстовое содержимое в JSX.
  { rotation = 0, padding = 0.06, pixels = VIEWBOX } = {}
  // Закрываем выражение или список аргументов.
) {
  // Объявляем переменную scale .
  const scale = 1 - padding * 2;
  // Объявляем переменную offset .
  const offset = VIEWBOX * padding;

  // Размер в пикселях обязателен: при viewBox 1024 и вьюпорте 16x16
  // рисунок выходил за границы кадра, и иконка трея получалась пустой.
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${pixels}" height="${pixels}" viewBox="0 0 ${VIEWBOX} ${VIEWBOX}">
  <g transform="translate(${offset} ${offset}) scale(${scale})">
    <g transform="rotate(${rotation} ${VIEWBOX / 2} ${VIEWBOX / 2})">
      <path
        d="M512 96 L832 208 V448 C832 624 704 768 512 856 C320 768 192 624 192 448 V208 Z"
        fill="none"
        stroke="${color}"
        stroke-width="56"
        stroke-linejoin="round"
        stroke-linecap="round"
      />
    </g>
  </g>
</svg>`;
  // Закрываем текущий блок.
}

// Объявляем функцию render.
async function render(context, markup, size, path) {
  // Объявляем переменную page .
  const page = await context.newPage();
  // Ожидаем завершение операции: await page.setViewportSize({ width: size, height: size }).
  await page.setViewportSize({ width: size, height: size });
  // Ожидаем завершение операции: await page.emulateMedia({ reducedMotion: "reduce" }).
  await page.emulateMedia({ reducedMotion: "reduce" });
  // Ожидаем завершение операции: await page.setContent(.
  await page.setContent(
    // Выполняем операцию: `<!doctype html><html><body style="margin:0;background:transpa.
    `<!doctype html><html><body style="margin:0;background:transparent">${markup}</body></html>`,
    // Выводим текстовое содержимое в JSX.
    { waitUntil: "load" }
    // Закрываем выражение или список аргументов.
  );
  // Ожидаем завершение операции: await page.screenshot({ path, omitBackground: true }).
  await page.screenshot({ path, omitBackground: true });
  // Ожидаем завершение операции: await page.close().
  await page.close();
  // Закрываем текущий блок.
}

// Объявляем функцию main.
async function main() {
  // Выполняем операцию: rmSync(trayDir, { recursive: true, force: true }).
  rmSync(trayDir, { recursive: true, force: true });
  // Выполняем операцию: mkdirSync(trayDir, { recursive: true }).
  mkdirSync(trayDir, { recursive: true });

  // Объявляем переменную browser .
  const browser = await chromium.launch();
  // Объявляем переменную context .
  const context = await browser.newContext({ deviceScaleFactor: 1 });

  // источник для `tauri icon`: прозрачный фон, никакой размытой подложки
  await render(
    // Выполняем операцию: context.
    context,
    // Выполняем операцию: shieldSvg("#00e676", { pixels: VIEWBOX }).
    shieldSvg("#00e676", { pixels: VIEWBOX }),
    // Выполняем операцию: VIEWBOX.
    VIEWBOX,
    // Выполняем операцию: sourcePng.
    sourcePng
    // Закрываем выражение или список аргументов.
  );

  // Объявляем переменную states .
  const states = [
    // Выводим текстовое содержимое в JSX.
    { stem: "idle", color: "#8a8f98" },
    // Выводим текстовое содержимое в JSX.
    { stem: "connected", color: "#00e676" },
    // Выводим текстовое содержимое в JSX.
    { stem: "vpn", color: "#29b6f6" },
    // Выводим текстовое содержимое в JSX.
    { stem: "error", color: "#f4511e" },
    // Закрываем массив или коллекцию.
  ];

  // Обрабатываем конструкцию: for (const size of [16, 32]) {.
  for (const size of [16, 32]) {
    // Обрабатываем конструкцию: for (const state of states) {.
    for (const state of states) {
      // Ожидаем завершение операции: await render(.
      await render(
        // Выполняем операцию: context.
        context,
        // Выполняем операцию: shieldSvg(state.color, {.
        shieldSvg(state.color, {
          // Обрабатываем конструкцию: padding: size === 16 ? 0.04 : 0.06.
          padding: size === 16 ? 0.04 : 0.06,
          // Обрабатываем конструкцию: pixels: size.
          pixels: size,
          // Закрываем текущий блок.
        }),
        // Выполняем операцию: size.
        size,
        // Выполняем операцию: join(trayDir, `${state.stem}-${size}-1.png`).
        join(trayDir, `${state.stem}-${size}-1.png`)
        // Закрываем выражение или список аргументов.
      );
      // Закрываем текущий блок.
    }
    // Закрываем текущий блок.
  }

  // три кадра подключения: щит доворачивается по кругу
  for (const size of [16, 32]) {
    // Обрабатываем конструкцию: for (const frame of [1, 2, 3]) {.
    for (const frame of [1, 2, 3]) {
      // Ожидаем завершение операции: await render(.
      await render(
        // Выполняем операцию: context.
        context,
        // Выполняем операцию: shieldSvg("#ffb300", {.
        shieldSvg("#ffb300", {
          // Обрабатываем конструкцию: rotation: frame * 30.
          rotation: frame * 30,
          // Обрабатываем конструкцию: padding: size === 16 ? 0.04 : 0.06.
          padding: size === 16 ? 0.04 : 0.06,
          // Обрабатываем конструкцию: pixels: size.
          pixels: size,
          // Закрываем текущий блок.
        }),
        // Выполняем операцию: size.
        size,
        // Выполняем операцию: join(trayDir, `connecting-${size}-${frame}.png`).
        join(trayDir, `connecting-${size}-${frame}.png`)
        // Закрываем выражение или список аргументов.
      );
      // Закрываем текущий блок.
    }
    // Закрываем текущий блок.
  }

  // Ожидаем завершение операции: await browser.close().
  await browser.close();
  // Выполняем операцию: writeFileSync(.
  writeFileSync(
    // Выполняем операцию: join(iconsDir, "SOURCE.txt").
    join(iconsDir, "SOURCE.txt"),
    // Выполняем операцию: "Иконки собраны скриптом scripts/build-icons.mjs: npm run icon.
    "Иконки собраны скриптом scripts/build-icons.mjs: npm run icons:build\n",
    // Выполняем операцию: "utf8".
    "utf8"
    // Закрываем выражение или список аргументов.
  );

  // Выполняем операцию: process.stdout.write(`источник: ${sourcePng}\nиконок трея: ${t.
  process.stdout.write(`источник: ${sourcePng}\nиконок трея: ${trayDir}\n`);
  // Закрываем текущий блок.
}

// Ожидаем завершение операции: await main().
await main();
