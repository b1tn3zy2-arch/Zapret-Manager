import { readFileSync } from "node:fs";
// Импортируем зависимости из модуля node:path.
import { dirname, join } from "node:path";
// Импортируем зависимости из модуля node:url.
import { fileURLToPath } from "node:url";

/**
 * Проверки CSS-контракта интерфейса.
 *
 * Здесь ловятся регрессии, которые не видны в типах, но сразу бьют по
 * интерфейсу: масштаб, уехавший с корня на body, глобальное правило
 * !important, которое ломает анимации Framer Motion, и выключенный индикатор
 * работающей стратегии.
 */
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
// Объявляем переменную css .
const css = readFileSync(join(root, "src/styles/globals.css"), "utf8");

// Объявляем переменную problems .
const problems = [];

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

// Объявляем функцию ruleBody.
function ruleBody(cssText, selector) {
  // Объявляем переменную index .
  const index = cssText.indexOf(selector);

  // Проверяем условие: if (index === -1) {.
  if (index === -1) {
    // Возвращаем результат: null.
    return null;
    // Закрываем текущий блок.
  }

  // Объявляем переменную start .
  const start = cssText.indexOf("{", index);

  // Проверяем условие: if (start === -1) {.
  if (start === -1) {
    // Возвращаем результат: null.
    return null;
    // Закрываем текущий блок.
  }

  // Объявляем переменную end .
  const end = cssText.indexOf("}", start);

  // Возвращаем результат: end === -1 ? null : cssText.slice(start, end + 1).
  return end === -1 ? null : cssText.slice(start, end + 1);
  // Закрываем текущий блок.
}

// 1. Масштаб интерфейса должен стоять на корне: Tailwind считает rem от html,
// применить масштаб к body значит не масштабировать интерфейс вообще.
const htmlRule = ruleBody(css, "html {") ?? "";
// Объявляем переменную bodyRule .
const bodyRule = ruleBody(css, "body {") ?? "";

// Выполняем операцию: check(.
check(
  // Выполняем операцию: htmlRule.includes("--interface-scale").
  htmlRule.includes("--interface-scale"),
  // Выполняем операцию: "масштаб интерфейса не применяется к корню (html): Tailwind сч.
  "масштаб интерфейса не применяется к корню (html): Tailwind считает rem от html"
  // Закрываем выражение или список аргументов.
);
// Выполняем операцию: check(.
check(
  // Выполняем операцию: !bodyRule.includes("--interface-scale").
  !bodyRule.includes("--interface-scale"),
  // Выполняем операцию: "font-size с масштабом остался на body: интерфейс на утилитах.
  "font-size с масштабом остался на body: интерфейс на утилитах Tailwind не масштабируется"
  // Закрываем выражение или список аргументов.
);
// Выполняем операцию: check(.
check(
  // Выполняем операцию: !/transition:\s*font-size/.test(css).
  !/transition:\s*font-size/.test(css),
  // Выполняем операцию: "font-size анимируется переходом: при перетаскивании ползунка.
  "font-size анимируется переходом: при перетаскивании ползунка переход перезапускается каждый кадр"
  // Закрываем выражение или список аргументов.
);

// 2. Размеры в rem, иначе масштаб их не касается.
for (const [token, pattern] of [
  // Выполняем операцию: ["--radius-lg", /--radius-lg:\s*[\d.]+rem/].
  ["--radius-lg", /--radius-lg:\s*[\d.]+rem/],
  // Выполняем операцию: ["--space-lg", /--space-lg:\s*clamp\([\d.]+rem/].
  ["--space-lg", /--space-lg:\s*clamp\([\d.]+rem/],
  // Выполняем операцию: ["--sidebar-width-expanded", /--sidebar-width-expanded:\s*clam.
  ["--sidebar-width-expanded", /--sidebar-width-expanded:\s*clamp\([\d.]+rem/],
  // Выполняем операцию: ["--titlebar-height", /--titlebar-height:\s*clamp\([\d.]+rem/].
  ["--titlebar-height", /--titlebar-height:\s*clamp\([\d.]+rem/],
  // Закрываем массив или коллекцию.
]) {
  // Выполняем операцию: check(.
  check(
    // Выполняем операцию: pattern.test(css).
    pattern.test(css),
    // Выполняем операцию: `${token} задан в пикселях: масштаб интерфейса его не меняет`.
    `${token} задан в пикселях: масштаб интерфейса его не меняет`
    // Закрываем выражение или список аргументов.
  );
  // Закрываем текущий блок.
}

// 3. Скорость анимаций: никакого глобального !important на transition-duration.
check(
  // Выполняем операцию: !/body\s*\*[^{]*\{[^}]*transition-duration[^}]*!important/.tes.
  !/body\s*\*[^{]*\{[^}]*transition-duration[^}]*!important/.test(css),
  // Выполняем операцию: "transition-duration переписывается у всех элементов через !im.
  "transition-duration переписывается у всех элементов через !important: это ломает анимации Framer Motion"
  // Закрываем выражение или список аргументов.
);
// Выполняем операцию: check(.
check(
  // Выполняем операцию: css.includes("--duration-scale").
  css.includes("--duration-scale"),
  // Выполняем операцию: "нет --duration-scale: скорость анимаций ни на что не влияет".
  "нет --duration-scale: скорость анимаций ни на что не влияет"
  // Закрываем выражение или список аргументов.
);
// Выполняем операцию: check(.
check(
  // Выполняем операцию: /transition-duration:\s*calc\(/.test(css).
  /transition-duration:\s*calc\(/.test(css),
  // Выполняем операцию: "нет точечного правила для transition-duration".
  "нет точечного правила для transition-duration"
  // Закрываем выражение или список аргументов.
);
// Выполняем операцию: check(.
check(
  // Выполняем операцию: /animation-duration:\s*calc\(/.test(css).
  /animation-duration:\s*calc\(/.test(css),
  // Выполняем операцию: "скорость анимаций не влияет на keyframes, только на переходы".
  "скорость анимаций не влияет на keyframes, только на переходы"
  // Закрываем выражение или список аргументов.
);

// 4. Статус запуска стратегии не украшение и не CSS-анимация:
// глобальное отключение анимаций не может погасить состояние,
// а halo-слои из 1.0.0 удалены и не должны возвращаться.
check(
  // Выполняем операцию: /\[data-animations="off"\]\s*\*/.test(css).
  /\[data-animations="off"\]\s*\*/.test(css),
  // Выполняем операцию: "нет глобального отключения анимаций: редуцированный режим не.
  "нет глобального отключения анимаций: редуцированный режим не работает"
  // Закрываем выражение или список аргументов.
);
// Выполняем операцию: check(.
check(
  // Выполняем операцию: !/strategy-card-halo/.test(css).
  !/strategy-card-halo/.test(css),
  // Выполняем операцию: "halo-пульсация карточек вернулась: декорации удалены в 1.0.0".
  "halo-пульсация карточек вернулась: декорации удалены в 1.0.0"
  // Закрываем выражение или список аргументов.
);

// Проверяем условие: if (problems.length > 0) {.
if (problems.length > 0) {
  // Выполняем операцию: console.error("CSS-контракт интерфейса нарушен:").
  console.error("CSS-контракт интерфейса нарушен:");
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
  // Выполняем операцию: console.log("CSS-контракт интерфейса в порядке").
  console.log("CSS-контракт интерфейса в порядке");
  // Закрываем текущий блок.
}
