import { existsSync, readFileSync, writeFileSync } from "node:fs";
// Импортируем зависимости из модуля node:path.
import { dirname, join } from "node:path";
// Импортируем зависимости из модуля node:url.
import { fileURLToPath } from "node:url";

// Объявляем переменную scriptDir .
const scriptDir = dirname(fileURLToPath(import.meta.url));
// Объявляем переменную root .
const root = join(scriptDir, "..");
// Объявляем переменную version .
const version = process.argv[2];

// Проверяем условие: if (version === undefined || !/^\d+\.\d+\.\d+$/.test(version)).
if (version === undefined || !/^\d+\.\d+\.\d+$/.test(version)) {
  // Выполняем операцию: console.error("Использование: node scripts/bump-version.mjs <X.
  console.error("Использование: node scripts/bump-version.mjs <X.Y.Z>");
  // Выполняем операцию: process.exit(1).
  process.exit(1);
  // Закрываем текущий блок.
}

// Объявляем переменную targets .
const targets = [
  // Выводим текстовое содержимое в JSX.
  {
    // Обрабатываем конструкцию: label: "package.json".
    label: "package.json",
    // Выполняем операцию: update(content) {.
    update(content) {
      // Объявляем переменную parsed .
      const parsed = JSON.parse(content);
      // Выполняем операцию: parsed.version = version.
      parsed.version = version;
      // Возвращаем результат: `${JSON.stringify(parsed, null, 2)}\n`.
      return `${JSON.stringify(parsed, null, 2)}\n`;
      // Закрываем текущий блок.
    },
    // Закрываем текущий блок.
  },
  // Выводим текстовое содержимое в JSX.
  {
    // Обрабатываем конструкцию: label: "src-tauri/tauri.conf.json".
    label: "src-tauri/tauri.conf.json",
    // Выполняем операцию: update(content) {.
    update(content) {
      // Объявляем переменную parsed .
      const parsed = JSON.parse(content);
      // Выполняем операцию: parsed.version = version.
      parsed.version = version;
      // Возвращаем результат: `${JSON.stringify(parsed, null, 2)}\n`.
      return `${JSON.stringify(parsed, null, 2)}\n`;
      // Закрываем текущий блок.
    },
    // Закрываем текущий блок.
  },
  // Выводим текстовое содержимое в JSX.
  {
    // Обрабатываем конструкцию: label: "src-tauri/Cargo.toml".
    label: "src-tauri/Cargo.toml",
    // Выполняем операцию: update(content) {.
    update(content) {
      // Возвращаем результат: content.replace(/^version = "[^"]+"/m, `version = "${version}".
      return content.replace(/^version = "[^"]+"/m, `version = "${version}"`);
    },
  },
  {
    label: "src/lib/constants.ts",
    update(content) {
      return content.replace(
        /export const APP_VERSION = "[^"]+"/,
        // Выполняем операцию: `export const APP_VERSION = "${version}"`.
        `export const APP_VERSION = "${version}"`
        // Закрываем выражение или список аргументов.
      );
      // Закрываем текущий блок.
    },
    // Закрываем текущий блок.
  },
  // Выводим текстовое содержимое в JSX.
  {
    // Обрабатываем конструкцию: label: "scripts/build-bitmaps.js".
    label: "scripts/build-bitmaps.js",
    // Выполняем операцию: update(content) {.
    update(content) {
      // Возвращаем результат: content.
      return (
        // Выполняем операцию: content.
        content
          // Выполняем операцию: .replace(/"VERSION [^"]+"/, `"VERSION ${version}"`).
          .replace(/"VERSION [^"]+"/, `"VERSION ${version}"`)
          .replace(/"DPI BYPASS [^"]+"/, `"DPI BYPASS ${version}"`)
        // Закрываем выражение или список аргументов.
      );
      // Закрываем текущий блок.
    },
    // Закрываем текущий блок.
  },
  // Закрываем массив или коллекцию.
];

// Объявляем переменную changelogPath .
const changelogPath = join(root, "..", "CHANGELOG.md");

// Все файлы версии проверяются до первой записи: иначе версия обновится
// в части файлов, и скрипт упадёт на следующем отсутствующем файле.
const missing = targets
  // Выполняем операцию: .map((target) => target.label).
  .map((target) => target.label)
  // Выполняем операцию: .filter((label) => !existsSync(join(root, label))).
  .filter((label) => !existsSync(join(root, label)));

// Проверяем условие: if (missing.length > 0) {.
if (missing.length > 0) {
  // Выполняем операцию: console.error("Не найдены файлы для обновления версии:").
  console.error("Не найдены файлы для обновления версии:");
  // Обрабатываем конструкцию: for (const label of missing) {.
  for (const label of missing) {
    // Выполняем операцию: console.error(`  - ${label}`).
    console.error(`  - ${label}`);
    // Закрываем текущий блок.
  }
  // Выполняем операцию: process.exit(1).
  process.exit(1);
  // Закрываем текущий блок.
}

// Обрабатываем конструкцию: for (const target of targets) {.
for (const target of targets) {
  // Объявляем переменную path .
  const path = join(root, target.label);
  // Объявляем переменную content .
  const content = readFileSync(path, "utf8");
  // Выполняем операцию: writeFileSync(path, target.update(content), "utf8").
  writeFileSync(path, target.update(content), "utf8");
  // Выполняем операцию: console.log(`обновлено: ${target.label}`).
  console.log(`обновлено: ${target.label}`);
  // Закрываем текущий блок.
}

// CHANGELOG удалён намеренно, поэтому это необязательный шаг.
if (!existsSync(changelogPath)) {
  // Выполняем операцию: console.warn("CHANGELOG.md отсутствует — секция версии не доба.
  console.warn("CHANGELOG.md отсутствует — секция версии не добавлена");
  // Выполняем операцию: console.log(`Версия обновлена до ${version}`).
  console.log(`Версия обновлена до ${version}`);
  // Выполняем операцию: process.exit(0).
  process.exit(0);
  // Закрываем текущий блок.
}

// Объявляем переменную changelog .
const changelog = readFileSync(changelogPath, "utf8");

// Проверяем условие: if (!changelog.includes(`## [${version}]`)) {.
if (!changelog.includes(`## [${version}]`)) {
  // Объявляем переменную date .
  const date = new Date().toISOString().slice(0, 10);
  // Объявляем переменную section .
  const section = `## [Unreleased]\n\n## [${version}] - ${date}\n\n### Added\n\n-\n\n### Changed\n\n-\n\n### Fixed\n\n-\n\n`;

  // Выполняем операцию: writeFileSync(.
  writeFileSync(
    // Выполняем операцию: changelogPath.
    changelogPath,
    // Выполняем операцию: changelog.replace("## [Unreleased]\n", section).
    changelog.replace("## [Unreleased]\n", section),
    // Выполняем операцию: "utf8".
    "utf8"
    // Закрываем выражение или список аргументов.
  );
  // Выполняем операцию: console.log(`добавлена секция CHANGELOG для ${version}`).
  console.log(`добавлена секция CHANGELOG для ${version}`);
  // Закрываем текущий блок.
}

// Выполняем операцию: console.log(`Версия обновлена до ${version}`).
console.log(`Версия обновлена до ${version}`);
// Выполняем операцию: console.log(.
console.log(
  // Выполняем операцию: "Дальше: pnpm installer:bitmaps, заполнить CHANGELOG, закоммит.
  "Дальше: pnpm installer:bitmaps, заполнить CHANGELOG, закоммитить, создать тег v" +
    // Выполняем операцию: version.
    version
  // Закрываем выражение или список аргументов.
);
