import { expect, test } from "@playwright/test";

// Импортируем зависимости из модуля ./helpers.
import { bootstrap, sidebar, GREETING } from "./helpers";

// Объявляем константу VIEWPORTS.
const VIEWPORTS = [
  // Выводим текстовое содержимое в JSX.
  { name: "минимальное окно", width: 800, height: 600, sidebarCollapsed: true },
  // Выводим текстовое содержимое в JSX.
  { name: "ноутбук", width: 1280, height: 800, sidebarCollapsed: false },
  // Выводим текстовое содержимое в JSX.
  { name: "десктоп", width: 1920, height: 1080, sidebarCollapsed: false },
  // Выводим текстовое содержимое в JSX.
  { name: "широкий экран", width: 2560, height: 1440, sidebarCollapsed: false },
  // Выводим текстовое содержимое в JSX.
  { name: "мобильный", width: 420, height: 900, sidebarCollapsed: true },
  // Закрываем массив или коллекцию.
] as const;

// Выполняем операцию: test.describe("Адаптивность", () => {.
test.describe("Адаптивность", () => {
  // Обрабатываем конструкцию: for (const viewport of VIEWPORTS) {.
  for (const viewport of VIEWPORTS) {
    // Выполняем операцию: test(`${viewport.name}: ${viewport.width}×${viewport.height}`,.
    test(`${viewport.name}: ${viewport.width}×${viewport.height}`, async ({
      // Выполняем операцию: page.
      page,
      // Закрываем текущий блок.
    }) => {
      // Объявляем переменную collector .
      const collector = await bootstrap(page);

      // Ожидаем завершение операции: await page.setViewportSize({.
      await page.setViewportSize({
        // Обрабатываем конструкцию: width: viewport.width.
        width: viewport.width,
        // Обрабатываем конструкцию: height: viewport.height.
        height: viewport.height,
        // Закрываем текущий блок.
      });
      // Ожидаем завершение операции: await page.goto("/").
      await page.goto("/");

      // Ожидаем завершение операции: await expect(.
      await expect(
        // Выполняем операцию: page.getByRole("heading", { name: GREETING }).first().
        page.getByRole("heading", { name: GREETING }).first()
        // Закрываем выражение или список аргументов.
      ).toBeVisible();

      // Ожидаем завершение операции: await sidebar(page, "Стратегии").click().
      await sidebar(page, "Стратегии").click();
      // Ожидаем завершение операции: await expect(.
      await expect(
        // Выполняем операцию: page.getByRole("heading", { name: /Стратегии/ }).first().
        page.getByRole("heading", { name: /Стратегии/ }).first()
        // Закрываем выражение или список аргументов.
      ).toBeVisible();

      // Ожидаем завершение операции: await sidebar(page, "Логи").click().
      await sidebar(page, "Логи").click();
      // Ожидаем завершение операции: await expect(.
      await expect(
        // Выполняем операцию: page.getByRole("heading", { name: /Логи/ }).first().
        page.getByRole("heading", { name: /Логи/ }).first()
        // Закрываем выражение или список аргументов.
      ).toBeVisible();

      // Объявляем переменную nav .
      const nav = page.getByRole("navigation", { name: "Основная навигация" });
      // Объявляем переменную navBox .
      const navBox = await nav.boundingBox();

      // Выполняем операцию: expect(navBox).not.toBeNull().
      expect(navBox).not.toBeNull();

      // Проверяем условие: if (viewport.sidebarCollapsed) {.
      if (viewport.sidebarCollapsed) {
        // Выполняем операцию: expect(navBox?.width ?? 999).toBeLessThan(120).
        expect(navBox?.width ?? 999).toBeLessThan(120);
        // Закрываем текущий блок.
      } else {
        // Выполняем операцию: expect(navBox?.width ?? 0).toBeGreaterThan(120).
        expect(navBox?.width ?? 0).toBeGreaterThan(120);
        // Закрываем текущий блок.
      }

      // Выполняем операцию: expect(collector.errors).toEqual([]).
      expect(collector.errors).toEqual([]);
      // Закрываем текущий блок.
    });
    // Закрываем текущий блок.
  }

  // Выполняем операцию: test("на узком экране появляется кнопка меню", async ({ page }.
  test("на узком экране появляется кнопка меню", async ({ page }) => {
    // Ожидаем завершение операции: await bootstrap(page).
    await bootstrap(page);
    // Ожидаем завершение операции: await page.setViewportSize({ width: 420, height: 900 }).
    await page.setViewportSize({ width: 420, height: 900 });
    // Ожидаем завершение операции: await page.goto("/").
    await page.goto("/");

    // Объявляем переменную toggle .
    const toggle = page.getByRole("button", { name: "Развернуть меню" });

    // Ожидаем завершение операции: await expect(toggle).toBeVisible().
    await expect(toggle).toBeVisible();
    // Ожидаем завершение операции: await toggle.click().
    await toggle.click();
    // Ожидаем завершение операции: await expect(.
    await expect(
      // Выполняем операцию: page.getByRole("button", { name: "Свернуть меню" }).
      page.getByRole("button", { name: "Свернуть меню" })
      // Закрываем выражение или список аргументов.
    ).toBeVisible();
    // Закрываем текущий блок.
  });
  // Закрываем текущий блок.
});
