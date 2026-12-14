import { expect, test, type Page } from "@playwright/test";

// Импортируем зависимости из модуля ./helpers.
import { bootstrap, waitForAnimationsSettled, sidebar } from "./helpers";
// Импортируем зависимости из модуля ./mock-tauri.
import { MOCK_FOLDER } from "./mock-tauri";

// Объявляем функцию openLogsWithEntries.
async function openLogsWithEntries(page: Page): Promise<void> {
  // Ожидаем завершение операции: await sidebar(page, "Стратегии").click().
  await sidebar(page, "Стратегии").click();
  // Ожидаем завершение операции: await page.
  await page
    // Выполняем операцию: .getByRole("button", { name: "Подробнее о стратегии" }).
    .getByRole("button", { name: "Подробнее о стратегии" })
    // Выполняем операцию: .first().
    .first()
    // Выполняем операцию: .click().
    .click();
  // Ожидаем завершение операции: await page.
  await page
    // Выполняем операцию: .getByRole("button", { name: /^Запустить/ }).
    .getByRole("button", { name: /^Запустить/ })
    // Выполняем операцию: .first().
    .first()
    // Выполняем операцию: .click().
    .click();
  // Ожидаем завершение операции: await sidebar(page, "Логи").click().
  await sidebar(page, "Логи").click();
  // Закрываем текущий блок.
}

// Выполняем операцию: test.describe("Логи", () => {.
test.describe("Логи", () => {
  // Выполняем операцию: test("показывает панель фильтров и счётчики", async ({ page }).
  test("показывает панель фильтров и счётчики", async ({ page }) => {
    // Ожидаем завершение операции: await bootstrap(page, { strategiesFolder: MOCK_FOLDER }).
    await bootstrap(page, { strategiesFolder: MOCK_FOLDER });
    // Ожидаем завершение операции: await page.goto("/").
    await page.goto("/");
    // Ожидаем завершение операции: await sidebar(page, "Логи").click().
    await sidebar(page, "Логи").click();

    // Ожидаем завершение операции: await expect(page.getByRole("heading", { name: "Логи" })).toBe.
    await expect(page.getByRole("heading", { name: "Логи" })).toBeVisible();
    // Ожидаем завершение операции: await expect(.
    await expect(
      // Выполняем операцию: page.getByRole("textbox", { name: "Поиск по тексту лога" }).
      page.getByRole("textbox", { name: "Поиск по тексту лога" })
      // Закрываем выражение или список аргументов.
    ).toBeVisible();
    // Ожидаем завершение операции: await expect(.
    await expect(
      // Выполняем операцию: page.getByRole("button", { name: "Очистить", exact: true }).fi.
      page.getByRole("button", { name: "Очистить", exact: true }).first()
      // Закрываем выражение или список аргументов.
    ).toBeVisible();
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("показывает записи запущенной стратегии", async ({ page }.
  test("показывает записи запущенной стратегии", async ({ page }) => {
    // Объявляем переменную collector .
    const collector = await bootstrap(page, { strategiesFolder: MOCK_FOLDER });
    // Ожидаем завершение операции: await page.goto("/").
    await page.goto("/");
    // Ожидаем завершение операции: await openLogsWithEntries(page).
    await openLogsWithEntries(page);

    // Скрытые копии строки лога с других страниц не должны попадать в проверку.
    await expect(
      page.getByText("Запуск стратегии").filter({ visible: true }).first()
    ).toBeVisible();
    // Ожидаем завершение операции: await expect(.
    await expect(
      // Страницы приложения остаются смонтированными, поэтому в DOM есть
      // скрытые строки лога: проверяем именно видимую.
      page.getByText("zapret поднят на порту 7911").filter({ visible: true }).first()
      // Закрываем выражение или список аргументов.
    ).toBeVisible();

    // Выполняем операцию: expect(collector.errors).toEqual([]).
    expect(collector.errors).toEqual([]);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("фильтрует логи поиском и сбрасывает фильтр", async ({ pa.
  test("фильтрует логи поиском и сбрасывает фильтр", async ({ page }) => {
    // Ожидаем завершение операции: await bootstrap(page, { strategiesFolder: MOCK_FOLDER }).
    await bootstrap(page, { strategiesFolder: MOCK_FOLDER });
    // Ожидаем завершение операции: await page.goto("/").
    await page.goto("/");
    // Ожидаем завершение операции: await openLogsWithEntries(page).
    await openLogsWithEntries(page);

    // Объявляем переменную search .
    const search = page.getByRole("textbox", { name: "Поиск по тексту лога" });

    // Ожидаем завершение операции: await search.fill("Инъекция").
    await search.fill("Инъекция");
    await expect(
      page.getByText("Инъекция недоступна").filter({ visible: true }).first()
    ).toBeVisible();
    // Фильтр убрал строку из видимого списка; скрытые копии других
    // страниц не должны учитываться.
    await expect(
      page.getByText("Запуск стратегии").filter({ visible: true })
    ).toHaveCount(0);

    // Ожидаем завершение операции: await search.fill("ничего не найдётся").
    await search.fill("ничего не найдётся");
    // Ожидаем завершение операции: await expect(.
    await expect(
      // Выполняем операцию: page.getByRole("heading", { name: "Ничего не найдено" }).
      page.getByRole("heading", { name: "Ничего не найдено" })
      // Закрываем выражение или список аргументов.
    ).toBeVisible();

    // Ожидаем завершение операции: await search.fill("").
    await search.fill("");
    await expect(
      page.getByText("Запуск стратегии").filter({ visible: true }).first()
    ).toBeVisible();
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("очищает логи через диалог подтверждения", async ({ page.
  test("очищает логи через диалог подтверждения", async ({ page }) => {
    // Ожидаем завершение операции: await bootstrap(page, { strategiesFolder: MOCK_FOLDER }).
    await bootstrap(page, { strategiesFolder: MOCK_FOLDER });
    // Ожидаем завершение операции: await page.goto("/").
    await page.goto("/");
    // Ожидаем завершение операции: await openLogsWithEntries(page).
    await openLogsWithEntries(page);

    // Ожидаем завершение операции: await page.
    await page
      // Выполняем операцию: .getByRole("button", { name: "Очистить", exact: true }).
      .getByRole("button", { name: "Очистить", exact: true })
      // Выполняем операцию: .first().
      .first()
      // Выполняем операцию: .click().
      .click();

    // Объявляем переменную dialog .
    const dialog = page.getByRole("dialog");
    // Ожидаем завершение операции: await expect(dialog).toBeVisible().
    await expect(dialog).toBeVisible();

    // Ожидаем завершение операции: await dialog.getByRole("button", { name: "Отмена" }).click().
    await dialog.getByRole("button", { name: "Отмена" }).click();
    // Ожидаем завершение операции: await expect(dialog).toBeHidden().
    await expect(dialog).toBeHidden();
    // Ожидаем завершение операции: await expect(dialog).toHaveCount(0).
    await expect(dialog).toHaveCount(0);
    // Ожидаем завершение операции: await waitForAnimationsSettled(page).
    await waitForAnimationsSettled(page);
    // Скрытая копия строки с другой страницы не должна влиять на проверку.
    await expect(
      page.getByText("Запуск стратегии").filter({ visible: true }).first()
    ).toBeVisible();

    // Ожидаем завершение операции: await page.
    await page
      // Выполняем операцию: .getByRole("button", { name: "Очистить", exact: true }).
      .getByRole("button", { name: "Очистить", exact: true })
      // Выполняем операцию: .first().
      .first()
      // Выполняем операцию: .click().
      .click();
    // Ожидаем завершение операции: await expect(dialog).toBeVisible().
    await expect(dialog).toBeVisible();
    // Ожидаем завершение операции: await dialog.getByRole("button", { name: "Очистить" }).click().
    await dialog.getByRole("button", { name: "Очистить" }).click();

    // Ожидаем завершение операции: await expect(.
    await expect(
      // Выполняем операцию: page.getByRole("heading", { name: "Логи пусты" }).
      page.getByRole("heading", { name: "Логи пусты" })
      // Закрываем выражение или список аргументов.
    ).toBeVisible();
    // Ожидаем завершение операции: await waitForAnimationsSettled(page).
    await waitForAnimationsSettled(page);
    // Закрываем текущий блок.
  });
  // Закрываем текущий блок.
});
