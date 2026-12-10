import { execFileSync } from "node:child_process";
// Импортируем зависимости из модуля node:fs.
import { existsSync, readFileSync } from "node:fs";
// Импортируем зависимости из модуля node:path.
import { dirname, join } from "node:path";
// Импортируем зависимости из модуля node:url.
import { fileURLToPath } from "node:url";

// Объявляем переменную scriptDir .
const scriptDir = dirname(fileURLToPath(import.meta.url));
// Объявляем переменную root .
const root = join(scriptDir, "..");

// Объявляем переменную steps .
const steps = [
  // Выводим текстовое содержимое в JSX.
  { label: "типы (tsc)", command: "pnpm", args: ["typecheck"] },
  // Выводим текстовое содержимое в JSX.
  { label: "линтер (eslint)", command: "pnpm", args: ["lint"] },
  // Выводим текстовое содержимое в JSX.
  {
    // Выполняем операцию: label: "форматирование (prettier)".
    label: "форматирование (prettier)",
    // Обрабатываем конструкцию: command: "pnpm".
    command: "pnpm",
    // Обрабатываем конструкцию: args: ["format:check"].
    args: ["format:check"],
    // Закрываем текущий блок.
  },
  // Выводим текстовое содержимое в JSX.
  { label: "мёртвый код (knip)", command: "pnpm", args: ["lint:dead"] },
  // Выводим текстовое содержимое в JSX.
  { label: "unit-тесты", command: "pnpm", args: ["test"] },
  // Выводим текстовое содержимое в JSX.
  {
    // Обрабатываем конструкцию: label: "Rust-тесты".
    label: "Rust-тесты",
    // Обрабатываем конструкцию: command: "cargo".
    command: "cargo",
    // Обрабатываем конструкцию: args: ["test", "--manifest-path", "src-tauri/Cargo.toml"].
    args: ["test", "--manifest-path", "src-tauri/Cargo.toml"],
    // Закрываем текущий блок.
  },
  // Выводим текстовое содержимое в JSX.
  {
    // Обрабатываем конструкцию: label: "clippy".
    label: "clippy",
    // Обрабатываем конструкцию: command: "cargo".
    command: "cargo",
    // Обрабатываем конструкцию: args: [.
    args: [
      // Выполняем операцию: "clippy".
      "clippy",
      // Выполняем операцию: "--manifest-path".
      "--manifest-path",
      // Выполняем операцию: "src-tauri/Cargo.toml".
      "src-tauri/Cargo.toml",
      // Выполняем операцию: "--all-targets".
      "--all-targets",
      // Выполняем операцию: "--".
      "--",
      // Выполняем операцию: "-D".
      "-D",
      // Выполняем операцию: "warnings".
      "warnings",
      // Закрываем массив или коллекцию.
    ],
    // Закрываем текущий блок.
  },
  // Закрываем массив или коллекцию.
];

// Проверяем условие: if (process.argv.includes("--skip-tests")) {.
if (process.argv.includes("--skip-tests")) {
  // Выполняем операцию: console.log("Тесты пропущены (--skip-tests)").
  console.log("Тесты пропущены (--skip-tests)");
  // Закрываем текущий блок.
} else {
  // Обрабатываем конструкцию: for (const step of steps) {.
  for (const step of steps) {
    // Выполняем операцию: console.log(`\n=== ${step.label}`).
    console.log(`\n=== ${step.label}`);
    // Выполняем операцию: execFileSync(step.command, step.args, { cwd: root, stdio: "inh.
    execFileSync(step.command, step.args, { cwd: root, stdio: "inherit" });
    // Закрываем текущий блок.
  }
  // Закрываем текущий блок.
}

// Выполняем операцию: console.log("\n=== сборка Tauri").
console.log("\n=== сборка Tauri");
// Выполняем операцию: execFileSync("pnpm", ["tauri", "build"], { cwd: root, stdio: ".
execFileSync("pnpm", ["tauri", "build"], { cwd: root, stdio: "inherit" });

// Выполняем операцию: console.log("\n=== артефакты и контрольные суммы").
console.log("\n=== артефакты и контрольные суммы");
// Выполняем операцию: execFileSync("node", [join(scriptDir, "release-artifacts.mjs").
execFileSync("node", [join(scriptDir, "release-artifacts.mjs")], {
  // Обрабатываем конструкцию: cwd: root.
  cwd: root,
  // Обрабатываем конструкцию: stdio: "inherit".
  stdio: "inherit",
  // Закрываем текущий блок.
});

// Объявляем переменную changelogPath .
const changelogPath = join(root, "..", "CHANGELOG.md");
// Выполняем операцию: const { version } = JSON.parse(.
const { version } = JSON.parse(
  // Выполняем операцию: readFileSync(join(root, "package.json"), "utf8").
  readFileSync(join(root, "package.json"), "utf8")
  // Закрываем выражение или список аргументов.
);

// Проверяем условие: if (!existsSync(changelogPath)) {.
if (!existsSync(changelogPath)) {
  // Выполняем операцию: console.warn("CHANGELOG.md отсутствует — проверка секции верси.
  console.warn("CHANGELOG.md отсутствует — проверка секции версии пропущена");
  // Закрываем текущий блок.
} else {
  // Объявляем переменную changelog .
  const changelog = readFileSync(changelogPath, "utf8");

  // Проверяем условие: if (!changelog.includes(`## [${version}]`)) {.
  if (!changelog.includes(`## [${version}]`)) {
    // Выполняем операцию: console.error(.
    console.error(
      // Выполняем операцию: `В CHANGELOG.md нет секции для версии ${version}. Заполните пе.
      `В CHANGELOG.md нет секции для версии ${version}. Заполните перед публикацией.`
      // Закрываем выражение или список аргументов.
    );
    // Выполняем операцию: process.exitCode = 1.
    process.exitCode = 1;
    // Закрываем текущий блок.
  }
  // Закрываем текущий блок.
}

// Проверяем условие: if (!existsSync(join(root, "release", "SHA256SUMS.txt"))) {.
if (!existsSync(join(root, "release", "SHA256SUMS.txt"))) {
  // Выполняем операцию: console.error("SHA256SUMS.txt не создан").
  console.error("SHA256SUMS.txt не создан");
  // Выполняем операцию: process.exitCode = 1.
  process.exitCode = 1;
  // Закрываем текущий блок.
}

// Выполняем операцию: console.log(.
console.log(
  // Выполняем операцию: "\nРелиз собран локально. Публикация — через тег v" +.
  "\nРелиз собран локально. Публикация — через тег v" +
    // Выполняем операцию: version +.
    version +
    // Выполняем операцию: " в GitHub Actions.".
    " в GitHub Actions."
  // Закрываем выражение или список аргументов.
);
