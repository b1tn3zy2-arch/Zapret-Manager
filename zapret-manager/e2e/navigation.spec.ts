import { expect, test, type Page } from "@playwright/test";

// Импортируем зависимости из модуля ./mock-tauri.
import { mockTauri, MOCK_FOLDER } from "./mock-tauri";
// Импортируем зависимости из модуля ./helpers.
import { GREETING, modeSwitcher, sidebar } from "./helpers";

// Объявляем функцию bootstrap.
async function bootstrap(
  // Обрабатываем конструкцию: page: Page.
  page: Page,
  // Выполняем операцию: options?: Parameters<typeof mockTauri>[1].
  options?: Parameters<typeof mockTauri>[1]
  // Закрываем выражение или список аргументов.
) {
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

  // Ожидаем завершение операции: await mockTauri(page, options).
  await mockTauri(page, options);

  // Возвращаем результат: errors.
  return errors;
  // Закрываем текущий блок.
}

// Выполняем операцию: test.describe("Навигация и загрузка", () => {.
test.describe("Навигация и загрузка", () => {
  // Выполняем операцию: test("стартует на Dashboard без ошибок в консоли", async ({ pa.
  test("стартует на Dashboard без ошибок в консоли", async ({ page }) => {
    // Объявляем переменную errors .
    const errors = await bootstrap(page);

    // Ожидаем завершение операции: await page.goto("/").
    await page.goto("/");
    // Ожидаем завершение операции: await expect(.
    await expect(
      // Выполняем операцию: page.getByRole("heading", { name: GREETING }).first().
      page.getByRole("heading", { name: GREETING }).first()
      // Закрываем выражение или список аргументов.
    ).toBeVisible();

    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("показывает версию приложения и убирает блок метрик", asy.
  test("показывает версию приложения и убирает блок метрик", async ({
    // Выполняем операцию: page.
    page,
    // Закрываем текущий блок.
  }) => {
    // Объявляем переменную errors .
    const errors = await bootstrap(page);

    // Ожидаем завершение операции: await page.goto("/").
    await page.goto("/");

    // версия внизу панели слева, из живого get_system_info
    await expect(
      // Выполняем операцию: page.getByRole("complementary").getByText("1.1.0", { exact: tr.
      page.getByRole("complementary").getByText("1.1.0", { exact: true })
      // Закрываем выражение или список аргументов.
    ).toBeVisible();

    // блок метрик («Всего стратегий», «Время работы») удалён с главной
    await expect(page.getByText("Всего стратегий")).toHaveCount(0);
    // Ожидаем завершение операции: await expect(page.getByText("Ошибок за сессию")).toHaveCount(0.
    await expect(page.getByText("Ошибок за сессию")).toHaveCount(0);

    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("меняет стиль пинга при выключенных логах", async ({ page.
  test("меняет стиль пинга при выключенных логах", async ({ page }) => {
    // Объявляем переменную errors .
    const errors = await bootstrap(page);

    // Ожидаем завершение операции: await page.goto("/").
    await page.goto("/");

    // Объявляем переменную discord .
    const discord = page.locator("[data-ping-host='discord.com']");
    // Ожидаем завершение операции: await expect(discord).toBeVisible().
    await expect(discord).toBeVisible();

    // Объявляем переменную wideColumns .
    const wideColumns = await discord.evaluate(
      // Выполняем операцию: (node) => getComputedStyle(node).gridTemplateColumns.split(" ".
      (node) => getComputedStyle(node).gridTemplateColumns.split(" ").length
      // Закрываем выражение или список аргументов.
    );
    // Ожидаем завершение операции: await expect(.
    await expect(
      // Выполняем операцию: page.getByText(/Проверяется HTTPS-доступность сервисов/).
      page.getByText(/Проверяется HTTPS-доступность сервисов/)
      // Закрываем выражение или список аргументов.
    ).toBeVisible();

    // выключаем логи в настройках и возвращаемся на главную
    await page.getByRole("button", { name: "Настройки" }).click();
    // Ожидаем завершение операции: await page.getByRole("switch", { name: "Вести логи" }).click().
    await page.getByRole("switch", { name: "Вести логи" }).click();
    // Ожидаем завершение операции: await page.getByRole("button", { name: "Главная" }).click().
    await page.getByRole("button", { name: "Главная" }).click();

    // Объявляем переменную compact .
    const compact = page.locator("[data-ping-host='discord.com']");
    // Ожидаем завершение операции: await expect(compact).toBeVisible().
    await expect(compact).toBeVisible();
    // Ожидаем завершение операции: await expect(page.getByText(/^HTTPS, TCP\+TLS/)).toBeVisible().
    await expect(page.getByText(/^HTTPS, TCP\+TLS/)).toBeVisible();

    // в компактном режиме строка становится карточкой без сеточных колонок
    const compactColumns = await compact.evaluate(
      // Выполняем операцию: (node) => getComputedStyle(node).gridTemplateColumns.split(" ".
      (node) => getComputedStyle(node).gridTemplateColumns.split(" ").length
      // Закрываем выражение или список аргументов.
    );

    // Выполняем операцию: expect(wideColumns).toBeGreaterThan(1).
    expect(wideColumns).toBeGreaterThan(1);
    // Выполняем операцию: expect(compactColumns).toBe(1).
    expect(compactColumns).toBe(1);

    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("открывает все семь разделов", async ({ page }) => {.
  test("открывает все семь разделов", async ({ page }) => {
    // Объявляем переменную errors .
    const errors = await bootstrap(page);
    // Ожидаем завершение операции: await page.goto("/").
    await page.goto("/");

    // Объявляем переменную sections .
    const sections = [
      // Выводим текстовое содержимое в JSX.
      { name: "Стратегии", heading: /Стратегии/i },
      // Выводим текстовое содержимое в JSX.
      { name: "Игры", heading: /^Игры$/ },
      // Выводим текстовое содержимое в JSX.
      { name: "Монитор", heading: /Монитор/i },
      // Выводим текстовое содержимое в JSX.
      { name: "Логи", heading: /Логи/i },
      // Выводим текстовое содержимое в JSX.
      { name: "Настройки", heading: /Настройки/i },
      // Выводим текстовое содержимое в JSX.
      { name: "О приложении", heading: /^Zapret$/ },
      // Выводим текстовое содержимое в JSX.
      { name: "Главная", heading: GREETING },
      // Закрываем массив или коллекцию.
    ];

    // Обрабатываем конструкцию: for (const section of sections) {.
    for (const section of sections) {
      // Ожидаем завершение операции: await sidebar(page, section.name).click().
      await sidebar(page, section.name).click();
      // Ожидаем завершение операции: await expect(.
      await expect(
        // Выполняем операцию: page.getByRole("heading", { name: section.heading }).first().
        page.getByRole("heading", { name: section.heading }).first()
        // Закрываем выражение или список аргументов.
      ).toBeVisible();
      // Закрываем текущий блок.
    }

    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });
  // Закрываем текущий блок.
});

// Выполняем операцию: test.describe("Режимы дашборда", () => {.
test.describe("Режимы дашборда", () => {
  // Выполняем операцию: test("стартует в режиме обхода и переключается в VPN", async (.
  test("стартует в режиме обхода и переключается в VPN", async ({ page }) => {
    // Объявляем переменную errors .
    const errors = await bootstrap(page);
    // Ожидаем завершение операции: await page.goto("/").
    await page.goto("/");

    // Ожидаем завершение операции: await expect(.
    await expect(
      // Выполняем операцию: modeSwitcher(page).getByRole("radio", { name: "Переключить на.
      modeSwitcher(page).getByRole("radio", { name: "Переключить на обход" })
      // Закрываем выражение или список аргументов.
    ).toHaveAttribute("aria-checked", "true");
    // Ожидаем завершение операции: await expect(page.getByText("Пинг до сервисов").first()).toBeV.
    await expect(page.getByText("Пинг до сервисов").first()).toBeVisible();

    // Ожидаем завершение операции: await modeSwitcher(page).
    await modeSwitcher(page)
      // Выполняем операцию: .getByRole("radio", { name: "Переключить на VPN" }).
      .getByRole("radio", { name: "Переключить на VPN" })
      // Выполняем операцию: .click().
      .click();

    // Ожидаем завершение операции: await expect(.
    await expect(
      // Выполняем операцию: modeSwitcher(page).getByRole("radio", { name: "Переключить на.
      modeSwitcher(page).getByRole("radio", { name: "Переключить на VPN" })
      // Закрываем выражение или список аргументов.
    ).toHaveAttribute("aria-checked", "true");
    // Ожидаем завершение операции: await expect(page.getByText("Умное подключение")).toBeVisible(.
    await expect(page.getByText("Умное подключение")).toBeVisible();
    // Ожидаем завершение операции: await expect(.
    await expect(
      // Выполняем операцию: page.getByRole("button", { name: "Подключить VPN" }).
      page.getByRole("button", { name: "Подключить VPN" })
      // Закрываем выражение или список аргументов.
    ).toBeVisible();

    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("возвращается в режим обхода", async ({ page }) => {.
  test("возвращается в режим обхода", async ({ page }) => {
    // Объявляем переменную errors .
    const errors = await bootstrap(page);
    // Ожидаем завершение операции: await page.goto("/").
    await page.goto("/");

    // Ожидаем завершение операции: await modeSwitcher(page).
    await modeSwitcher(page)
      // Выполняем операцию: .getByRole("radio", { name: "Переключить на VPN" }).
      .getByRole("radio", { name: "Переключить на VPN" })
      // Выполняем операцию: .click().
      .click();
    // Ожидаем завершение операции: await expect(page.getByText("Умное подключение")).toBeVisible(.
    await expect(page.getByText("Умное подключение")).toBeVisible();

    // Ожидаем завершение операции: await modeSwitcher(page).
    await modeSwitcher(page)
      // Выполняем операцию: .getByRole("radio", { name: "Переключить на обход" }).
      .getByRole("radio", { name: "Переключить на обход" })
      // Выполняем операцию: .click().
      .click();

    // Ожидаем завершение операции: await expect(page.getByText("Пинг до сервисов").first()).toBeV.
    await expect(page.getByText("Пинг до сервисов").first()).toBeVisible();

    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("показывает карточку подписки в режиме VPN", async ({ pag.
  test("показывает карточку подписки в режиме VPN", async ({ page }) => {
    // Объявляем переменную errors .
    const errors = await bootstrap(page);
    // Ожидаем завершение операции: await page.goto("/").
    await page.goto("/");

    // Ожидаем завершение операции: await modeSwitcher(page).
    await modeSwitcher(page)
      // Выполняем операцию: .getByRole("radio", { name: "Переключить на VPN" }).
      .getByRole("radio", { name: "Переключить на VPN" })
      // Выполняем операцию: .click().
      .click();

    // Списка серверов больше нет: подписка одна и заданная, её
    // приложение скачивает само при подключении.
    await expect(page.getByText("Моя подписка")).toBeVisible();
    // Ожидаем завершение операции: await expect(page.getByText("Нет VPN-конфигов")).toHaveCount(0.
    await expect(page.getByText("Нет VPN-конфигов")).toHaveCount(0);

    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("VPN-режим не добавляет пункт в Sidebar", async ({ page }.
  test("VPN-режим не добавляет пункт в Sidebar", async ({ page }) => {
    // Ожидаем завершение операции: await bootstrap(page).
    await bootstrap(page);
    // Ожидаем завершение операции: await page.goto("/").
    await page.goto("/");

    // Объявляем переменную nav .
    const nav = page.getByRole("navigation", { name: "Основная навигация" });

    // Ожидаем завершение операции: await expect(nav.getByRole("button")).toHaveCount(7).
    await expect(nav.getByRole("button")).toHaveCount(7);
    // Ожидаем завершение операции: await expect(.
    await expect(
      // Выполняем операцию: nav.getByRole("button", { name: "VPN", exact: true }).
      nav.getByRole("button", { name: "VPN", exact: true })
      // Закрываем выражение или список аргументов.
    ).toHaveCount(0);
    // Закрываем текущий блок.
  });
  // Закрываем текущий блок.
});

// Выполняем операцию: test.describe("Стратегии", () => {.
test.describe("Стратегии", () => {
  // Выполняем операцию: test("показывает коллекцию карт", async ({ page }) => {.
  test("показывает коллекцию карт", async ({ page }) => {
    // Объявляем переменную errors .
    const errors = await bootstrap(page, { strategiesFolder: MOCK_FOLDER });
    // Ожидаем завершение операции: await page.goto("/").
    await page.goto("/");

    // Ожидаем завершение операции: await sidebar(page, "Стратегии").click().
    await sidebar(page, "Стратегии").click();
    // Ожидаем завершение операции: await expect(page.getByText("22 стратегии").first()).toBeVisib.
    await expect(page.getByText("22 стратегии").first()).toBeVisible();

    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("переключает карточки и открывает оборотную сторону", asy.
  test("переключает карточки и открывает оборотную сторону", async ({
    // Выполняем операцию: page.
    page,
    // Закрываем текущий блок.
  }) => {
    // Объявляем переменную errors .
    const errors = await bootstrap(page, { strategiesFolder: MOCK_FOLDER });
    // Ожидаем завершение операции: await page.goto("/").
    await page.goto("/");
    // Ожидаем завершение операции: await sidebar(page, "Стратегии").click().
    await sidebar(page, "Стратегии").click();

    // Объявляем переменную card .
    const card = page
      // Выполняем операцию: .getByRole("button", { name: /Подробнее о стратегии/ }).
      .getByRole("button", { name: /Подробнее о стратегии/ })
      // Выполняем операцию: .first().
      .first();
    // Ожидаем завершение операции: await card.click().
    await card.click();

    // Ожидаем завершение операции: await expect(.
    await expect(
      // Выполняем операцию: page.getByRole("button", { name: /Запустить/ }).first().
      page.getByRole("button", { name: /Запустить/ }).first()
      // Закрываем выражение или список аргументов.
    ).toBeVisible();

    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });
  // Закрываем текущий блок.
});

// Выполняем операцию: test.describe("Обновления", () => {.
test.describe("Обновления", () => {
  // Выполняем операцию: test("показывает модалку релиза автоматически и по кнопке «Под.
  test("показывает модалку релиза автоматически и по кнопке «Подробности»", async ({
    // Выполняем операцию: page.
    page,
    // Закрываем текущий блок.
  }) => {
    // Объявляем переменную errors .
    const errors = await bootstrap(page, { available: true });
    // Ожидаем завершение операции: await page.goto("/").
    await page.goto("/");

    // Объявляем переменную notice .
    const notice = page.getByRole("heading", {
      // Обрабатываем конструкцию: name: "Доступно обновление стратегий".
      name: "Доступно обновление стратегий",
      // Закрываем текущий блок.
    });
    // Ожидаем завершение операции: await expect(notice).toBeVisible().
    await expect(notice).toBeVisible();

    // Ожидаем завершение операции: await page.keyboard.press("Escape").
    await page.keyboard.press("Escape");
    // Ожидаем завершение операции: await expect(notice).toBeHidden().
    await expect(notice).toBeHidden();

    // Ожидаем завершение операции: await sidebar(page, "Настройки").click().
    await sidebar(page, "Настройки").click();
    // Ожидаем завершение операции: await page.getByRole("button", { name: "Обновления", exact: tr.
    await page.getByRole("button", { name: "Обновления", exact: true }).click();

    // Объявляем переменную details .
    const details = page.getByRole("button", { name: "Подробности" });
    // Ожидаем завершение операции: await expect(details).toBeEnabled().
    await expect(details).toBeEnabled();
    // Ожидаем завершение операции: await details.click().
    await details.click();
    // Ожидаем завершение операции: await expect(notice).toBeVisible().
    await expect(notice).toBeVisible();

    // Ожидаем завершение операции: await page.keyboard.press("Escape").
    await page.keyboard.press("Escape");
    // Ожидаем завершение операции: await expect(notice).toBeHidden().
    await expect(notice).toBeHidden();

    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });
  // Закрываем текущий блок.
});
