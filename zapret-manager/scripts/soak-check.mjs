import { chromium } from "@playwright/test";

// Импортируем зависимости из модуля ../e2e/mock-tauri.ts.
import { mockTauri, MOCK_FOLDER } from "../e2e/mock-tauri.ts";

// Объявляем константу DURATION_MINUTES.
const DURATION_MINUTES = Number(process.env.SOAK_MINUTES ?? "30");
// Объявляем константу MAX_GROWTH_MB.
const MAX_GROWTH_MB = Number(process.env.SOAK_MAX_GROWTH_MB ?? "20");
// Объявляем константу URL.
const URL = process.env.SOAK_URL ?? "http://localhost:1420/";
// Объявляем константу LOG_PATH.
const LOG_PATH =
  // Выполняем операцию: process.env.SOAK_LOG ??.
  process.env.SOAK_LOG ??
  // Выполняем операцию: "C:\\Users\\V1nskiy\\AppData\\Local\\Temp\\opencode\\soak.log".
  "C:\\Users\\V1nskiy\\AppData\\Local\\Temp\\opencode\\soak.log";

// Объявляем константу SECTIONS.
const SECTIONS = ["Стратегии", "Монитор", "Логи", "Настройки", "О приложении"];

// Объявляем функцию log.
function log(message) {
  // Объявляем переменную line .
  const line = `[${new Date().toISOString()}] ${message}`;
  // Выполняем операцию: process.stdout.write(`${line}\n`).
  process.stdout.write(`${line}\n`);
  // Закрываем текущий блок.
}

// Объявляем функцию heapMb.
async function heapMb(page) {
  // Объявляем переменную usage .
  const usage = await page.evaluate(() => {
    // Объявляем переменную memory .
    const memory = globalThis.performance.memory;

    // Возвращаем результат: memory === undefined ? null : memory.usedJSHeapSize.
    return memory === undefined ? null : memory.usedJSHeapSize;
    // Закрываем текущий блок.
  });

  // Проверяем условие: if (usage !== null) {.
  if (usage !== null) {
    // Возвращаем результат: usage / (1024 * 1024).
    return usage / (1024 * 1024);
    // Закрываем текущий блок.
  }

  // Возвращаем результат: 0.
  return 0;
  // Закрываем текущий блок.
}

// Объявляем функцию main.
async function main() {
  // Выполняем операцию: log(.
  log(
    // Выполняем операцию: `soak start: ${DURATION_MINUTES} min, budget ${MAX_GROWTH_MB}.
    `soak start: ${DURATION_MINUTES} min, budget ${MAX_GROWTH_MB} MB, url ${URL}`
    // Закрываем выражение или список аргументов.
  );

  // Объявляем переменную browser .
  const browser = await chromium.launch({
    // Обрабатываем конструкцию: args: ["--enable-precise-memory-info", "--js-flags=--expose-gc.
    args: ["--enable-precise-memory-info", "--js-flags=--expose-gc"],
    // Закрываем текущий блок.
  });
  // Объявляем переменную page .
  const page = await browser.newPage({
    // Обрабатываем конструкцию: viewport: { width: 1280, height: 800 }.
    viewport: { width: 1280, height: 800 },
    // Закрываем текущий блок.
  });
  // Объявляем переменную errors .
  const errors = [];

  // Выполняем операцию: page.on("pageerror", (error) => {.
  page.on("pageerror", (error) => {
    // Выполняем операцию: errors.push(`pageerror: ${error.message}`).
    errors.push(`pageerror: ${error.message}`);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: page.on("console", (message) => {.
  page.on("console", (message) => {
    // Проверяем условие: if (message.type() === "error") {.
    if (message.type() === "error") {
      // Выполняем операцию: errors.push(`console: ${message.text()}`).
      errors.push(`console: ${message.text()}`);
      // Закрываем текущий блок.
    }
    // Закрываем текущий блок.
  });

  // Ожидаем завершение операции: await mockTauri(page, { strategiesFolder: MOCK_FOLDER }).
  await mockTauri(page, { strategiesFolder: MOCK_FOLDER });
  // Ожидаем завершение операции: await page.goto(URL).
  await page.goto(URL);
  // Ожидаем завершение операции: await page.waitForSelector("nav[aria-label='Основная навигация.
  await page.waitForSelector("nav[aria-label='Основная навигация']");

  // Объявляем переменную client .
  const client = await page.context().newCDPSession(page);
  // Ожидаем завершение операции: await client.send("HeapProfiler.enable").
  await client.send("HeapProfiler.enable");

  // Объявляем переменную readHeap .
  const readHeap = async () => {
    // Ожидаем завершение операции: await client.send("HeapProfiler.collectGarbage").
    await client.send("HeapProfiler.collectGarbage");
    // Объявляем переменную usage .
    const usage = await client.send("Runtime.getHeapUsage");
    // Возвращаем результат: usage.usedSize / (1024 * 1024).
    return usage.usedSize / (1024 * 1024);
    // Закрываем текущий блок.
  };

  // Объявляем переменную baseline .
  const baseline = await readHeap();
  // Выполняем операцию: log(`baseline heap: ${baseline.toFixed(1)} MB`).
  log(`baseline heap: ${baseline.toFixed(1)} MB`);

  // Объявляем переменную deadline .
  const deadline = Date.now() + DURATION_MINUTES * 60 * 1000;
  // Объявляем переменную cycles .
  let cycles = 0;
  // Объявляем переменную peak .
  let peak = baseline;

  // Выполняем операцию: while (Date.now() < deadline) {.
  while (Date.now() < deadline) {
    // Обрабатываем конструкцию: for (const name of SECTIONS) {.
    for (const name of SECTIONS) {
      // Ожидаем завершение операции: await page.
      await page
        // Выполняем операцию: .locator("nav[aria-label='Основная навигация']").
        .locator("nav[aria-label='Основная навигация']")
        // Выполняем операцию: .getByRole("button", { name, exact: true }).
        .getByRole("button", { name, exact: true })
        // Выполняем операцию: .click().
        .click();
      // Ожидаем завершение операции: await page.waitForTimeout(1200).
      await page.waitForTimeout(1200);

      // Проверяем условие: if (name === "Стратегии") {.
      if (name === "Стратегии") {
        // Ожидаем завершение операции: await page.
        await page
          // Выполняем операцию: .getByRole("button", { name: "Подробнее о стратегии" }).
          .getByRole("button", { name: "Подробнее о стратегии" })
          // Выполняем операцию: .first().
          .first()
          // Выполняем операцию: .click().
          .click();
        // Ожидаем завершение операции: await page.waitForTimeout(400).
        await page.waitForTimeout(400);
        // Ожидаем завершение операции: await page.
        await page
          // Выполняем операцию: .getByRole("button", { name: /^Запустить/ }).
          .getByRole("button", { name: /^Запустить/ })
          // Выполняем операцию: .first().
          .first()
          // Выполняем операцию: .click().
          .click();
        // Ожидаем завершение операции: await page.waitForTimeout(600).
        await page.waitForTimeout(600);
        // Закрываем текущий блок.
      }
      // Закрываем текущий блок.
    }

    // Выполняем операцию: cycles += 1.
    cycles += 1;
    // Объявляем переменную current .
    const current = await readHeap();
    // Обрабатываем конструкцию: peak = Math.max(peak, current).
    peak = Math.max(peak, current);

    // Выполняем операцию: log(.
    log(
      // Выполняем операцию: `cycle ${cycles}: heap ${current.toFixed(1)} MB (growth ${(cur.
      `cycle ${cycles}: heap ${current.toFixed(1)} MB (growth ${(current - baseline).toFixed(1)} MB), console errors: ${errors.length}`
      // Закрываем выражение или список аргументов.
    );
    // Закрываем текущий блок.
  }

  // Ожидаем завершение операции: await browser.close().
  await browser.close();

  // Объявляем переменную growth .
  const growth = peak - baseline;
  // Объявляем переменную verdict .
  const verdict =
    // Выполняем операцию: errors.length === 0 && growth < MAX_GROWTH_MB ? "PASS" : "FAIL.
    errors.length === 0 && growth < MAX_GROWTH_MB ? "PASS" : "FAIL";

  // Выполняем операцию: log(.
  log(
    // Выполняем операцию: `result: ${verdict}, cycles: ${cycles}, peak growth: ${growth..
    `result: ${verdict}, cycles: ${cycles}, peak growth: ${growth.toFixed(1)} MB`
    // Закрываем выражение или список аргументов.
  );

  // Проверяем условие: if (errors.length > 0) {.
  if (errors.length > 0) {
    // Выполняем операцию: log(`console errors:\n${errors.slice(0, 10).join("\n")}`).
    log(`console errors:\n${errors.slice(0, 10).join("\n")}`);
    // Закрываем текущий блок.
  }

  // Выполняем операцию: process.stdout.write(.
  process.stdout.write(
    // Выполняем операцию: `SOAK_VERDICT=${verdict} SOAK_GROWTH_MB=${growth.toFixed(1)} S.
    `SOAK_VERDICT=${verdict} SOAK_GROWTH_MB=${growth.toFixed(1)} SOAK_CYCLES=${cycles}\n`
    // Закрываем выражение или список аргументов.
  );
  // Выполняем операцию: process.exitCode = verdict === "PASS" ? 0 : 1.
  process.exitCode = verdict === "PASS" ? 0 : 1;
  // Закрываем текущий блок.
}

// Ожидаем завершение операции: await main().
await main();
