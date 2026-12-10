import { expect, test } from "@playwright/test";

// Импортируем зависимости из модуля ./helpers.
import { bootstrap, modeSwitcher } from "./helpers";

// Выполняем операцию: test.describe("Главная: версия и переключение режима", () => {.
test.describe("Главная: версия и переключение режима", () => {
  // Выполняем операцию: test("версия приложения стоит внизу панели слева и выровнена п.
  test("версия приложения стоит внизу панели слева и выровнена по левому краю", async ({
    // Выполняем операцию: page.
    page,
    // Закрываем текущий блок.
  }) => {
    // Выполняем операцию: const { errors } = await bootstrap(page).
    const { errors } = await bootstrap(page);
    // Ожидаем завершение операции: await page.goto("/").
    await page.goto("/");

    // Объявляем переменную sidebar .
    const sidebar = page.getByRole("complementary");
    // Ожидаем завершение операции: await expect(sidebar).toBeVisible().
    await expect(sidebar).toBeVisible();

    // Объявляем переменную version .
    const version = sidebar.getByText("1.1.0", { exact: true });
    // Ожидаем завершение операции: await expect(version).toBeVisible().
    await expect(version).toBeVisible();

    // версия — последний элемент панели, то есть именно внизу, а не в шапке
    const isLastChild = await version.evaluate((node) => {
      // Объявляем переменную panel .
      const panel = node.closest("aside");

      // Возвращаем результат: panel?.lastElementChild?.contains(node) ?? false.
      return panel?.lastElementChild?.contains(node) ?? false;
      // Закрываем текущий блок.
    });
    // Выполняем операцию: expect(isLastChild).toBe(true).
    expect(isLastChild).toBe(true);

    // и стоит ниже списка навигации
    const [navBox, versionBox] = await Promise.all([
      // Выполняем операцию: page.
      page
        // Выполняем операцию: .getByRole("navigation", { name: "Основная навигация" }).
        .getByRole("navigation", { name: "Основная навигация" })
        // Выполняем операцию: .boundingBox().
        .boundingBox(),
      // Выполняем операцию: version.boundingBox().
      version.boundingBox(),
      // Закрываем массив или коллекцию.
    ]);
    // Выполняем операцию: expect(navBox).not.toBeNull().
    expect(navBox).not.toBeNull();
    // Выполняем операцию: expect(versionBox).not.toBeNull().
    expect(versionBox).not.toBeNull();
    // Выполняем операцию: expect(versionBox!.y).toBeGreaterThanOrEqual(.
    expect(versionBox!.y).toBeGreaterThanOrEqual(
      // Выполняем операцию: navBox!.y + navBox!.height - 1.
      navBox!.y + navBox!.height - 1
      // Закрываем выражение или список аргументов.
    );

    // выровнена по левому краю, а не по центру
    const align = await version.evaluate(
      // Выполняем операцию: (node) => getComputedStyle(node).textAlign.
      (node) => getComputedStyle(node).textAlign
      // Закрываем выражение или список аргументов.
    );
    // Выполняем операцию: expect(["left", "start"]).toContain(align).
    expect(["left", "start"]).toContain(align);

    // подвал страницы удалён, чтобы версия не дублировалась
    await expect(page.locator(".dashboard-footer")).toHaveCount(0);

    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("переключает режим обхода и VPN без потери содержимого",.
  test("переключает режим обхода и VPN без потери содержимого", async ({
    // Выполняем операцию: page.
    page,
    // Закрываем текущий блок.
  }) => {
    // Выполняем операцию: const { errors } = await bootstrap(page).
    const { errors } = await bootstrap(page);
    // Ожидаем завершение операции: await page.goto("/").
    await page.goto("/");

    // Ожидаем завершение операции: await expect(page.getByText("Пинг до сервисов").first()).toBeV.
    await expect(page.getByText("Пинг до сервисов").first()).toBeVisible();

    // Ожидаем завершение операции: await modeSwitcher(page).
    await modeSwitcher(page)
      // Выполняем операцию: .getByRole("radio", { name: "Переключить на VPN" }).
      .getByRole("radio", { name: "Переключить на VPN" })
      // Выполняем операцию: .click().
      .click();
    // Ожидаем завершение операции: await expect(page.getByText("Умное подключение")).toBeVisible(.
    await expect(page.getByText("Умное подключение")).toBeVisible();
    // Ожидаем завершение операции: await expect(.
    await expect(
      // Выполняем операцию: page.getByRole("button", { name: "Подключить VPN" }).
      page.getByRole("button", { name: "Подключить VPN" })
      // Закрываем выражение или список аргументов.
    ).toBeVisible();

    // Ожидаем завершение операции: await modeSwitcher(page).
    await modeSwitcher(page)
      // Выполняем операцию: .getByRole("radio", { name: "Переключить на обход" }).
      .getByRole("radio", { name: "Переключить на обход" })
      // Выполняем операцию: .click().
      .click();
    // Ожидаем завершение операции: await expect(page.getByText("Пинг до сервисов").first()).toBeV.
    await expect(page.getByText("Пинг до сервисов").first()).toBeVisible();

    // версия внизу панели не должна пропадать при смене режима
    await expect(
      // Выполняем операцию: page.getByRole("complementary").getByText("1.1.0", { exact: tr.
      page.getByRole("complementary").getByText("1.1.0", { exact: true })
      // Закрываем выражение или список аргументов.
    ).toBeVisible();

    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });
  // Закрываем текущий блок.
});
