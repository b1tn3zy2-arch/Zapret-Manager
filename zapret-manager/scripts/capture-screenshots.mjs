import { mkdirSync } from "node:fs";
// Импортируем зависимости из модуля node:path.
import { dirname, join } from "node:path";
// Импортируем зависимости из модуля node:url.
import { fileURLToPath } from "node:url";

// Импортируем зависимости из модуля @playwright/test.
import { chromium } from "@playwright/test";

// Импортируем зависимости из модуля ../e2e/mock-tauri.ts.
import { mockTauri, MOCK_FOLDER } from "../e2e/mock-tauri.ts";

// Объявляем переменную scriptDir .
const scriptDir = dirname(fileURLToPath(import.meta.url));
// Объявляем переменную root .
const root = join(scriptDir, "..");
// Объявляем переменную outputDir .
const outputDir = join(root, "docs", "screenshots");
// Объявляем переменную url .
const url = process.env.SCREENSHOTS_URL ?? "http://localhost:1420/";

// Объявляем константу SHOTS.
const SHOTS = [
  // Выводим текстовое содержимое в JSX.
  { name: "dashboard", nav: null },
  // Выводим текстовое содержимое в JSX.
  { name: "strategies", nav: "Стратегии" },
  // Выводим текстовое содержимое в JSX.
  { name: "logs", nav: "Логи" },
  // Выводим текстовое содержимое в JSX.
  { name: "settings", nav: "Настройки" },
  // Закрываем массив или коллекцию.
];

// Выполняем операцию: mkdirSync(outputDir, { recursive: true }).
mkdirSync(outputDir, { recursive: true });

// Объявляем переменную browser .
const browser = await chromium.launch();
// Объявляем переменную page .
const page = await browser.newPage({
  // Обрабатываем конструкцию: viewport: { width: 1280, height: 800 }.
  viewport: { width: 1280, height: 800 },
  // Обрабатываем конструкцию: deviceScaleFactor: 2.
  deviceScaleFactor: 2,
  // Закрываем текущий блок.
});

// Ожидаем завершение операции: await mockTauri(page, { strategiesFolder: MOCK_FOLDER }).
await mockTauri(page, { strategiesFolder: MOCK_FOLDER });
// Ожидаем завершение операции: await page.goto(url).
await page.goto(url);
// Ожидаем завершение операции: await page.waitForSelector("nav[aria-label='Основная навигация.
await page.waitForSelector("nav[aria-label='Основная навигация']");
// Ожидаем завершение операции: await page.waitForTimeout(2500).
await page.waitForTimeout(2500);

// Обрабатываем конструкцию: for (const shot of SHOTS) {.
for (const shot of SHOTS) {
  // Проверяем условие: if (shot.nav !== null) {.
  if (shot.nav !== null) {
    // Ожидаем завершение операции: await page.
    await page
      // Выполняем операцию: .locator("nav[aria-label='Основная навигация']").
      .locator("nav[aria-label='Основная навигация']")
      // Выполняем операцию: .getByRole("button", { name: shot.nav, exact: true }).
      .getByRole("button", { name: shot.nav, exact: true })
      // Выполняем операцию: .click().
      .click();
    // Ожидаем завершение операции: await page.waitForTimeout(1800).
    await page.waitForTimeout(1800);
    // Закрываем текущий блок.
  }

  // Объявляем переменную target .
  const target = join(outputDir, `${shot.name}.png`);
  // Ожидаем завершение операции: await page.screenshot({ path: target }).
  await page.screenshot({ path: target });
  // Выполняем операцию: console.log(`saved: ${target}`).
  console.log(`saved: ${target}`);
  // Закрываем текущий блок.
}

// Ожидаем завершение операции: await browser.close().
await browser.close();
