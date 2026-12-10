import { readFileSync, readdirSync, statSync } from "node:fs";
// Импортируем зависимости из модуля node:path.
import { join, relative } from "node:path";

// Объявляем константу ROOT.
const ROOT = process.cwd();

// Объявляем константу ALLOWED_HOSTS.
const ALLOWED_HOSTS = new Set([
  // Выполняем операцию: "api.github.com".
  "api.github.com",
  // Выполняем операцию: "cdn.cloudflare.steamstatic.com".
  "cdn.cloudflare.steamstatic.com",
  // Выполняем операцию: "store.steampowered.com".
  "store.steampowered.com",
  // Выполняем операцию: "github.com".
  "github.com",
  // Выполняем операцию: "objects.githubusercontent.com".
  "objects.githubusercontent.com",
  // Выполняем операцию: "raw.githubusercontent.com".
  "raw.githubusercontent.com",
  // Выполняем операцию: "freeipapi.com".
  "freeipapi.com",
  // Выполняем операцию: "ipapi.co".
  "ipapi.co",
  // Выполняем операцию: "ipwho.is".
  "ipwho.is",
  // Выполняем операцию: "www.w3.org".
  "www.w3.org",
  // Выполняем операцию: "wireguard.com".
  "wireguard.com",
  // Выполняем операцию: "www.wireguard.com".
  "www.wireguard.com",
  // Выполняем операцию: "example.com".
  "example.com",
  // Выполняем операцию: "example.test".
  "example.test",
  // Выполняем операцию: "evil.example.com".
  "evil.example.com",
  // Выполняем операцию: "sub.example.com".
  "sub.example.com",
  // Закрываем массив или коллекцию.
]);

// Объявляем константу IGNORED_PATHS.
const IGNORED_PATHS = ["src/assets/flags", "src/i18n/", "src-tauri/target"];

// Объявляем константу IGNORED_SUFFIXES.
const IGNORED_SUFFIXES = [".test.ts", ".test.tsx", "_tests.rs", ".svg"];

// Объявляем функцию walk.
function walk(directory) {
  // Возвращаем результат: readdirSync(directory).flatMap((entry) => {.
  return readdirSync(directory).flatMap((entry) => {
    // Объявляем переменную full .
    const full = join(directory, entry);

    // Возвращаем результат: statSync(full).isDirectory() ? walk(full) : [full].
    return statSync(full).isDirectory() ? walk(full) : [full];
    // Закрываем текущий блок.
  });
  // Закрываем текущий блок.
}

// Объявляем функцию isIgnored.
function isIgnored(relativePath) {
  // Проверяем условие: if (IGNORED_SUFFIXES.some((suffix) => relativePath.endsWith(su.
  if (IGNORED_SUFFIXES.some((suffix) => relativePath.endsWith(suffix))) {
    // Возвращаем результат: true.
    return true;
    // Закрываем текущий блок.
  }

  // Возвращаем результат: IGNORED_PATHS.some((prefix) => relativePath.startsWith(prefix).
  return IGNORED_PATHS.some((prefix) => relativePath.startsWith(prefix));
  // Закрываем текущий блок.
}

// Объявляем константу URL_PATTERN.
const URL_PATTERN = /https?:\/\/[^\s"'`)>]+/g;
const findings = [];
const allowedSeen = new Set();

const roots = [join(ROOT, "src"), join(ROOT, "src-tauri", "src")];

for (const root of roots) {
  for (const file of walk(root)) {
    const relativePath = relative(ROOT, file).replaceAll("\\", "/");

    if (isIgnored(relativePath)) {
      continue;
    }

    const text = readFileSync(file, "utf8");

    for (const match of text.matchAll(URL_PATTERN)) {
      const url = match[0];
      const host = new URL(url).hostname;

      if (ALLOWED_HOSTS.has(host)) {
        allowedSeen.add(host);
        continue;
      }

      findings.push({ file: relativePath, url });
    }

    if (/@import\s+url\(\s*["']?https?:/i.test(text)) {
      // Выполняем операцию: findings.push({ file: relativePath, url: "@import url(http...).
      findings.push({ file: relativePath, url: "@import url(http...)" });
      // Закрываем текущий блок.
    }

    // Проверяем условие: if (/fonts\.googleapis\.com|fonts\.gstatic\.com/i.test(text)).
    if (/fonts\.googleapis\.com|fonts\.gstatic\.com/i.test(text)) {
      // Выполняем операцию: findings.push({ file: relativePath, url: "google fonts" }).
      findings.push({ file: relativePath, url: "google fonts" });
      // Закрываем текущий блок.
    }

    // Проверяем условие: if (/cdn\.jsdelivr|cdnjs\.cloudflare|unpkg\.com/i.test(text)).
    if (/cdn\.jsdelivr|cdnjs\.cloudflare|unpkg\.com/i.test(text)) {
      // Выполняем операцию: findings.push({ file: relativePath, url: "external cdn" }).
      findings.push({ file: relativePath, url: "external cdn" });
      // Закрываем текущий блок.
    }
    // Закрываем текущий блок.
  }
  // Закрываем текущий блок.
}

// Выполняем операцию: process.stdout.write(.
process.stdout.write(
  // Выполняем операцию: `allowed hosts used: ${[...allowedSeen].sort().join(", ") || ".
  `allowed hosts used: ${[...allowedSeen].sort().join(", ") || "none"}\n`
  // Закрываем выражение или список аргументов.
);
// Выполняем операцию: process.stdout.write(`unexpected urls: ${findings.length}\n`).
process.stdout.write(`unexpected urls: ${findings.length}\n`);

// Обрабатываем конструкцию: for (const finding of findings.slice(0, 30)) {.
for (const finding of findings.slice(0, 30)) {
  // Выполняем операцию: process.stdout.write(`  ${finding.file}: ${finding.url}\n`).
  process.stdout.write(`  ${finding.file}: ${finding.url}\n`);
  // Закрываем текущий блок.
}

// Проверяем условие: if (findings.length > 0) {.
if (findings.length > 0) {
  // Выполняем операцию: process.stdout.write(.
  process.stdout.write(
    // Выполняем операцию: "FAIL: offline-first audit found unexpected external URLs\n".
    "FAIL: offline-first audit found unexpected external URLs\n"
    // Закрываем выражение или список аргументов.
  );
  // Выполняем операцию: process.exitCode = 1.
  process.exitCode = 1;
  // Закрываем текущий блок.
} else {
  // Выполняем операцию: process.stdout.write("PASS: no unexpected external URLs\n").
  process.stdout.write("PASS: no unexpected external URLs\n");
  // Закрываем текущий блок.
}
