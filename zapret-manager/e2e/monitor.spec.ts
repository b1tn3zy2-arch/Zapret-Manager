import { expect, test } from "@playwright/test";
// Импортируем зависимости из модуля @playwright/test.
import type { Page } from "@playwright/test";

// Импортируем зависимости из модуля ./helpers.
import { bootstrap, sidebar } from "./helpers";

/** Значение счётчика: карточка с подписью содержит число и подпись. */
async function counter(page: Page, label: string): Promise<string> {
  // Объявляем переменную card .
  const card = page.getByText(label, { exact: true }).locator("..");
  // Объявляем переменную text .
  const text = await card.innerText();

  // Возвращаем результат: (.
  return (
    // Выполняем операцию: text.
    text
      // Выполняем операцию: .split("\n").
      .split("\n")
      // Выполняем операцию: .map((line) => line.trim()).
      .map((line) => line.trim())
      // Выполняем операцию: .find((line) => line !== label) ?? "".
      .find((line) => line !== label) ?? ""
    // Закрываем выражение или список аргументов.
  );
  // Закрываем текущий блок.
}

// Выполняем операцию: test.describe("Монитор", () => {.
test.describe("Монитор", () => {
  // Выполняем операцию: test("показывает реальные метрики из событий сети", async ({ p.
  test("показывает реальные метрики из событий сети", async ({ page }) => {
    // Выполняем операцию: const { errors } = await bootstrap(page, { networkStats: true.
    const { errors } = await bootstrap(page, { networkStats: true });
    // Ожидаем завершение операции: await page.goto("/").
    await page.goto("/");

    // Ожидаем завершение операции: await sidebar(page, "Монитор").click().
    await sidebar(page, "Монитор").click();

    // Счётчики обязаны показывать данные из событий сети, а не нули. Раньше
    // пружина анимации брала стартовое число и больше не реагировала на
    // обновления: графики рисовались по событиям, а метрики висели в нуле.
    await expect
      // Выполняем операцию: .poll(() => counter(page, "Загружено всего"), { timeout: 5000.
      .poll(() => counter(page, "Загружено всего"), { timeout: 5000 })
      // Выполняем операцию: .toBe("5 МБ").
      .toBe("5 МБ");
    // Ожидаем завершение операции: await expect.
    await expect
      // Выполняем операцию: .poll(() => counter(page, "Отдано всего"), { timeout: 5000 }).
      .poll(() => counter(page, "Отдано всего"), { timeout: 5000 })
      // Выполняем операцию: .toBe("1 МБ").
      .toBe("1 МБ");
    // Ожидаем завершение операции: await expect.
    await expect
      // Выполняем операцию: .poll(() => counter(page, "Пакетов"), { timeout: 5000 }).
      .poll(() => counter(page, "Пакетов"), { timeout: 5000 })
      // Выполняем операцию: .toBe("5.9 тыс.").
      .toBe("5.9 тыс.");
    // Ожидаем завершение операции: await expect.
    await expect
      // Выполняем операцию: .poll(() => counter(page, "Соединений"), { timeout: 5000 }).
      .poll(() => counter(page, "Соединений"), { timeout: 5000 })
      // Выполняем операцию: .toBe("42").
      .toBe("42");

    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });
  // Закрываем текущий блок.
});
