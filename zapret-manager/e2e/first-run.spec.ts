import { expect, test } from "@playwright/test";

// Импортируем зависимости из модуля ./helpers.
import { bootstrap, GREETING } from "./helpers";

// Выполняем операцию: test.describe("Первый запуск", () => {.
test.describe("Первый запуск", () => {
  // Выполняем операцию: test("открывает Dashboard и рисует сводку", async ({ page }) =.
  test("открывает Dashboard и рисует сводку", async ({ page }) => {
    // Объявляем переменную collector .
    const collector = await bootstrap(page);
    // Ожидаем завершение операции: await page.goto("/").
    await page.goto("/");

    // Ожидаем завершение операции: await expect(.
    await expect(
      // Выполняем операцию: page.getByRole("heading", { name: GREETING }).first().
      page.getByRole("heading", { name: GREETING }).first()
      // Закрываем выражение или список аргументов.
    ).toBeVisible();
    // Полная строка: короткое «Провайдер» встречается ещё и в подсказке
    // про локальный сервер, из-за чего locator становился неоднозначным.
    await expect(page.getByText("Провайдер: Example ISP")).toBeVisible();
    // Ожидаем завершение операции: await expect(page.getByText("203.0.113.10")).toBeVisible().
    await expect(page.getByText("203.0.113.10")).toBeVisible();

    // Выполняем операцию: expect(collector.errors).toEqual([]).
    expect(collector.errors).toEqual([]);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("показывает бейдж подключения в заголовке", async ({ page.
  test("показывает бейдж подключения в заголовке", async ({ page }) => {
    // Ожидаем завершение операции: await bootstrap(page).
    await bootstrap(page);
    // Ожидаем завершение операции: await page.goto("/").
    await page.goto("/");

    // Ожидаем завершение операции: await expect(.
    await expect(
      // Выполняем операцию: page.getByRole("button", { name: /Подключить обход/ }).
      page.getByRole("button", { name: /Подключить обход/ })
      // Закрываем выражение или список аргументов.
    ).toBeVisible();
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("ошибок в консоли нет после загрузки всех разделов", asyn.
  test("ошибок в консоли нет после загрузки всех разделов", async ({
    // Выполняем операцию: page.
    page,
    // Закрываем текущий блок.
  }) => {
    // Объявляем переменную collector .
    const collector = await bootstrap(page);
    // Ожидаем завершение операции: await page.goto("/").
    await page.goto("/");

    // Обрабатываем конструкцию: for (const name of [.
    for (const name of [
      // Выполняем операцию: "Стратегии".
      "Стратегии",
      // Выполняем операцию: "Монитор".
      "Монитор",
      // Выполняем операцию: "Логи".
      "Логи",
      // Выполняем операцию: "Настройки".
      "Настройки",
      // Выполняем операцию: "О приложении".
      "О приложении",
      // Закрываем массив или коллекцию.
    ]) {
      // Ожидаем завершение операции: await page.
      await page
        // Выполняем операцию: .getByRole("navigation", { name: "Основная навигация" }).
        .getByRole("navigation", { name: "Основная навигация" })
        // Выполняем операцию: .getByRole("button", { name, exact: true }).
        .getByRole("button", { name, exact: true })
        // Выполняем операцию: .click().
        .click();
      // Ожидаем завершение операции: await expect(page.getByRole("heading").first()).toBeVisible().
      await expect(page.getByRole("heading").first()).toBeVisible();
      // Закрываем текущий блок.
    }

    // Выполняем операцию: expect(collector.errors).toEqual([]).
    expect(collector.errors).toEqual([]);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("первый запуск показывает модалку инициализации", async (.
  test("первый запуск показывает модалку инициализации", async ({ page }) => {
    // Ожидаем завершение операции: await bootstrap(page, { firstRun: true }).
    await bootstrap(page, { firstRun: true });
    // Ожидаем завершение операции: await page.goto("/").
    await page.goto("/");

    // Объявляем переменную dialog .
    const dialog = page.getByRole("dialog").first();
    // Ожидаем завершение операции: await expect(dialog).toBeVisible().
    await expect(dialog).toBeVisible();
    // Ожидаем завершение операции: await expect(.
    await expect(
      // Выполняем операцию: page.getByRole("heading", { name: "Добро пожаловать в Zapret".
      page.getByRole("heading", { name: "Добро пожаловать в Zapret" })
      // Закрываем выражение или список аргументов.
    ).toBeVisible();
    // Ожидаем завершение операции: await expect(page.getByText("Ядро Xray для VPN-режима")).toBeV.
    await expect(page.getByText("Ядро Xray для VPN-режима")).toBeVisible();

    // Ожидаем завершение операции: await dialog.getByRole("button", { name: "Начать работу" }).cl.
    await dialog.getByRole("button", { name: "Начать работу" }).click();
    // Ожидаем завершение операции: await expect(dialog).toBeHidden().
    await expect(dialog).toBeHidden();
    // Закрываем текущий блок.
  });
  // Закрываем текущий блок.
});
