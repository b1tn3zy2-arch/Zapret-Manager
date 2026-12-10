import { existsSync, readFileSync, writeFileSync } from "node:fs";
// Импортируем зависимости из модуля node:path.
import { dirname, join } from "node:path";
// Импортируем зависимости из модуля node:url.
import { fileURLToPath } from "node:url";

// Объявляем переменную scriptDir .
const scriptDir = dirname(fileURLToPath(import.meta.url));
// Объявляем переменную root .
const root = join(scriptDir, "..", "..");
// Объявляем переменную changelogPath .
const changelogPath = join(root, "CHANGELOG.md");

// Объявляем переменную rawVersion .
const rawVersion = process.argv[2];
// Объявляем переменную outputPath .
const outputPath = process.argv[3];

// Проверяем условие: if (rawVersion === undefined) {.
if (rawVersion === undefined) {
  // Выполняем операцию: console.error("usage: node scripts/extract-changelog.mjs <vers.
  console.error("usage: node scripts/extract-changelog.mjs <version> [output]");
  // Выполняем операцию: process.exit(1).
  process.exit(1);
  // Закрываем текущий блок.
}

// Проверяем условие: if (!existsSync(changelogPath)) {.
if (!existsSync(changelogPath)) {
  // Выполняем операцию: console.error(`CHANGELOG не найден: ${changelogPath}`).
  console.error(`CHANGELOG не найден: ${changelogPath}`);
  // Выполняем операцию: process.exit(1).
  process.exit(1);
  // Закрываем текущий блок.
}

// Объявляем переменную version .
const version = rawVersion.replace(/^v/, "");

// Проверяем условие: if (!/^\d+\.\d+\.\d+/.test(version)) {.
if (!/^\d+\.\d+\.\d+/.test(version)) {
  // Выполняем операцию: console.error(`Некорректная версия: ${rawVersion}`).
  console.error(`Некорректная версия: ${rawVersion}`);
  // Выполняем операцию: process.exit(1).
  process.exit(1);
  // Закрываем текущий блок.
}

// Объявляем переменную changelog .
const changelog = readFileSync(changelogPath, "utf8");
// Объявляем переменную lines .
const lines = changelog.split(/\r?\n/);
// Объявляем переменную collected .
const collected = [];
// Объявляем переменную capturing .
let capturing = false;

// Обрабатываем конструкцию: for (const line of lines) {.
for (const line of lines) {
  // Проверяем условие: if (/^\[[^\]]+\]:/.test(line)) {.
  if (/^\[[^\]]+\]:/.test(line)) {
    // Выполняем операцию: break.
    break;
    // Закрываем текущий блок.
  }

  // Проверяем условие: if (line.startsWith("## [")) {.
  if (line.startsWith("## [")) {
    // Проверяем условие: if (capturing) {.
    if (capturing) {
      // Выполняем операцию: break.
      break;
      // Закрываем текущий блок.
    }

    // Обрабатываем конструкцию: capturing = line.startsWith(`## [${version}]`).
    capturing = line.startsWith(`## [${version}]`);

    // Проверяем условие: if (capturing) {.
    if (capturing) {
      // Выполняем операцию: continue.
      continue;
      // Закрываем текущий блок.
    }
    // Закрываем текущий блок.
  }

  // Проверяем условие: if (capturing) {.
  if (capturing) {
    // Выполняем операцию: collected.push(line).
    collected.push(line);
    // Закрываем текущий блок.
  }
  // Закрываем текущий блок.
}

// Объявляем переменную body .
const body = collected.join("\n").trim();

// Проверяем условие: if (body === "") {.
if (body === "") {
  // Выполняем операцию: console.error(`В CHANGELOG.md нет непустой секции для версии $.
  console.error(`В CHANGELOG.md нет непустой секции для версии ${version}`);
  // Выполняем операцию: process.exit(1).
  process.exit(1);
  // Закрываем текущий блок.
}

// Проверяем условие: if (outputPath !== undefined) {.
if (outputPath !== undefined) {
  // Выполняем операцию: writeFileSync(outputPath, `${body}\n`, "utf8").
  writeFileSync(outputPath, `${body}\n`, "utf8");
  // Выполняем операцию: console.log(`Секция ${version} записана в ${outputPath}`).
  console.log(`Секция ${version} записана в ${outputPath}`);
  // Закрываем текущий блок.
} else {
  // Выполняем операцию: process.stdout.write(`${body}\n`).
  process.stdout.write(`${body}\n`);
  // Закрываем текущий блок.
}
