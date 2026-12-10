import { expect, test } from "@playwright/test";

// Импортируем зависимости из модуля ./helpers.
import { bootstrap, settingsNav, sidebar } from "./helpers";

// Триггеры дропдаунов показывают выбранное значение (как нативный select),
// поэтому имя кнопки — текущий язык, а не название поля.
const LANGUAGE_TRIGGER_RU = "Русский";
// Объявляем константу LANGUAGE_TRIGGER_EN.
const LANGUAGE_TRIGGER_EN = "English";

// Выполняем операцию: test.describe("Настройки", () => {.
test.describe("Настройки", () => {
  // Выполняем операцию: test("переключает светлую тему мгновенно", async ({ page }) =>.
  test("переключает светлую тему мгновенно", async ({ page }) => {
    // Объявляем переменную collector .
    const collector = await bootstrap(page);
    // Ожидаем завершение операции: await page.goto("/").
    await page.goto("/");
    // Ожидаем завершение операции: await sidebar(page, "Настройки").click().
    await sidebar(page, "Настройки").click();
    // Ожидаем завершение операции: await settingsNav(page).
    await settingsNav(page)
      // Выполняем операцию: .getByRole("button", { name: "Внешний вид", exact: true }).
      .getByRole("button", { name: "Внешний вид", exact: true })
      // Выполняем операцию: .click().
      .click();

    // Ожидаем завершение операции: await expect(page.locator("html")).toHaveAttribute("data-theme.
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

    // Триггер дропдауна отражает выбранное значение, как нативный select.
    await page.getByRole("button", { name: "Тёмная", exact: true }).click();
    // Ожидаем завершение операции: await page.getByRole("option", { name: "Светлая", exact: true.
    await page.getByRole("option", { name: "Светлая", exact: true }).click();

    // Ожидаем завершение операции: await expect(page.locator("html")).toHaveAttribute("data-theme.
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");

    // Ожидаем завершение операции: await page.getByRole("button", { name: "Светлая", exact: true.
    await page.getByRole("button", { name: "Светлая", exact: true }).click();
    // Ожидаем завершение операции: await page.getByRole("option", { name: "Тёмная", exact: true }.
    await page.getByRole("option", { name: "Тёмная", exact: true }).click();

    // Ожидаем завершение операции: await expect(page.locator("html")).toHaveAttribute("data-theme.
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

    // Выполняем операцию: expect(collector.errors).toEqual([]).
    expect(collector.errors).toEqual([]);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("переключает секции без ошибок", async ({ page }) => {.
  test("переключает секции без ошибок", async ({ page }) => {
    // Объявляем переменную collector .
    const collector = await bootstrap(page);
    // Ожидаем завершение операции: await page.goto("/").
    await page.goto("/");
    // Ожидаем завершение операции: await sidebar(page, "Настройки").click().
    await sidebar(page, "Настройки").click();

    // Обрабатываем конструкцию: for (const section of [.
    for (const section of [
      // Выполняем операцию: "Общие".
      "Общие",
      // Выполняем операцию: "VPN".
      "VPN",
      // Выполняем операцию: "Внешний вид".
      "Внешний вид",
      // Выполняем операцию: "Стратегии".
      "Стратегии",
      // Выполняем операцию: "Обновления".
      "Обновления",
      // Выполняем операцию: "Продвинутые".
      "Продвинутые",
      // Закрываем массив или коллекцию.
    ]) {
      // Ожидаем завершение операции: await settingsNav(page).
      await settingsNav(page)
        // Выполняем операцию: .getByRole("button", { name: section, exact: true }).
        .getByRole("button", { name: section, exact: true })
        // Выполняем операцию: .click().
        .click();
      // Ожидаем завершение операции: await expect(.
      await expect(
        // Выполняем операцию: settingsNav(page).getByRole("button", { name: section, exact:.
        settingsNav(page).getByRole("button", { name: section, exact: true })
        // Закрываем выражение или список аргументов.
      ).toHaveAttribute("aria-current", "page");
      // Закрываем текущий блок.
    }

    // Выполняем операцию: expect(collector.errors).toEqual([]).
    expect(collector.errors).toEqual([]);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("сворачивает и разворачивает сайдбар", async ({ page }) =.
  test("сворачивает и разворачивает сайдбар", async ({ page }) => {
    // Ожидаем завершение операции: await bootstrap(page).
    await bootstrap(page);
    // Ожидаем завершение операции: await page.goto("/").
    await page.goto("/");

    // Ожидаем завершение операции: await page.getByRole("button", { name: "Свернуть меню" }).clic.
    await page.getByRole("button", { name: "Свернуть меню" }).click();
    // Ожидаем завершение операции: await expect(.
    await expect(
      // Выполняем операцию: page.getByRole("button", { name: "Развернуть меню" }).
      page.getByRole("button", { name: "Развернуть меню" })
      // Закрываем выражение или список аргументов.
    ).toBeVisible();

    // Ожидаем завершение операции: await page.getByRole("button", { name: "Развернуть меню" }).cl.
    await page.getByRole("button", { name: "Развернуть меню" }).click();
    // Ожидаем завершение операции: await expect(.
    await expect(
      // Выполняем операцию: page.getByRole("button", { name: "Свернуть меню" }).
      page.getByRole("button", { name: "Свернуть меню" })
      // Закрываем выражение или список аргументов.
    ).toBeVisible();
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("переключает язык интерфейса мгновенно", async ({ page }).
  test("переключает язык интерфейса мгновенно", async ({ page }) => {
    // Объявляем переменную collector .
    const collector = await bootstrap(page);
    // Ожидаем завершение операции: await page.goto("/").
    await page.goto("/");
    // Ожидаем завершение операции: await sidebar(page, "Настройки").click().
    await sidebar(page, "Настройки").click();

    // Ожидаем завершение операции: await page.getByRole("button", { name: LANGUAGE_TRIGGER_RU })..
    await page.getByRole("button", { name: LANGUAGE_TRIGGER_RU }).click();
    // Ожидаем завершение операции: await page.getByRole("option", { name: "English" }).click().
    await page.getByRole("option", { name: "English" }).click();

    // Ожидаем завершение операции: await expect(.
    await expect(
      // Выполняем операцию: page.getByRole("button", { name: LANGUAGE_TRIGGER_EN }).
      page.getByRole("button", { name: LANGUAGE_TRIGGER_EN })
      // Закрываем выражение или список аргументов.
    ).toBeVisible();
    // Ожидаем завершение операции: await expect(.
    await expect(
      // Выполняем операцию: page.getByRole("heading", { name: "Settings" }).first().
      page.getByRole("heading", { name: "Settings" }).first()
      // Закрываем выражение или список аргументов.
    ).toBeVisible();

    // Выполняем операцию: expect(collector.errors).toEqual([]).
    expect(collector.errors).toEqual([]);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("возвращает русский язык", async ({ page }) => {.
  test("возвращает русский язык", async ({ page }) => {
    // Ожидаем завершение операции: await bootstrap(page).
    await bootstrap(page);
    // Ожидаем завершение операции: await page.goto("/").
    await page.goto("/");
    // Ожидаем завершение операции: await sidebar(page, "Настройки").click().
    await sidebar(page, "Настройки").click();

    // Ожидаем завершение операции: await page.getByRole("button", { name: LANGUAGE_TRIGGER_RU })..
    await page.getByRole("button", { name: LANGUAGE_TRIGGER_RU }).click();
    // Ожидаем завершение операции: await page.getByRole("option", { name: "English" }).click().
    await page.getByRole("option", { name: "English" }).click();
    // Ожидаем завершение операции: await page.getByRole("button", { name: LANGUAGE_TRIGGER_EN })..
    await page.getByRole("button", { name: LANGUAGE_TRIGGER_EN }).click();
    // Ожидаем завершение операции: await page.getByRole("option", { name: "Русский" }).click().
    await page.getByRole("option", { name: "Русский" }).click();

    // Ожидаем завершение операции: await expect(.
    await expect(
      // Выполняем операцию: page.getByRole("button", { name: LANGUAGE_TRIGGER_RU }).
      page.getByRole("button", { name: LANGUAGE_TRIGGER_RU })
      // Закрываем выражение или список аргументов.
    ).toBeVisible();
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("модалка лицензий открывается и закрывается по Escape", a.
  test("модалка лицензий открывается и закрывается по Escape", async ({
    // Выполняем операцию: page.
    page,
    // Закрываем текущий блок.
  }) => {
    // Ожидаем завершение операции: await bootstrap(page).
    await bootstrap(page);
    // Ожидаем завершение операции: await page.goto("/").
    await page.goto("/");
    // Ожидаем завершение операции: await sidebar(page, "О приложении").click().
    await sidebar(page, "О приложении").click();

    // Ожидаем завершение операции: await page.
    await page
      // Выполняем операцию: .getByRole("button", { name: "Лицензии", exact: true }).
      .getByRole("button", { name: "Лицензии", exact: true })
      // Выполняем операцию: .first().
      .first()
      // Выполняем операцию: .click().
      .click();

    // Объявляем переменную dialog .
    const dialog = page.getByRole("dialog");
    // Ожидаем завершение операции: await expect(dialog).toBeVisible().
    await expect(dialog).toBeVisible();

    // Ожидаем завершение операции: await page.keyboard.press("Escape").
    await page.keyboard.press("Escape");
    // Ожидаем завершение операции: await expect(dialog).toBeHidden().
    await expect(dialog).toBeHidden();
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("показывает только ссылку на zapret-проект", async ({ pag.
  test("показывает только ссылку на zapret-проект", async ({ page }) => {
    // Ожидаем завершение операции: await bootstrap(page).
    await bootstrap(page);
    // Ожидаем завершение операции: await page.goto("/").
    await page.goto("/");
    // Ожидаем завершение операции: await sidebar(page, "О приложении").click().
    await sidebar(page, "О приложении").click();

    // Объявляем переменную links .
    const links = page.getByRole("button", { name: /zapret-discord-youtube/ });

    // Ожидаем завершение операции: await expect(links).toHaveCount(1).
    await expect(links).toHaveCount(1);

    // Обрабатываем конструкцию: for (const label of ["Сообщить о баге", "Документация"]) {.
    for (const label of ["Сообщить о баге", "Документация"]) {
      // Ожидаем завершение операции: await expect(.
      await expect(
        // Выполняем операцию: page.getByRole("button", { name: label, exact: true }).
        page.getByRole("button", { name: label, exact: true })
        // Закрываем выражение или список аргументов.
      ).toHaveCount(0);
      // Закрываем текущий блок.
    }
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("в Settings нет секций «О приложении» и «Игры»", async ({.
  test("в Settings нет секций «О приложении» и «Игры»", async ({ page }) => {
    // Ожидаем завершение операции: await bootstrap(page).
    await bootstrap(page);
    // Ожидаем завершение операции: await page.goto("/").
    await page.goto("/");
    // Ожидаем завершение операции: await sidebar(page, "Настройки").click().
    await sidebar(page, "Настройки").click();

    // Объявляем переменную nav .
    const nav = settingsNav(page);

    // Ожидаем завершение операции: await expect(nav.getByRole("button", { name: "О приложении" }).
    await expect(nav.getByRole("button", { name: "О приложении" })).toHaveCount(
      // Выполняем операцию: 0.
      0
      // Закрываем выражение или список аргументов.
    );
    // Ожидаем завершение операции: await expect(nav.getByRole("button", { name: "Игры" })).toHave.
    await expect(nav.getByRole("button", { name: "Игры" })).toHaveCount(0);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("показывает шесть секций настроек", async ({ page }) => {.
  test("показывает шесть секций настроек", async ({ page }) => {
    // Объявляем переменную collector .
    const collector = await bootstrap(page);
    // Ожидаем завершение операции: await page.goto("/").
    await page.goto("/");
    // Ожидаем завершение операции: await sidebar(page, "Настройки").click().
    await sidebar(page, "Настройки").click();

    // Объявляем переменную nav .
    const nav = settingsNav(page);

    // Обрабатываем конструкцию: for (const section of [.
    for (const section of [
      // Выполняем операцию: "Общие".
      "Общие",
      // Выполняем операцию: "VPN".
      "VPN",
      // Выполняем операцию: "Внешний вид".
      "Внешний вид",
      // Выполняем операцию: "Стратегии".
      "Стратегии",
      // Выполняем операцию: "Обновления".
      "Обновления",
      // Выполняем операцию: "Продвинутые".
      "Продвинутые",
      // Закрываем массив или коллекцию.
    ]) {
      // Ожидаем завершение операции: await expect(.
      await expect(
        // Выполняем операцию: nav.getByRole("button", { name: section, exact: true }).
        nav.getByRole("button", { name: section, exact: true })
        // Закрываем выражение или список аргументов.
      ).toBeVisible();
      // Закрываем текущий блок.
    }

    // Выполняем операцию: expect(collector.errors).toEqual([]).
    expect(collector.errors).toEqual([]);
    // Закрываем текущий блок.
  });
  // Закрываем текущий блок.
});
