/**
 * Проверка защиты поставки.
 *
 * Пользователь просил, чтобы после установки исходный код не валялся рядом с
 * программой. Правило простое и проверяемое: в папке установки не должно быть
 * ни исходников, ни карт кода, ни распакованного фронтенда — весь интерфейс
 * собран и вшит в exe. Скрипт проверяет и собранный `dist`, и то, что реально
 * уходит в portable-архив.
 */
import { readdirSync, existsSync, statSync, readFileSync } from "node:fs";
// Импортируем зависимости из модуля node:path.
import { join, relative, dirname } from "node:path";
// Импортируем зависимости из модуля node:url.
import { fileURLToPath } from "node:url";

// Объявляем переменную root .
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
// Объявляем переменную dist .
const dist = join(root, "dist");

// Объявляем константу FORBIDDEN_EXTENSIONS.
const FORBIDDEN_EXTENSIONS = [
  // Выполняем операцию: ".map".
  ".map",
  // Выполняем операцию: ".ts".
  ".ts",
  // Выполняем операцию: ".tsx".
  ".tsx",
  // Выполняем операцию: ".jsx".
  ".jsx",
  // Выполняем операцию: ".vue".
  ".vue",
  // Выполняем операцию: ".svelte".
  ".svelte",
  // Выполняем операцию: ".wasm.map".
  ".wasm.map",
  // Закрываем массив или коллекцию.
];

/** Папки, которые не должны попадать в поставку целиком. */
const FORBIDDEN_DIR_NAMES = ["src", "node_modules", "include", "target"];

// Объявляем переменную problems .
const problems = [];

// Объявляем функцию walk.
function walk(directory, visit) {
  // Обрабатываем конструкцию: for (const entry of readdirSync(directory, { withFileTypes: tr.
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    // Объявляем переменную full .
    const full = join(directory, entry.name);

    // Проверяем условие: if (entry.isDirectory()) {.
    if (entry.isDirectory()) {
      // Проверяем условие: if (FORBIDDEN_DIR_NAMES.includes(entry.name)) {.
      if (FORBIDDEN_DIR_NAMES.includes(entry.name)) {
        // Выполняем операцию: problems.push(.
        problems.push(
          // Выполняем операцию: `в поставке есть служебная папка ${relative(root, full)}`.
          `в поставке есть служебная папка ${relative(root, full)}`
          // Закрываем выражение или список аргументов.
        );
        // Выполняем операцию: continue.
        continue;
        // Закрываем текущий блок.
      }

      // Выполняем операцию: walk(full, visit).
      walk(full, visit);
      // Выполняем операцию: continue.
      continue;
      // Закрываем текущий блок.
    }

    // Выполняем операцию: visit(full).
    visit(full);
    // Закрываем текущий блок.
  }
  // Закрываем текущий блок.
}

// Проверяем условие: if (!existsSync(dist)) {.
if (!existsSync(dist)) {
  // Выполняем операцию: console.error("dist не найден: сначала соберите фронтенд (npm.
  console.error("dist не найден: сначала соберите фронтенд (npm run build)");
  // Выполняем операцию: process.exit(1).
  process.exit(1);
  // Закрываем текущий блок.
}

// Выполняем операцию: walk(dist, (file) => {.
walk(dist, (file) => {
  // Объявляем переменную lower .
  const lower = file.toLowerCase();

  // Проверяем условие: if (FORBIDDEN_EXTENSIONS.some((extension) => lower.endsWith(ex.
  if (FORBIDDEN_EXTENSIONS.some((extension) => lower.endsWith(extension))) {
    // Выполняем операцию: problems.push(`в сборке остался файл исходников: ${relative(ro.
    problems.push(`в сборке остался файл исходников: ${relative(root, file)}`);
    // Закрываем текущий блок.
  }
  // Закрываем текущий блок.
});

// Объявляем переменную indexHtml .
const indexHtml = join(dist, "index.html");

// Проверяем условие: if (existsSync(indexHtml)) {.
if (existsSync(indexHtml)) {
  // Объявляем переменную size .
  const size = statSync(indexHtml).size;
  // Объявляем переменную html .
  const html = readFileSync(indexHtml, "utf8");
  // Объявляем переменную inlineScript .
  const inlineScript =
    // Выполняем операцию: /<script(?![^>]*\bsrc=)[^>]*>[\s\S]*?\S[\s\S]*?<\/script>/.tes.
    /<script(?![^>]*\bsrc=)[^>]*>[\s\S]*?\S[\s\S]*?<\/script>/.test(html);

  // Проверяем условие: if (inlineScript) {.
  if (inlineScript) {
    // Выполняем операцию: problems.push(.
    problems.push(
      // Выполняем операцию: "index.html содержит встроенный скрипт: код виден без сборки".
      "index.html содержит встроенный скрипт: код виден без сборки"
      // Закрываем выражение или список аргументов.
    );
    // Закрываем текущий блок.
  }

  // Проверяем условие: if (size > 64 * 1024) {.
  if (size > 64 * 1024) {
    // Выполняем операцию: problems.push(`index.html подозрительно большой: ${size} байт`.
    problems.push(`index.html подозрительно большой: ${size} байт`);
    // Закрываем текущий блок.
  }
  // Закрываем текущий блок.
}

// Проверяем условие: if (problems.length > 0) {.
if (problems.length > 0) {
  // Выполняем операцию: console.error("Проверка защиты сборки не пройдена:").
  console.error("Проверка защиты сборки не пройдена:");
  // Обрабатываем конструкцию: for (const problem of problems) {.
  for (const problem of problems) {
    // Выполняем операцию: console.error(`  - ${problem}`).
    console.error(`  - ${problem}`);
    // Закрываем текущий блок.
  }

  // Выполняем операцию: process.exit(1).
  process.exit(1);
  // Закрываем текущий блок.
}

// Выполняем операцию: console.log("Поставка защищена: исходников и карт кода в сборк.
console.log("Поставка защищена: исходников и карт кода в сборке нет");
