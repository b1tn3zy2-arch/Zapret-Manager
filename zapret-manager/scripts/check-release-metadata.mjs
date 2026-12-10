import { readFileSync, existsSync, statSync, readdirSync } from "node:fs";
// Импортируем зависимости из модуля node:path.
import { dirname, join } from "node:path";
// Импортируем зависимости из модуля node:url.
import { fileURLToPath } from "node:url";

// Объявляем переменную scriptDir .
const scriptDir = dirname(fileURLToPath(import.meta.url));
// Объявляем переменную root .
const root = join(scriptDir, "..");
// Объявляем переменную problems .
const problems = [];
// Объявляем переменную warnings .
const warnings = [];

// Объявляем функцию read.
function read(relative) {
  // Объявляем переменную path .
  const path = join(root, relative);

  // Возвращаем результат: existsSync(path) ? readFileSync(path, "utf8") : null.
  return existsSync(path) ? readFileSync(path, "utf8") : null;
  // Закрываем текущий блок.
}

// Объявляем функцию check.
function check(condition, message) {
  // Проверяем условие: if (!condition) {.
  if (!condition) {
    // Выполняем операцию: problems.push(message).
    problems.push(message);
    // Закрываем текущий блок.
  }
  // Закрываем текущий блок.
}

/** Ссылка на issues репозитория zapret: баг-репорт приложения ушёл бы в чужой проект. */
const UPSTREAM_ISSUES = "github.com/Flowseal/zapret-discord-youtube/issues";

// Объявляем переменную pkg .
const pkg = JSON.parse(read("package.json"));
// Объявляем переменную tauriConf .
const tauriConf = JSON.parse(read("src-tauri/tauri.conf.json"));
// Объявляем переменную cargo .
const cargo = read("src-tauri/Cargo.toml");
// Объявляем переменную constants .
const constants = read("src/lib/constants.ts");
// Объявляем переменную version .
const version = pkg.version;

// Выполняем операцию: check(.
check(
  // Выполняем операцию: tauriConf.version === version.
  tauriConf.version === version,
  // Выполняем операцию: `версия различается: package.json ${version}, tauri.conf.json.
  `версия различается: package.json ${version}, tauri.conf.json ${tauriConf.version}`
  // Закрываем выражение или список аргументов.
);
// Выполняем операцию: check(.
check(
  // Выполняем операцию: cargo !== null && cargo.includes(`version = "${version}"`).
  cargo !== null && cargo.includes(`version = "${version}"`),
  // Выполняем операцию: `версия не найдена в src-tauri/Cargo.toml: ${version}`.
  `версия не найдена в src-tauri/Cargo.toml: ${version}`
  // Закрываем выражение или список аргументов.
);
// Выполняем операцию: check(.
check(
  // Выполняем операцию: constants !== null && constants.includes(`APP_VERSION = "${ver.
  constants !== null && constants.includes(`APP_VERSION = "${version}"`),
  // Выполняем операцию: `APP_VERSION в src/lib/constants.ts не совпадает с ${version}`.
  `APP_VERSION в src/lib/constants.ts не совпадает с ${version}`
  // Закрываем выражение или список аргументов.
);

// Объявляем переменную changelog .
const changelog = read("../CHANGELOG.md");

// Проверяем условие: if (changelog !== null) {.
if (changelog !== null) {
  // Выполняем операцию: check(.
  check(
    // Выполняем операцию: changelog.includes(`## [${version}]`).
    changelog.includes(`## [${version}]`),
    // Выполняем операцию: `в CHANGELOG.md нет секции [${version}]`.
    `в CHANGELOG.md нет секции [${version}]`
    // Закрываем выражение или список аргументов.
  );
  // Закрываем текущий блок.
}

// Приложение не публикуется, поэтому в README и CHANGELOG не должно быть ссылок,
// которые обещают релиз, билд CI или баг-репорты в несуществующем репозитории.
for (const [name, content] of [
  // Выполняем операцию: ["README.md", read("../README.md")].
  ["README.md", read("../README.md")],
  // Выполняем операцию: ["CHANGELOG.md", changelog].
  ["CHANGELOG.md", changelog],
  // Закрываем массив или коллекцию.
]) {
  // Проверяем условие: if (content === null) {.
  if (content === null) {
    // файлы удалены намеренно: отсутствие не ломает сборку, но о нём стоит знать
    warnings.push(`${name} отсутствует — проверка ссылок пропущена`);
    // Выполняем операцию: continue.
    continue;
    // Закрываем текущий блок.
  }
  // Проверяем условие: if (content.includes(UPSTREAM_ISSUES)) {.
  if (content.includes(UPSTREAM_ISSUES)) {
    // Выполняем операцию: problems.push(.
    problems.push(
      // Выполняем операцию: `${name} отправляет баг-репорты в upstream-репозиторий zapret`.
      `${name} отправляет баг-репорты в upstream-репозиторий zapret`
      // Закрываем выражение или список аргументов.
    );
    // Закрываем текущий блок.
  }
  // Обрабатываем конструкцию: for (const marker of ["USER/zapret-manager", "github.com/my-ac.
  for (const marker of ["USER/zapret-manager", "github.com/my-account"]) {
    // Проверяем условие: if (content.includes(marker)) {.
    if (content.includes(marker)) {
      // Выполняем операцию: problems.push(.
      problems.push(
        // Выполняем операцию: `${name} содержит незаполненную или тестовую ссылку ${marker}`.
        `${name} содержит незаполненную или тестовую ссылку ${marker}`
        // Закрываем выражение или список аргументов.
      );
      // Закрываем текущий блок.
    }
    // Закрываем текущий блок.
  }
  // Закрываем текущий блок.
}

// Проверяем условие: if (warnings.length > 0) {.
if (warnings.length > 0) {
  // Обрабатываем конструкцию: for (const warning of warnings) {.
  for (const warning of warnings) {
    // Выполняем операцию: console.warn(`Предупреждение: ${warning}`).
    console.warn(`Предупреждение: ${warning}`);
    // Закрываем текущий блок.
  }
  // Закрываем текущий блок.
}

/**
 * Отдаваемые файлы в release/ не должны быть старее свежей сборки.
 *
 * Раньше каталог наполнялся отдельной командой release:artifacts, и её легко
 * забыть вызвать: сборка собирала новые установщики в
 * src-tauri/target/release/bundle, а release/ оставался с прошлого раза.
 * Установка такого установщика молча оставляла старую сборку, и правки
 * в приложении не появлялись вообще.
 */
const bundleToStaged = [
  // Выполняем операцию: ["src-tauri/target/release/bundle/nsis", "release"].
  ["src-tauri/target/release/bundle/nsis", "release"],
  // Выполняем операцию: ["src-tauri/target/release/bundle/msi", "release"].
  ["src-tauri/target/release/bundle/msi", "release"],
  // Закрываем массив или коллекцию.
];

// Обрабатываем конструкцию: for (const [bundleDir, stageDir] of bundleToStaged) {.
for (const [bundleDir, stageDir] of bundleToStaged) {
  // Объявляем переменную bundlePath .
  const bundlePath = join(root, bundleDir);
  // Объявляем переменную stagePath .
  const stagePath = join(root, stageDir);

  // Проверяем условие: if (!existsSync(bundlePath) || !existsSync(stagePath)) {.
  if (!existsSync(bundlePath) || !existsSync(stagePath)) {
    // Выполняем операцию: continue.
    continue;
    // Закрываем текущий блок.
  }

  // Обрабатываем конструкцию: for (const name of readdirSync(bundlePath)) {.
  for (const name of readdirSync(bundlePath)) {
    // Проверяем условие: if (!/\.(exe|msi)$/i.test(name)) {.
    if (!/\.(exe|msi)$/i.test(name)) {
      // Выполняем операцию: continue.
      continue;
      // Закрываем текущий блок.
    }

    // Объявляем переменную fresh .
    const fresh = statSync(join(bundlePath, name)).mtimeMs;
    // Объявляем переменную stagedPath .
    const stagedPath = join(stagePath, name);

    // Проверяем условие: if (!existsSync(stagedPath)) {.
    if (!existsSync(stagedPath)) {
      // Выполняем операцию: problems.push(.
      problems.push(
        // Выполняем операцию: `${name} собран, но не отдан в release/ — запусти release:arti.
        `${name} собран, но не отдан в release/ — запусти release:artifacts`
        // Закрываем выражение или список аргументов.
      );
      // Выполняем операцию: continue.
      continue;
      // Закрываем текущий блок.
    }

    // Проверяем условие: if (statSync(stagedPath).mtimeMs < fresh) {.
    if (statSync(stagedPath).mtimeMs < fresh) {
      // Выполняем операцию: problems.push(.
      problems.push(
        // Выполняем операцию: `${name} в release/ старее свежей сборки — запусти release:art.
        `${name} в release/ старее свежей сборки — запусти release:artifacts, иначе установится старый битд`
        // Закрываем выражение или список аргументов.
      );
      // Закрываем текущий блок.
    }
    // Закрываем текущий блок.
  }
  // Закрываем текущий блок.
}

// Проверяем условие: if (problems.length > 0) {.
if (problems.length > 0) {
  // Выполняем операцию: console.error("Метаданные релиза требуют правки:").
  console.error("Метаданные релиза требуют правки:");
  // Обрабатываем конструкцию: for (const problem of problems) {.
  for (const problem of problems) {
    // Выполняем операцию: console.error(`  - ${problem}`).
    console.error(`  - ${problem}`);
    // Закрываем текущий блок.
  }
  // Выполняем операцию: process.exitCode = 1.
  process.exitCode = 1;
  // Закрываем текущий блок.
} else {
  // Выполняем операцию: console.log(`Метаданные релиза в порядке (версия ${version})`).
  console.log(`Метаданные релиза в порядке (версия ${version})`);
  // Закрываем текущий блок.
}
