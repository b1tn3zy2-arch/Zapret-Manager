import { readdir, readFile, stat } from "node:fs/promises";
// Импортируем зависимости из модуля node:path.
import path from "node:path";
// Импортируем зависимости из модуля node:zlib.
import { gzipSync } from "node:zlib";
// Импортируем зависимости из модуля node:process.
import process from "node:process";

// Объявляем константу DIST_DIR.
const DIST_DIR = path.resolve("dist/assets");

// Объявляем константу LIMITS.
const LIMITS = {
  // Обрабатываем конструкцию: jsTotalKbGzip: 400.
  jsTotalKbGzip: 400,
  // Обрабатываем конструкцию: cssKbGzip: 50.
  cssKbGzip: 50,
  // Обрабатываем конструкцию: mainChunkKbGzip: 200.
  mainChunkKbGzip: 200,
  // Закрываем текущий блок.
};

// Объявляем функцию toKb.
function toKb(bytes) {
  // Возвращаем результат: Math.round((bytes / 1024) * 10) / 10.
  return Math.round((bytes / 1024) * 10) / 10;
  // Закрываем текущий блок.
}

// Объявляем функцию listAssets.
async function listAssets(extension) {
  // Объявляем переменную entries .
  const entries = await readdir(DIST_DIR);
  // Возвращаем результат: entries.filter((entry) => entry.endsWith(extension)).
  return entries.filter((entry) => entry.endsWith(extension));
  // Закрываем текущий блок.
}

// Объявляем функцию gzipSize.
async function gzipSize(filePath) {
  // Объявляем переменную content .
  const content = await readFile(filePath);
  // Возвращаем результат: gzipSync(content, { level: 9 }).length.
  return gzipSync(content, { level: 9 }).length;
  // Закрываем текущий блок.
}

// Объявляем функцию measure.
async function measure() {
  // Объявляем переменную jsFiles .
  const jsFiles = await listAssets(".js");
  // Объявляем переменную cssFiles .
  const cssFiles = await listAssets(".css");

  // Объявляем переменную js .
  const js = [];
  // Обрабатываем конструкцию: for (const file of jsFiles) {.
  for (const file of jsFiles) {
    // Объявляем переменную filePath .
    const filePath = path.join(DIST_DIR, file);
    // Выполняем операцию: const [raw, gz] = await Promise.all([stat(filePath), gzipSize(.
    const [raw, gz] = await Promise.all([stat(filePath), gzipSize(filePath)]);
    // Выполняем операцию: js.push({ file, raw: raw.size, gzip: gz }).
    js.push({ file, raw: raw.size, gzip: gz });
    // Закрываем текущий блок.
  }

  // Объявляем переменную css .
  const css = [];
  // Обрабатываем конструкцию: for (const file of cssFiles) {.
  for (const file of cssFiles) {
    // Объявляем переменную filePath .
    const filePath = path.join(DIST_DIR, file);
    // Выполняем операцию: const [raw, gz] = await Promise.all([stat(filePath), gzipSize(.
    const [raw, gz] = await Promise.all([stat(filePath), gzipSize(filePath)]);
    // Выполняем операцию: css.push({ file, raw: raw.size, gzip: gz }).
    css.push({ file, raw: raw.size, gzip: gz });
    // Закрываем текущий блок.
  }

  // Возвращаем результат: { js, css }.
  return { js, css };
  // Закрываем текущий блок.
}

// Объявляем функцию sumGzip.
function sumGzip(files) {
  // Возвращаем результат: files.reduce((total, file) => total + file.gzip, 0).
  return files.reduce((total, file) => total + file.gzip, 0);
  // Закрываем текущий блок.
}

// Объявляем функцию findMainChunk.
function findMainChunk(files) {
  // Возвращаем результат: (.
  return (
    // Выполняем операцию: files.find((file) => file.file.startsWith("index-")) ??.
    files.find((file) => file.file.startsWith("index-")) ??
    // Выполняем операцию: files.reduce((largest, file) => (file.gzip > largest.gzip ? fi.
    files.reduce((largest, file) => (file.gzip > largest.gzip ? file : largest))
    // Закрываем выражение или список аргументов.
  );
  // Закрываем текущий блок.
}

// Объявляем функцию main.
async function main() {
  // Выполняем операцию: const { js, css } = await measure().
  const { js, css } = await measure();
  // Объявляем переменную jsTotalGzip .
  const jsTotalGzip = sumGzip(js);
  // Объявляем переменную cssTotalGzip .
  const cssTotalGzip = sumGzip(css);
  // Объявляем переменную mainChunk .
  const mainChunk = findMainChunk(js);

  // Выполняем операцию: console.log("chunk                                  raw KB   g.
  console.log("chunk                                  raw KB   gzip KB");
  // Обрабатываем конструкцию: for (const file of [...js, ...css].sort((a, b) => b.gzip - a.g.
  for (const file of [...js, ...css].sort((a, b) => b.gzip - a.gzip)) {
    // Выполняем операцию: console.log(.
    console.log(
      // Выполняем операцию: `${file.file.padEnd(38)} ${toKb(file.raw).toFixed(1).padStart(.
      `${file.file.padEnd(38)} ${toKb(file.raw).toFixed(1).padStart(7)} ${toKb(
        file.gzip
      )
        .toFixed(1)
        .padStart(9)}`
      // Закрываем выражение или список аргументов.
    );
    // Закрываем текущий блок.
  }

  // Выполняем операцию: console.log("").
  console.log("");
  // Выполняем операцию: console.log(.
  console.log(
    // Выполняем операцию: `js total (gzip):   ${toKb(jsTotalGzip)} KB  / ${LIMITS.jsTota.
    `js total (gzip):   ${toKb(jsTotalGzip)} KB  / ${LIMITS.jsTotalKbGzip} KB`
    // Закрываем выражение или список аргументов.
  );
  // Выполняем операцию: console.log(.
  console.log(
    // Выполняем операцию: `css total (gzip):  ${toKb(cssTotalGzip)} KB  / ${LIMITS.cssKb.
    `css total (gzip):  ${toKb(cssTotalGzip)} KB  / ${LIMITS.cssKbGzip} KB`
    // Закрываем выражение или список аргументов.
  );
  // Выполняем операцию: console.log(.
  console.log(
    // Выполняем операцию: `main chunk (gzip): ${toKb(mainChunk.gzip)} KB  / ${LIMITS.mai.
    `main chunk (gzip): ${toKb(mainChunk.gzip)} KB  / ${LIMITS.mainChunkKbGzip} KB`
    // Закрываем выражение или список аргументов.
  );

  // Объявляем переменную failures .
  const failures = [];

  // Проверяем условие: if (jsTotalGzip / 1024 > LIMITS.jsTotalKbGzip) {.
  if (jsTotalGzip / 1024 > LIMITS.jsTotalKbGzip) {
    // Выполняем операцию: failures.push(.
    failures.push(
      // Выполняем операцию: `js total ${toKb(jsTotalGzip)} KB > ${LIMITS.jsTotalKbGzip} KB.
      `js total ${toKb(jsTotalGzip)} KB > ${LIMITS.jsTotalKbGzip} KB`
      // Закрываем выражение или список аргументов.
    );
    // Закрываем текущий блок.
  }

  // Проверяем условие: if (cssTotalGzip / 1024 > LIMITS.cssKbGzip) {.
  if (cssTotalGzip / 1024 > LIMITS.cssKbGzip) {
    // Выполняем операцию: failures.push(.
    failures.push(
      // Выполняем операцию: `css total ${toKb(cssTotalGzip)} KB > ${LIMITS.cssKbGzip} KB`.
      `css total ${toKb(cssTotalGzip)} KB > ${LIMITS.cssKbGzip} KB`
      // Закрываем выражение или список аргументов.
    );
    // Закрываем текущий блок.
  }

  // Проверяем условие: if (mainChunk.gzip / 1024 > LIMITS.mainChunkKbGzip) {.
  if (mainChunk.gzip / 1024 > LIMITS.mainChunkKbGzip) {
    // Выполняем операцию: failures.push(.
    failures.push(
      // Выполняем операцию: `main chunk ${toKb(mainChunk.gzip)} KB > ${LIMITS.mainChunkKbG.
      `main chunk ${toKb(mainChunk.gzip)} KB > ${LIMITS.mainChunkKbGzip} KB`
      // Закрываем выражение или список аргументов.
    );
    // Закрываем текущий блок.
  }

  // Проверяем условие: if (failures.length > 0) {.
  if (failures.length > 0) {
    // Выполняем операцию: console.error("").
    console.error("");
    // Выполняем операцию: console.error("perf-check failed:").
    console.error("perf-check failed:");
    // Обрабатываем конструкцию: for (const failure of failures) {.
    for (const failure of failures) {
      // Выполняем операцию: console.error(`  - ${failure}`).
      console.error(`  - ${failure}`);
      // Закрываем текущий блок.
    }
    // Выполняем операцию: process.exit(1).
    process.exit(1);
    // Закрываем текущий блок.
  }

  // Выполняем операцию: console.log("").
  console.log("");
  // Выполняем операцию: console.log("perf-check passed").
  console.log("perf-check passed");
  // Закрываем текущий блок.
}

// Ожидаем завершение операции: await main().
await main();
