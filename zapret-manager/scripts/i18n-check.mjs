import { readFileSync, readdirSync, statSync } from "node:fs";
// Импортируем зависимости из модуля node:path.
import { basename, join, relative } from "node:path";

// Объявляем константу ROOT.
const ROOT = process.cwd();
// Объявляем константу SRC.
const SRC = join(ROOT, "src");

// Объявляем константу ENFORCED_PREFIXES.
const ENFORCED_PREFIXES = [
  // Выполняем операцию: "src/components/".
  "src/components/",
  // Выполняем операцию: "src/pages/".
  "src/pages/",
  // Выполняем операцию: "src/tray/".
  "src/tray/",
  // Выполняем операцию: "src/hooks/".
  "src/hooks/",
  // Выполняем операцию: "src/lib/".
  "src/lib/",
  // Выполняем операцию: "src/App.tsx".
  "src/App.tsx",
  // Закрываем массив или коллекцию.
];

// Объявляем константу ALLOWED_FILES.
const ALLOWED_FILES = [
  // Выполняем операцию: "src/lib/format.ts".
  "src/lib/format.ts",
  // Выполняем операцию: "src/lib/trafficUtils.ts".
  "src/lib/trafficUtils.ts",
  // Выполняем операцию: "src/lib/resources.ts".
  "src/lib/resources.ts",
  // Выполняем операцию: "src/lib/pingUtils.ts".
  "src/lib/pingUtils.ts",
  // Выполняем операцию: "src/hooks/useStrategyRunner.ts".
  "src/hooks/useStrategyRunner.ts",
  // Закрываем массив или коллекцию.
];

// Объявляем константу IGNORED_SUFFIXES.
const IGNORED_SUFFIXES = [".test.ts", ".test.tsx"];

// Объявляем функцию walk.
function walk(directory) {
  // Объявляем переменную entries .
  const entries = readdirSync(directory);

  // Возвращаем результат: entries.flatMap((entry) => {.
  return entries.flatMap((entry) => {
    // Объявляем переменную full .
    const full = join(directory, entry);

    // Возвращаем результат: statSync(full).isDirectory() ? walk(full) : [full].
    return statSync(full).isDirectory() ? walk(full) : [full];
    // Закрываем текущий блок.
  });
  // Закрываем текущий блок.
}

// Объявляем функцию loadDictionary.
function loadDictionary(name) {
  // Объявляем переменную path .
  const path = join(SRC, "i18n", `${name}.ts`);
  // Объявляем переменную text .
  const text = readFileSync(path, "utf8");
  // Объявляем переменную start .
  const start = text.indexOf("export const");
  // Объявляем переменную bodyStart .
  const bodyStart = text.indexOf("{", start);
  // Объявляем переменную bodyEnd .
  const bodyEnd = text.lastIndexOf("};");
  // Объявляем переменную literal .
  const literal = text.slice(bodyStart, bodyEnd + 1);
  // Объявляем переменную factory .
  const factory = new Function(`"use strict"; return (${literal});`);

  // Возвращаем результат: factory().
  return factory();
  // Закрываем текущий блок.
}

// Объявляем функцию flattenKeys.
function flattenKeys(value, prefix, target) {
  // Обрабатываем конструкцию: for (const [key, child] of Object.entries(value)) {.
  for (const [key, child] of Object.entries(value)) {
    // Объявляем переменную path .
    const path = prefix === "" ? key : `${prefix}.${key}`;

    // Проверяем условие: if (typeof child === "string") {.
    if (typeof child === "string") {
      // Выполняем операцию: target.add(path).
      target.add(path);
      // Закрываем текущий блок.
    } else if (typeof child === "object" && child !== null) {
      // Выполняем операцию: flattenKeys(child, path, target).
      flattenKeys(child, path, target);
      // Закрываем текущий блок.
    }
    // Закрываем текущий блок.
  }
  // Закрываем текущий блок.
}

// Объявляем переменную ruKeys .
const ruKeys = new Set();
// Объявляем переменную enKeys .
const enKeys = new Set();

// Выполняем операцию: flattenKeys(loadDictionary("ru"), "", ruKeys).
flattenKeys(loadDictionary("ru"), "", ruKeys);
// Выполняем операцию: flattenKeys(loadDictionary("en"), "", enKeys).
flattenKeys(loadDictionary("en"), "", enKeys);

// Объявляем переменную missingInEn .
const missingInEn = [...ruKeys].filter((key) => !enKeys.has(key));
// Объявляем переменную missingInRu .
const missingInRu = [...enKeys].filter((key) => !ruKeys.has(key));

// Объявляем константу CYRILLIC.
const CYRILLIC = /\p{Script=Cyrillic}/u;
// Объявляем переменную findings .
const findings = [];

// Обрабатываем конструкцию: for (const file of walk(SRC)) {.
for (const file of walk(SRC)) {
  // Объявляем переменную relativePath .
  const relativePath = relative(ROOT, file).replaceAll("\\", "/");
  // Объявляем переменную enforced .
  const enforced = ENFORCED_PREFIXES.some(
    // Выполняем операцию: (prefix) =>.
    (prefix) =>
      // Выполняем операцию: relativePath.startsWith(prefix).
      relativePath.startsWith(prefix)
    // Закрываем выражение или список аргументов.
  );

  // Проверяем условие: if (.
  if (
    // Выполняем операцию: !enforced ||.
    !enforced ||
    // Выполняем операцию: ALLOWED_FILES.includes(relativePath) ||.
    ALLOWED_FILES.includes(relativePath) ||
    // Выполняем операцию: IGNORED_SUFFIXES.some((suffix) => relativePath.endsWith(suffix.
    IGNORED_SUFFIXES.some((suffix) => relativePath.endsWith(suffix))
    // Закрываем выражение или список аргументов.
  ) {
    // Выполняем операцию: continue.
    continue;
    // Закрываем текущий блок.
  }

  // Объявляем переменную lines .
  const lines = readFileSync(file, "utf8").split(/\r?\n/);

  // Обрабатываем конструкцию: for (const [index, line] of lines.entries()) {.
  for (const [index, line] of lines.entries()) {
    // Объявляем переменную strings .
    const strings = line.match(/"[^"\r\n]*"|'[^'\r\n]*'|`[^`\r\n]*`/gu) ?? [];

    if (strings.some((value) => CYRILLIC.test(value))) {
      findings.push({ file: relativePath, line: index + 1 });
    }
  }
}

process.stdout.write(`missing keys in en: ${missingInEn.length}\n`);

for (const key of missingInEn.slice(0, 20)) {
  process.stdout.write(`  ru only: ${key}\n`);
}

process.stdout.write(`missing keys in ru: ${missingInRu.length}\n`);

for (const key of missingInRu.slice(0, 20)) {
  process.stdout.write(`  en only: ${key}\n`);
}

process.stdout.write(`hardcoded ru strings in UI: ${findings.length}\n`);

for (const finding of findings.slice(0, 30)) {
  process.stdout.write(`  ${finding.file}:${finding.line}\n`);
}

const failed =
  missingInEn.length > 0 || missingInRu.length > 0 || findings.length > 0;

if (failed) {
  process.stdout.write(`FAIL: ${basename(import.meta.url)} found issues\n`);
  process.exitCode = 1;
} else {
  process.stdout.write("PASS: i18n dictionaries and UI strings are clean\n");
}
