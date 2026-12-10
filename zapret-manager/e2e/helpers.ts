import type { Page } from "@playwright/test";

// Импортируем зависимости из модуля ./mock-tauri.
import { mockTauri, type MockOptions } from "./mock-tauri";

// Объявляем интерфейс ConsoleCollector.
export interface ConsoleCollector {
  // Выполняем операцию: readonly errors: string[].
  readonly errors: string[];
  // Закрываем текущий блок.
}

/**
 * Приветствие на Dashboard зависит от времени суток: «Доброе утро», «Добрый день»,
 * «Добрый вечер», «Доброй ночи». Раньше тесты искали только /Доброе/, из-за чего падали
 * с 12:00 до 23:00 и в CI на раннерах в произвольное время.
 */
export const GREETING = /Добр(?:ое|ый|ой)/;

// Объявляем функцию collectConsole.
function collectConsole(page: Page): ConsoleCollector {
  // Объявляем переменную errors .
  const errors: string[] = [];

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

  // Возвращаем результат: { errors }.
  return { errors };
  // Закрываем текущий блок.
}

// Объявляем функцию bootstrap.
export async function bootstrap(
  // Обрабатываем конструкцию: page: Page.
  page: Page,
  // Выполняем операцию: options?: MockOptions.
  options?: MockOptions
  // Закрываем выражение или список аргументов.
): Promise<ConsoleCollector> {
  // Объявляем переменную collector .
  const collector = collectConsole(page);

  // Ожидаем завершение операции: await mockTauri(page, options).
  await mockTauri(page, options);

  // Возвращаем результат: collector.
  return collector;
  // Закрываем текущий блок.
}

// Объявляем функцию sidebar.
export function sidebar(page: Page, name: string) {
  // Возвращаем результат: page.
  return (
    // Выполняем операцию: page.
    page
      // Выполняем операцию: .getByRole("navigation", { name: "Основная навигация" }).
      .getByRole("navigation", { name: "Основная навигация" })
      // Выполняем операцию: .getByRole("button", { name, exact: true }).
      .getByRole("button", { name, exact: true })
    // Закрываем выражение или список аргументов.
  );
  // Закрываем текущий блок.
}

// Объявляем функцию settingsNav.
export function settingsNav(page: Page) {
  // Возвращаем результат: page.getByRole("navigation", { name: "Общие" }).
  return page.getByRole("navigation", { name: "Общие" });
  // Закрываем текущий блок.
}

// Объявляем функцию modeSwitcher.
export function modeSwitcher(page: Page) {
  // Возвращаем результат: page.getByRole("radiogroup", { name: "Переключить режим обхода.
  return page.getByRole("radiogroup", { name: "Переключить режим обхода" });
  // Закрываем текущий блок.
}

/**
 * Ждёт, пока закончатся CSS-анимации и Web Animations (Framer Motion).
 * Без этого клики попадают в ещё движущиеся карточки и незакрытые диалоги,
 * и тесты падают только на медленных машинах и при полном параллельном прогоне.
 */
export async function waitForAnimationsSettled(page: Page): Promise<void> {
  // Ожидаем завершение операции: await page.
  await page
    // Выполняем операцию: .waitForFunction(.
    .waitForFunction(
      // Выполняем операцию: () =>.
      () =>
        // Выполняем операцию: document.getAnimations().every((animation) => {.
        document.getAnimations().every((animation) => {
          // Проверяем условие: if (animation.playState !== "running") {.
          if (animation.playState !== "running") {
            // Возвращаем результат: true.
            return true;
            // Закрываем текущий блок.
          }

          // Объявляем переменную timing .
          const timing = animation.effect?.getComputedTiming();

          // бесконечные пульсации не завершаются никогда и не блокируют клики
          return timing?.iterations === Infinity;
          // Закрываем текущий блок.
        }),
      // Выполняем операцию: undefined.
      undefined,
      // Выводим текстовое содержимое в JSX.
      { timeout: 5000, polling: 100 }
      // Закрываем выражение или список аргументов.
    )
    // Выполняем операцию: .catch(() => undefined).
    .catch(() => undefined);

  // Ожидаем завершение операции: await page.waitForTimeout(120).
  await page.waitForTimeout(120);
  // Закрываем текущий блок.
}
