import { expect, test, type Page } from "@playwright/test";

// Импортируем зависимости из модуля ./mock-tauri.
import { mockTauri } from "./mock-tauri";

// Объявляем функцию bootstrap.
async function bootstrap(page: Page): Promise<string[]> {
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

  // Ожидаем завершение операции: await mockTauri(page).
  await mockTauri(page);

  // Возвращаем результат: errors.
  return errors;
  // Закрываем текущий блок.
}

// Объявляем функцию openGames.
async function openGames(page: Page): Promise<void> {
  // Ожидаем завершение операции: await page.goto("/").
  await page.goto("/");
  // Ожидаем завершение операции: await page.
  await page
    // Выполняем операцию: .getByRole("navigation", { name: "Основная навигация" }).
    .getByRole("navigation", { name: "Основная навигация" })
    // Выполняем операцию: .getByRole("button", { name: "Игры", exact: true }).
    .getByRole("button", { name: "Игры", exact: true })
    // Выполняем операцию: .click().
    .click();
  // Ожидаем завершение операции: await expect(page.getByRole("heading", { name: "Игры" })).toBe.
  await expect(page.getByRole("heading", { name: "Игры" })).toBeVisible();
  // Закрываем текущий блок.
}

// Выполняем операцию: test.describe("Страница игр", () => {.
test.describe("Страница игр", () => {
  // Выполняем операцию: test("показывает найденные игры в сетке", async ({ page }) =>.
  test("показывает найденные игры в сетке", async ({ page }) => {
    // Объявляем переменную errors .
    const errors = await bootstrap(page);

    // Ожидаем завершение операции: await openGames(page).
    await openGames(page);

    // Ожидаем завершение операции: await expect(page.getByTestId("installed-games-grid")).toBeVis.
    await expect(page.getByTestId("installed-games-grid")).toBeVisible();
    // Ожидаем завершение операции: await expect(page.getByText("Portal 2")).toBeVisible().
    await expect(page.getByText("Portal 2")).toBeVisible();
    // Ожидаем завершение операции: await expect(page.getByText("Indie Game")).toBeVisible().
    await expect(page.getByText("Indie Game")).toBeVisible();
    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("показывает кнопку запуска при наведении и запускает игру.
  test("показывает кнопку запуска при наведении и запускает игру с обходом", async ({
    // Выполняем операцию: page.
    page,
    // Закрываем текущий блок.
  }) => {
    // Объявляем переменную errors .
    const errors = await bootstrap(page);

    // Ожидаем завершение операции: await openGames(page).
    await openGames(page);

    // Объявляем переменную card .
    const card = page.locator("[data-game-id='steam-portal']");

    // Ожидаем завершение операции: await card.hover().
    await card.hover();
    // Ожидаем завершение операции: await card.getByRole("button", { name: "Запустить игру" }).cli.
    await card.getByRole("button", { name: "Запустить игру" }).click();

    // первый запуск: выбор способа запуска
    await expect(page.getByText("Как запустить игру?")).toBeVisible();
    // Ожидаем завершение операции: await page.getByRole("button", { name: "С обходом" }).click().
    await page.getByRole("button", { name: "С обходом" }).click();

    // Ожидаем завершение операции: await expect(.
    await expect(
      // Выполняем операцию: page.getByText("Обход активен, игра запускается").
      page.getByText("Обход активен, игра запускается")
      // Закрываем выражение или список аргументов.
    ).toBeVisible();
    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("запускает без обхода и позволяет сменить способ на карто.
  test("запускает без обхода и позволяет сменить способ на карточке", async ({
    // Выполняем операцию: page.
    page,
    // Закрываем текущий блок.
  }) => {
    // Объявляем переменную errors .
    const errors = await bootstrap(page);

    // Ожидаем завершение операции: await openGames(page).
    await openGames(page);

    // Объявляем переменную card .
    const card = page.locator("[data-game-id='steam-portal']");

    // Ожидаем завершение операции: await card.hover().
    await card.hover();
    // Ожидаем завершение операции: await card.getByRole("button", { name: "Запустить игру" }).cli.
    await card.getByRole("button", { name: "Запустить игру" }).click();
    // Ожидаем завершение операции: await page.getByRole("button", { name: "Без обхода" }).click().
    await page.getByRole("button", { name: "Без обхода" }).click();

    // Ожидаем завершение операции: await expect(page.getByText("Игра запускается без обхода")).to.
    await expect(page.getByText("Игра запускается без обхода")).toBeVisible();

    // выбранный способ не приговор: кнопка на карточке заново
    // открывает диалог выбора
    await card.hover();
    // Ожидаем завершение операции: await card.getByRole("button", { name: "Изменить способ запуск.
    await card.getByRole("button", { name: "Изменить способ запуска" }).click();
    // Ожидаем завершение операции: await expect(page.getByText("Как запустить игру?")).toBeVisibl.
    await expect(page.getByText("Как запустить игру?")).toBeVisible();
    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("предупреждает об античите в диалоге первого запуска", as.
  test("предупреждает об античите в диалоге первого запуска", async ({
    // Выполняем операцию: page.
    page,
    // Закрываем текущий блок.
  }) => {
    // Объявляем переменную errors .
    const errors = await bootstrap(page);

    // Ожидаем завершение операции: await openGames(page).
    await openGames(page);

    // Объявляем переменную card .
    const card = page.locator("[data-game-id='custom-indie']");

    // Ожидаем завершение операции: await card.hover().
    await card.hover();
    // Ожидаем завершение операции: await card.getByRole("button", { name: "Запустить игру" }).cli.
    await card.getByRole("button", { name: "Запустить игру" }).click();
    // Ожидаем завершение операции: await expect(page.getByText("Как запустить игру?")).toBeVisibl.
    await expect(page.getByText("Как запустить игру?")).toBeVisible();
    // Ожидаем завершение операции: await expect(page.getByText(/BattlEye/)).toBeVisible().
    await expect(page.getByText(/BattlEye/)).toBeVisible();
    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("настройки обхода свёрнуты и открываются по кнопке", asyn.
  test("настройки обхода свёрнуты и открываются по кнопке", async ({
    // Выполняем операцию: page.
    page,
    // Закрываем текущий блок.
  }) => {
    // Объявляем переменную errors .
    const errors = await bootstrap(page);

    // Ожидаем завершение операции: await openGames(page).
    await openGames(page);
    // Ожидаем завершение операции: await page.
    await page
      // Выполняем операцию: .getByRole("button", { name: "Настройки обхода: домены и IP" }.
      .getByRole("button", { name: "Настройки обхода: домены и IP" })
      // Выполняем операцию: .click().
      .click();
    // Outlast Trials намеренно скрыт из настроек обхода, поэтому панель
    // проверяем по другой встроенной игре из списка.
    await expect(
      page.getByText("Escape from Tarkov").filter({ visible: true }).first()
    ).toBeVisible();
    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("пересканирует игры по кнопке", async ({ page }) => {.
  test("пересканирует игры по кнопке", async ({ page }) => {
    // Объявляем переменную errors .
    const errors = await bootstrap(page);

    // Ожидаем завершение операции: await openGames(page).
    await openGames(page);

    // Объявляем переменную before .
    const before = await page.evaluate(() => {
      // Объявляем переменную log .
      const log =
        // Выполняем операцию: (.
        // Закрываем выражение или список аргументов.
        // Выполняем операцию: window as unknown as {.
        // Закрываем выражение или список аргументов.
        // Выполняем операцию: window as unknown as {.
        // Закрываем выражение или список аргументов.
        // Выполняем операцию: window as unknown as {.
        // Закрываем выражение или список аргументов.
        // Выполняем операцию: window as unknown as {.
        // Выполняем операцию: window as unknown as {.
        // Выполняем операцию: window as unknown as {.
        // Выполняем операцию: window as unknown as {.
        // Выполняем операцию: window as unknown as {.
        (
          window as unknown as {
            // Выполняем операцию: window as unknown as {.
            // Выполняем операцию: __MOCK_INVOKE_LOG__?: { command: string; args?: unknown }[].
            __MOCK_INVOKE_LOG__?: { command: string; args?: unknown }[];
            // Закрываем текущий блок.
          }
        ).__MOCK_INVOKE_LOG__ ?? []; // Закрываем выражение или список аргументов.

      // Возвращаем результат: log.filter((item) => item.command === "scan_installed_games").
      return (
        // Выполняем операцию: .length.
        log.filter((item) => item.command === "scan_installed_games").length
        // Закрываем выражение или список аргументов.
      );
      // Закрываем текущий блок.
    });

    // Ожидаем завершение операции: await page.getByRole("button", { name: "Пересканировать" }).cl.
    await page.getByRole("button", { name: "Пересканировать" }).click();

    // повторный скан раньше был недостижим без удаления папки: новая
    // установленная игра не появлялась до перезапуска приложения
    await expect
      // Выполняем операцию: .poll(async () =>.
      .poll(
        // Выполняем операцию: async () =>.
        async () =>
          // Выполняем операцию: page.evaluate(() => {.
          page.evaluate(() => {
            // Объявляем переменную log .
            const log =
              // Выполняем операцию: (.
              // Закрываем выражение или список аргументов.
              // Выполняем операцию: window as unknown as {.
              // Закрываем выражение или список аргументов.
              // Выполняем операцию: window as unknown as {.
              // Закрываем выражение или список аргументов.
              // Выполняем операцию: window as unknown as {.
              // Закрываем выражение или список аргументов.
              // Выполняем операцию: window as unknown as {.
              // Выполняем операцию: window as unknown as {.
              // Выполняем операцию: window as unknown as {.
              // Выполняем операцию: window as unknown as {.
              // Выполняем операцию: window as unknown as {.
              (
                window as unknown as {
                  // Выполняем операцию: window as unknown as {.
                  // Выполняем операцию: __MOCK_INVOKE_LOG__?: { command: string; args?: unknown }[].
                  __MOCK_INVOKE_LOG__?: { command: string; args?: unknown }[];
                  // Закрываем текущий блок.
                }
              ).__MOCK_INVOKE_LOG__ ?? []; // Закрываем выражение или список аргументов.

            // Возвращаем результат: log.filter((item) => item.command === "scan_installed_games").
            return (
              // Выполняем операцию: .length.
              // Выполняем операцию: .length.
              // Выполняем операцию: .length.
              // Выполняем операцию: .length.
              log.filter((item) => item.command === "scan_installed_games")
                .length // Выполняем операцию: .length.
              // Закрываем выражение или список аргументов.
            );
            // Закрываем текущий блок.
          })
        // Закрываем выражение или список аргументов.
      )
      // Выполняем операцию: .toBeGreaterThan(before).
      .toBeGreaterThan(before);

    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("открывает диалог ручного добавления", async ({ page }) =.
  test("открывает диалог ручного добавления", async ({ page }) => {
    // Объявляем переменную errors .
    const errors = await bootstrap(page);

    // Ожидаем завершение операции: await openGames(page).
    await openGames(page);
    // Ожидаем завершение операции: await page.getByRole("button", { name: "Добавить игру" }).clic.
    await page.getByRole("button", { name: "Добавить игру" }).click();
    // Ожидаем завершение операции: await expect(.
    await expect(
      // Выполняем операцию: page.getByRole("dialog", { name: "Добавить игру вручную" }).
      page.getByRole("dialog", { name: "Добавить игру вручную" })
      // Закрываем выражение или список аргументов.
    ).toBeVisible();
    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });
  // Закрываем текущий блок.
});
