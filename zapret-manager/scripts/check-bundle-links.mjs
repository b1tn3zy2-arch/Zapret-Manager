import { existsSync, readdirSync, readFileSync } from "node:fs";
// Импортируем зависимости из модуля node:path.
import { dirname, join } from "node:path";
// Импортируем зависимости из модуля node:url.
import { fileURLToPath } from "node:url";

// Объявляем переменную scriptDir .
const scriptDir = dirname(fileURLToPath(import.meta.url));
// Объявляем переменную root .
const root = join(scriptDir, "..");
// Объявляем переменную distDir .
const distDir = join(root, "dist");

/**
 * Ссылки, которые не должны попасть в поставляемое приложение:
 * - issues upstream-репозитория zapret: баг-репорт ушёл бы в чужой проект;
 * - незаполненный `USER/` или тестовый `my-account`: ссылка ведёт в никуда.
 */
const FORBIDDEN = [
  // Выводим текстовое содержимое в JSX.
  {
    // Обрабатываем конструкцию: marker: "github.com/Flowseal/zapret-discord-youtube/issues".
    marker: "github.com/Flowseal/zapret-discord-youtube/issues",
    // Обрабатываем конструкцию: reason: "ссылка на issues upstream-репозитория zapret".
    reason: "ссылка на issues upstream-репозитория zapret",
    // Закрываем текущий блок.
  },
  // Выводим текстовое содержимое в JSX.
  {
    // Обрабатываем конструкцию: marker: "USER/zapret-manager".
    marker: "USER/zapret-manager",
    // Обрабатываем конструкцию: reason: "незаполненный плейсхолдер репозитория".
    reason: "незаполненный плейсхолдер репозитория",
    // Закрываем текущий блок.
  },
  // Выводим текстовое содержимое в JSX.
  {
    // Обрабатываем конструкцию: marker: "github.com/my-account".
    marker: "github.com/my-account",
    // Обрабатываем конструкцию: reason: "тестовое значение вместо реального адреса".
    reason: "тестовое значение вместо реального адреса",
    // Закрываем текущий блок.
  },
  // Закрываем массив или коллекцию.
];

// Проверяем условие: if (!existsSync(distDir)) {.
if (!existsSync(distDir)) {
  // Выполняем операцию: console.error("dist/ не найден — сначала соберите фронтенд: pn.
  console.error("dist/ не найден — сначала соберите фронтенд: pnpm build");
  // Выполняем операцию: process.exit(1).
  process.exit(1);
  // Закрываем текущий блок.
}

// Объявляем переменную files .
const files = readdirSync(distDir, { recursive: true })
  // Выполняем операцию: .map((entry) => join(distDir, String(entry))).
  .map((entry) => join(distDir, String(entry)))
  // Выполняем операцию: .filter((path) => path.endsWith(".js") || path.endsWith(".css".
  .filter((path) => path.endsWith(".js") || path.endsWith(".css"));

// Проверяем условие: if (files.length === 0) {.
if (files.length === 0) {
  // Выполняем операцию: console.error("dist/ не содержит собранного бандла (.js/.css)".
  console.error("dist/ не содержит собранного бандла (.js/.css)");
  // Выполняем операцию: process.exit(1).
  process.exit(1);
  // Закрываем текущий блок.
}

// Объявляем переменную problems .
const problems = [];

// Обрабатываем конструкцию: for (const file of files) {.
for (const file of files) {
  // Объявляем переменную content .
  const content = readFileSync(file, "utf8");
  // Объявляем переменную name .
  const name = file.slice(root.length + 1);

  // Обрабатываем конструкцию: for (const { marker, reason } of FORBIDDEN) {.
  for (const { marker, reason } of FORBIDDEN) {
    // Проверяем условие: if (content.includes(marker)) {.
    if (content.includes(marker)) {
      // Выполняем операцию: problems.push(`${name}: ${reason} (${marker})`).
      problems.push(`${name}: ${reason} (${marker})`);
      // Закрываем текущий блок.
    }
    // Закрываем текущий блок.
  }
  // Закрываем текущий блок.
}

// Проверяем условие: if (problems.length > 0) {.
if (problems.length > 0) {
  // Выполняем операцию: console.error("В собранном бандле есть ссылки, которые ведут н.
  console.error("В собранном бандле есть ссылки, которые ведут не туда:");
  // Обрабатываем конструкцию: for (const problem of problems) {.
  for (const problem of problems) {
    // Выполняем операцию: console.error(`  - ${problem}`).
    console.error(`  - ${problem}`);
    // Закрываем текущий блок.
  }
  // Выполняем операцию: console.error("\nПересоберите фронтенд: pnpm build").
  console.error("\nПересоберите фронтенд: pnpm build");
  // Выполняем операцию: process.exitCode = 1.
  process.exitCode = 1;
  // Закрываем текущий блок.
} else {
  // Выполняем операцию: console.log(`Ссылки в собранном бандле в порядке (${files.leng.
  console.log(`Ссылки в собранном бандле в порядке (${files.length} файл.)`);
  // Закрываем текущий блок.
}
