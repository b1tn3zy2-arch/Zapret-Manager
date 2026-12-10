import { readFileSync, writeFileSync } from "node:fs";
// Импортируем зависимости из модуля node:path.
import { dirname, resolve } from "node:path";
// Импортируем зависимости из модуля node:url.
import { fileURLToPath } from "node:url";

// Объявляем переменную scriptDir .
const scriptDir = dirname(fileURLToPath(import.meta.url));
// Объявляем переменную installerDir .
const installerDir = resolve(scriptDir, "..", "src-tauri", "installer");

// Объявляем переменную sources .
const sources = [
  // Выполняем операцию: "languages\\russian.nsh".
  "languages\\russian.nsh",
  // Выполняем операцию: "languages\\english.nsh".
  "languages\\english.nsh",
  // Выполняем операцию: "include\\Variables.nsh".
  "include\\Variables.nsh",
  // Выполняем операцию: "include\\Logging.nsh".
  "include\\Logging.nsh",
  // Выполняем операцию: "include\\Checks.nsh".
  "include\\Checks.nsh",
  // Выполняем операцию: "include\\Pages.nsh".
  "include\\Pages.nsh",
  // Выполняем операцию: "include\\Components.nsh".
  "include\\Components.nsh",
  // Выполняем операцию: "include\\Finish.nsh".
  "include\\Finish.nsh",
  // Выполняем операцию: "include\\Hooks.nsh".
  "include\\Hooks.nsh",
  // Закрываем массив или коллекцию.
];

// Объявляем переменную header .
const header = [
  // Выполняем операцию: "; Zapret Manager - NSIS installer hooks and custom pages.".
  "; Zapret Manager - NSIS installer hooks and custom pages.",
  // Выполняем операцию: "; GENERATED FILE - do not edit it, edit the sources and run `.
  "; GENERATED FILE - do not edit it, edit the sources and run `pnpm run installer:hooks`.",
  // Выполняем операцию: "; Sources:".
  "; Sources:",
  // Выполняем операцию: ...sources.map((source) => `;   ${source}`).
  ...sources.map((source) => `;   ${source}`),
  // Выполняем операцию: ";".
  ";",
  // Выполняем операцию: "; Tauri includes this single file by absolute path (bundle >.
  "; Tauri includes this single file by absolute path (bundle > windows > nsis > installerHooks).",
  // Выполняем операцию: "; NSIS resolves relative !include paths against the directory.
  "; NSIS resolves relative !include paths against the directory of the rendered installer",
  // Выполняем операцию: "; script, not against this file, so every installer source is.
  "; script, not against this file, so every installer source is inlined here.",
  // Выполняем операцию: "".
  "",
  // Закрываем массив или коллекцию.
].join("\r\n");

// Объявляем переменную body .
const body = sources
  // Выполняем операцию: .map((source) => {.
  .map((source) => {
    // Объявляем переменную content .
    const content = readFileSync(resolve(installerDir, source), "utf8").replace(
      // Выполняем операцию: /^\uFEFF/.
      /^\uFEFF/,
      // Выполняем операцию: "".
      ""
      // Закрываем выражение или список аргументов.
    );
    // Объявляем переменную badDirective .
    const badDirective = content.match(/^\s*;[a-z]+/im);
    // Проверяем условие: if (badDirective) {.
    if (badDirective) {
      // Выполняем операцию: throw new Error(.
      throw new Error(
        // Выполняем операцию: `${source}: NSIS directives must start with "!" (found "${badD.
        `${source}: NSIS directives must start with "!" (found "${badDirective[0].trim()}")`
        // Закрываем выражение или список аргументов.
      );
      // Закрываем текущий блок.
    }
    // Возвращаем результат: `; -----------------------------------------------------------.
    return `; ---------------------------------------------------------------- ${source}\r\n${content.replace(/\s+$/, "")}\r\n`;
    // Закрываем текущий блок.
  })
  // Выполняем операцию: .join("\r\n").
  .join("\r\n");

// Объявляем переменную target .
const target = resolve(installerDir, "hooks.nsh");
// Объявляем переменную output .
const output = `${header}${body}`;
// Объявляем переменную utf8Bom .
const utf8Bom = `\uFEFF${output}`;

// Проверяем условие: if (process.argv.includes("--check")) {.
if (process.argv.includes("--check")) {
  // Объявляем переменную current .
  let current = "";
  // Выполняем операцию: try {.
  try {
    // Обрабатываем конструкцию: current = readFileSync(target, "utf8").
    current = readFileSync(target, "utf8");
    // Закрываем текущий блок.
  } catch {
    // Обрабатываем конструкцию: current = "".
    current = "";
    // Закрываем текущий блок.
  }
  // Проверяем условие: if (current === utf8Bom) {.
  if (current === utf8Bom) {
    // Выполняем операцию: process.stdout.write("hooks.nsh is up to date\n").
    process.stdout.write("hooks.nsh is up to date\n");
    // Выполняем операцию: process.exit(0).
    process.exit(0);
    // Закрываем текущий блок.
  }
  // Выполняем операцию: process.stdout.write("hooks.nsh is stale, run `pnpm run instal.
  process.stdout.write("hooks.nsh is stale, run `pnpm run installer:hooks`\n");
  // Выполняем операцию: process.exit(1).
  process.exit(1);
  // Закрываем текущий блок.
}

// Выполняем операцию: writeFileSync(target, utf8Bom, "utf8").
writeFileSync(target, utf8Bom, "utf8");
// Выполняем операцию: process.stdout.write(.
process.stdout.write(
  // Выполняем операцию: `hooks.nsh: ${sources.length} sources, ${output.length} bytes.
  `hooks.nsh: ${sources.length} sources, ${output.length} bytes -> ${target}\n`
  // Закрываем выражение или список аргументов.
);
