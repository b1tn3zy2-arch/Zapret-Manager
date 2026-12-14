import { expect, test } from "@playwright/test";

// Импортируем зависимости из модуля ./helpers.
import { bootstrap, sidebar } from "./helpers";

// Выполняем операцию: test.describe("UX: загрузка, пустые состояния, клавиатура", ().
test.describe("UX: загрузка, пустые состояния, клавиатура", () => {
  // Выполняем операцию: test("сканер игр показывает skeleton во время загрузки", async.
  test("сканер игр показывает skeleton во время загрузки", async ({ page }) => {
    // Выполняем операцию: const { errors } = await bootstrap(page, { gamesScanDelayMs: 6.
    const { errors } = await bootstrap(page, { gamesScanDelayMs: 60_000 });

    // Ожидаем завершение операции: await page.goto("/").
    await page.goto("/");
    // Ожидаем завершение операции: await sidebar(page, "Игры").click().
    await sidebar(page, "Игры").click();

    // Ожидаем завершение операции: await expect(page.getByTestId("games-skeleton")).toBeVisible({.
    await expect(page.getByTestId("games-skeleton")).toBeVisible({
      // Обрабатываем конструкцию: timeout: 15_000.
      timeout: 15_000,
      // Закрываем текущий блок.
    });

    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("пустой список игр предлагает добавить игру", async ({ pa.
  test("пустой список игр предлагает добавить игру", async ({ page }) => {
    // Выполняем операцию: const { errors } = await bootstrap(page, { emptyGames: true }).
    const { errors } = await bootstrap(page, { emptyGames: true });

    // Ожидаем завершение операции: await page.goto("/").
    await page.goto("/");
    // Ожидаем завершение операции: await sidebar(page, "Игры").click().
    await sidebar(page, "Игры").click();

    // Объявляем переменную title .
    const title = page.getByRole("heading", { name: "Игры не найдены" });

    // Ожидаем завершение операции: await expect(title).toBeVisible().
    await expect(title).toBeVisible();

    // Кнопка именно в пустом состоянии, а не в верхней панели.
    await title
      // Выполняем операцию: .locator("..").
      .locator("..")
      // Выполняем операцию: .getByRole("button", { name: "Добавить игру" }).
      .getByRole("button", { name: "Добавить игру" })
      // Выполняем операцию: .click().
      .click();

    // Ожидаем завершение операции: await expect(.
    await expect(
      // Выполняем операцию: page.getByRole("dialog").getByText("Добавить игру вручную").
      page.getByRole("dialog").getByText("Добавить игру вручную")
      // Закрываем выражение или список аргументов.
    ).toBeVisible();

    // Ожидаем завершение операции: await page.keyboard.press("Escape").
    await page.keyboard.press("Escape");
    // Ожидаем завершение операции: await expect(page.getByRole("dialog")).toBeHidden().
    await expect(page.getByRole("dialog")).toBeHidden();

    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("модалка держит фокус, закрывается Enter/Escape и не сдви.
  test("модалка держит фокус, закрывается Enter/Escape и не сдвигает фон", async ({
    // Выполняем операцию: page.
    page,
    // Закрываем текущий блок.
  }) => {
    // Выполняем операцию: const { errors } = await bootstrap(page).
    const { errors } = await bootstrap(page);

    // Ожидаем завершение операции: await page.goto("/").
    await page.goto("/");
    // Ожидаем завершение операции: await sidebar(page, "Игры").click().
    await sidebar(page, "Игры").click();
    // Ожидаем завершение операции: await expect(page.getByText("Portal 2")).toBeVisible().
    await expect(page.getByText("Portal 2")).toBeVisible();

    // Объявляем переменную heading .
    const heading = page.getByRole("heading", { name: "Игры" });
    // Объявляем переменную before .
    const before = await heading.boundingBox();
    // Объявляем переменную addButton .
    const addButton = page
      // Выполняем операцию: .getByRole("button", { name: "Добавить игру" }).
      .getByRole("button", { name: "Добавить игру" })
      // Выполняем операцию: .first().
      .first();

    // Ожидаем завершение операции: await addButton.click().
    await addButton.click();

    // Объявляем переменную dialog .
    const dialog = page.getByRole("dialog");

    // Ожидаем завершение операции: await expect(dialog).toBeVisible().
    await expect(dialog).toBeVisible();

    // Первый фокус — в первом поле ввода, а не на крестике.
    await expect(dialog.getByLabel("Название")).toBeFocused();

    // Видимый фокус при переходе клавиатурой.
    await page.keyboard.press("Shift+Tab");

    // Объявляем переменную ringVisible .
    const ringVisible = await page.evaluate(() => {
      // Объявляем переменную active .
      const active = document.activeElement;

      // Проверяем условие: if (active === null) {.
      if (active === null) {
        // Возвращаем результат: false.
        return false;
        // Закрываем текущий блок.
      }

      // Объявляем переменную shadow .
      const shadow = window.getComputedStyle(active).boxShadow;

      // Возвращаем результат: shadow !== "none" && shadow !== "".
      return shadow !== "none" && shadow !== "";
      // Закрываем текущий блок.
    });

    // Выполняем операцию: expect(ringVisible).toBe(true).
    expect(ringVisible).toBe(true);

    // Tab не выходит за пределы модалки.
    for (let index = 0; index < 12; index += 1) {
      // Ожидаем завершение операции: await page.keyboard.press("Tab").
      await page.keyboard.press("Tab");

      // Объявляем переменную inside .
      const inside = await page.evaluate(
        // Выполняем операцию: () =>.
        () =>
          // Выполняем операцию: document.
          document
            // Выполняем операцию: .querySelector('[role="dialog"]').
            .querySelector('[role="dialog"]')
            // Продолжаем предыдущую конструкцию.
            ?.contains(document.activeElement) ?? false
        // Закрываем выражение или список аргументов.
      );

      // Выполняем операцию: expect(inside).toBe(true).
      expect(inside).toBe(true);
      // Закрываем текущий блок.
    }

    // Shift+Tab с первого элемента уходит на последний, а не в страницу.
    await page.evaluate(() => {
      // Объявляем переменную panel .
      const panel = document.querySelector<HTMLElement>('[role="dialog"]');
      // Объявляем переменную selector .
      const selector =
        // Выполняем операцию: 'a[href], button:not([disabled]), input:not([disabled]), selec.
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

      // Выполняем операцию: panel?.querySelector<HTMLElement>(selector)?.focus().
      panel?.querySelector<HTMLElement>(selector)?.focus();
      // Закрываем текущий блок.
    });
    // Ожидаем завершение операции: await page.keyboard.press("Shift+Tab").
    await page.keyboard.press("Shift+Tab");

    // Объявляем переменную wrapped .
    const wrapped = await page.evaluate(() => {
      // Объявляем переменную panel .
      const panel = document.querySelector<HTMLElement>('[role="dialog"]');
      // Объявляем переменную selector .
      const selector =
        // Выполняем операцию: 'a[href], button:not([disabled]), input:not([disabled]), selec.
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
      // Объявляем переменную list .
      const list = Array.from(
        // Выполняем операцию: panel?.querySelectorAll<HTMLElement>(selector) ?? [].
        panel?.querySelectorAll<HTMLElement>(selector) ?? []
        // Закрываем выражение или список аргументов.
      );

      // Возвращаем результат: document.activeElement === list[list.length - 1].
      return document.activeElement === list[list.length - 1];
      // Закрываем текущий блок.
    });

    // Выполняем операцию: expect(wrapped).toBe(true).
    expect(wrapped).toBe(true);

    // Открытие модалки не сдвигает заголовок страницы.
    const after = await heading.boundingBox();

    // Выполняем операцию: expect(after?.x).toBe(before?.x).
    expect(after?.x).toBe(before?.x);
    // Выполняем операцию: expect(after?.y).toBe(before?.y).
    expect(after?.y).toBe(before?.y);

    // Enter активирует кнопку: «Отмена» закрывает окно.
    await page.evaluate(() => {
      // Объявляем переменную panel .
      const panel = document.querySelector<HTMLElement>('[role="dialog"]');

      // Выполняем операцию: Array.from(panel?.querySelectorAll("button") ?? []).
      Array.from(panel?.querySelectorAll("button") ?? [])
        // Выполняем операцию: .find((button) => button.textContent?.trim() === "Отмена").
        .find((button) => button.textContent?.trim() === "Отмена")
        // Продолжаем предыдущую конструкцию.
        ?.focus();
      // Закрываем текущий блок.
    });
    // Ожидаем завершение операции: await page.keyboard.press("Enter").
    await page.keyboard.press("Enter");

    // Ожидаем завершение операции: await expect(dialog).toBeHidden().
    await expect(dialog).toBeHidden();
    // Ожидаем завершение операции: await expect(addButton).toBeFocused().
    await expect(addButton).toBeFocused();

    // Escape закрывает и возвращает фокус на кнопку-триггер.
    await addButton.click();
    // Ожидаем завершение операции: await expect(dialog).toBeVisible().
    await expect(dialog).toBeVisible();
    // Ожидаем завершение операции: await page.keyboard.press("Escape").
    await page.keyboard.press("Escape");
    // Ожидаем завершение операции: await expect(dialog).toBeHidden().
    await expect(dialog).toBeHidden();
    // Ожидаем завершение операции: await expect(addButton).toBeFocused().
    await expect(addButton).toBeFocused();

    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });
  // Закрываем текущий блок.
});
