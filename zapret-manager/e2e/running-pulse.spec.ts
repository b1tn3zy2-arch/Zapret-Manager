import { expect, test } from "@playwright/test";

// Выполняем операцию: import { .
import {
  // Подключаем именованный импорт bootstrap.
  bootstrap,
  // Подключаем именованный импорт settingsNav.
  settingsNav,
  // Подключаем именованный импорт waitForAnimationsSettled.
  waitForAnimationsSettled,
  // Подключаем именованный импорт sidebar.
  sidebar,
  // Закрываем текущий блок.
} from "./helpers";

/**
 * Запуск стратегии обязан менять интерфейс сразу: пользователь
 * жаловался, что состояние «работает» появлялось с задержкой или
 * не появлялось вовсе. Проверяем это явно, а не «на глаз».
 */
test.describe("Состояние запущенной стратегии", () => {
  // Выполняем операцию: test("появляется сразу после запуска стратегии", async ({ page.
  test("появляется сразу после запуска стратегии", async ({ page }) => {
    // Ожидаем завершение операции: await bootstrap(page, { strategiesFolder: "C:\\zapret-e2e\\str.
    await bootstrap(page, { strategiesFolder: "C:\\zapret-e2e\\strategies" });
    // Ожидаем завершение операции: await page.goto("/").
    await page.goto("/");
    // Ожидаем завершение операции: await sidebar(page, "Стратегии").click().
    await sidebar(page, "Стратегии").click();
    // Ожидаем завершение операции: await waitForAnimationsSettled(page).
    await waitForAnimationsSettled(page);

    // Объявляем переменную firstCard .
    const firstCard = page.locator(".strategy-card").first();

    // Ожидаем завершение операции: await firstCard.
    await firstCard
      // Выполняем операцию: .getByRole("button", { name: /^Подробнее о стратегии/ }).
      .getByRole("button", { name: /^Подробнее о стратегии/ })
      // Выполняем операцию: .first().
      .first()
      // Выполняем операцию: .click().
      .click();
    // Ожидаем завершение операции: await waitForAnimationsSettled(page).
    await waitForAnimationsSettled(page);

    // Ожидаем завершение операции: await firstCard.
    await firstCard
      // Выполняем операцию: .getByRole("button", { name: "Запустить", exact: true }).
      .getByRole("button", { name: "Запустить", exact: true })
      // Выполняем операцию: .click().
      .click();

    // Без ожиданий: атрибут и оверлей обязаны быть в первом же
    // кадре после ответа запуска.
    await expect(firstCard).toHaveAttribute("data-running", "true");
    // Ожидаем завершение операции: await expect(.
    await expect(
      // Выполняем операцию: firstCard.getByRole("button", { name: "Остановить стратегию" }.
      firstCard.getByRole("button", { name: "Остановить стратегию" })
      // Закрываем выражение или список аргументов.
    ).toBeVisible();
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("появляется даже при выключенных анимациях", async ({ pag.
  test("появляется даже при выключенных анимациях", async ({ page }) => {
    // Ожидаем завершение операции: await bootstrap(page, { strategiesFolder: "C:\\zapret-e2e\\str.
    await bootstrap(page, { strategiesFolder: "C:\\zapret-e2e\\strategies" });
    // Ожидаем завершение операции: await page.goto("/").
    await page.goto("/");

    // выключаем анимации в настройках
    await sidebar(page, "Настройки").click();
    // Ожидаем завершение операции: await settingsNav(page).
    await settingsNav(page)
      // Выполняем операцию: .getByRole("button", { name: "Внешний вид" }).
      .getByRole("button", { name: "Внешний вид" })
      // Выполняем операцию: .click().
      .click();
    // Ожидаем завершение операции: await page.getByRole("switch", { name: "Анимации" }).click().
    await page.getByRole("switch", { name: "Анимации" }).click();
    // Ожидаем завершение операции: await sidebar(page, "Стратегии").click().
    await sidebar(page, "Стратегии").click();
    // Ожидаем завершение операции: await waitForAnimationsSettled(page).
    await waitForAnimationsSettled(page);

    // Объявляем переменную firstCard .
    const firstCard = page.locator(".strategy-card").first();

    // Ожидаем завершение операции: await firstCard.
    await firstCard
      // Выполняем операцию: .getByRole("button", { name: /^Подробнее о стратегии/ }).
      .getByRole("button", { name: /^Подробнее о стратегии/ })
      // Выполняем операцию: .first().
      .first()
      // Выполняем операцию: .click().
      .click();
    // Ожидаем завершение операции: await firstCard.
    await firstCard
      // Выполняем операцию: .getByRole("button", { name: "Запустить", exact: true }).
      .getByRole("button", { name: "Запустить", exact: true })
      // Выполняем операцию: .click().
      .click();

    // Состояние не зависит от анимаций: это признак работающего
    // обхода, а не украшение.
    await expect(firstCard).toHaveAttribute("data-running", "true");
    // Ожидаем завершение операции: await expect(.
    await expect(
      // Выполняем операцию: firstCard.getByRole("button", { name: "Остановить стратегию" }.
      firstCard.getByRole("button", { name: "Остановить стратегию" })
      // Закрываем выражение или список аргументов.
    ).toBeVisible();
    // Закрываем текущий блок.
  });
  // Закрываем текущий блок.
});
