import { expect, test } from "@playwright/test";

// Импортируем зависимости из модуля ./helpers.
import { bootstrap, sidebar } from "./helpers";

// При 1280px и шире панель уже развёрнута, а мобильный drawer держит
// вторую копию индикатора в DOM. Проверяем только видимый.
const ACTIVE_INDICATOR = '[data-testid="sidebar-active-indicator"]:visible';

// Выполняем операцию: test.describe("Панель слева", () => {.
test.describe("Панель слева", () => {
  // Выполняем операцию: test("активный индикатор центрирован и не использует CSS-перен.
  test("активный индикатор центрирован и не использует CSS-перенос", async ({
    // Выполняем операцию: page.
    page,
    // Закрываем текущий блок.
  }) => {
    // Выполняем операцию: const { errors } = await bootstrap(page).
    const { errors } = await bootstrap(page);
    // Ожидаем завершение операции: await page.goto("/").
    await page.goto("/");
    // На дефолтном viewport 1280px действует xl-брейкпоинт: панель уже
    // развёрнута, кнопка называется «Свернуть меню». Открываем drawer
    // только на узких экранах.
    const openMenu = page.getByRole("button", { name: "Открыть меню" });

    if (await openMenu.isVisible()) {
      await openMenu.click();
    }

    // Объявляем переменную indicator .
    const indicator = page.locator(ACTIVE_INDICATOR).first();
    // Ожидаем завершение операции: await expect(indicator).toBeVisible().
    await expect(indicator).toBeVisible();

    // Центрирование через раскладку: CSS-свойство translate вместе с
    // transform от framer давало двойной сдвиг, и полоска прыгала между
    // пунктами при переключении страниц.
    const translate = await indicator.evaluate(
      // Выполняем операцию: (node) => getComputedStyle(node).translate.
      (node) => getComputedStyle(node).translate
      // Закрываем выражение или список аргументов.
    );
    // Выполняем операцию: expect(translate).toBe("none").
    expect(translate).toBe("none");

    // Выполняем операцию: const [item, mark] = await Promise.all([.
    const [item, mark] = await Promise.all([
      // Выполняем операцию: page.
      page
        // Выполняем операцию: .getByRole("navigation", { name: "Основная навигация" }).
        .getByRole("navigation", { name: "Основная навигация" })
        // Выполняем операцию: .getByRole("button", { name: "Главная" }).
        .getByRole("button", { name: "Главная" })
        // Выполняем операцию: .boundingBox().
        .boundingBox(),
      // Выполняем операцию: indicator.boundingBox().
      indicator.boundingBox(),
      // Закрываем массив или коллекцию.
    ]);

    // Выполняем операцию: expect(item).not.toBeNull().
    expect(item).not.toBeNull();
    // Выполняем операцию: expect(mark).not.toBeNull().
    expect(mark).not.toBeNull();

    // Объявляем переменную itemCenter .
    const itemCenter = item!.y + item!.height / 2;
    // Объявляем переменную markCenter .
    const markCenter = mark!.y + mark!.height / 2;
    // Выполняем операцию: expect(Math.abs(itemCenter - markCenter)).toBeLessThanOrEqual(.
    expect(Math.abs(itemCenter - markCenter)).toBeLessThanOrEqual(1);

    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("индикатор не использует CSS-перенос и во время переключе.
  test("индикатор не использует CSS-перенос и во время переключения", async ({
    // Выполняем операцию: page.
    page,
    // Закрываем текущий блок.
  }) => {
    // Выполняем операцию: const { errors } = await bootstrap(page).
    const { errors } = await bootstrap(page);
    // Ожидаем завершение операции: await page.goto("/").
    await page.goto("/");

    // Ожидаем завершение операции: await sidebar(page, "Монитор").click().
    await sidebar(page, "Монитор").click();

    // проверка сразу после нажатия: полоска уже летит к новому пункту
    const translate = await page
      // Выполняем операцию: .locator(ACTIVE_INDICATOR).
      .locator(ACTIVE_INDICATOR)
      // Выполняем операцию: .first().
      .first()
      // Выполняем операцию: .evaluate((node) => getComputedStyle(node).translate).
      .evaluate((node) => getComputedStyle(node).translate);

    // Выполняем операцию: expect(translate).toBe("none").
    expect(translate).toBe("none");

    // Ожидаем завершение операции: await expect(.
    await expect(
      // Выполняем операцию: page.getByRole("heading", { name: "Монитор" }).first().
      page.getByRole("heading", { name: "Монитор" }).first()
      // Закрываем выражение или список аргументов.
    ).toBeVisible();

    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("индикатор один на весь список и едет transform-переходом.
  test("индикатор один на весь список и едет transform-переходом", async ({
    // Выполняем операцию: page.
    page,
    // Закрываем текущий блок.
  }) => {
    // Анимация общего элемента (layoutId) рисовала два элемента и прогоняла
    // их через проекцию раскладки: полоска перелетала нужный пункт и
    // возвращалась назад. Теперь элемент один, а позиция задаётся одним
    // transform с обычным CSS-переходом.
    const { errors } = await bootstrap(page);
    // Ожидаем завершение операции: await page.goto("/").
    await page.goto("/");
    // Ожидаем завершение операции: await sidebar(page, "Монитор").click().
    await sidebar(page, "Монитор").click();

    // Объявляем переменную indicator .
    const indicator = page.getByTestId("sidebar-active-indicator");

    // Ожидаем завершение операции: await expect(indicator).toHaveCount(1).
    await expect(indicator).toHaveCount(1);
    // Ожидаем завершение операции: await expect(page.locator(ACTIVE_INDICATOR)).toHaveCount(1).
    await expect(page.locator(ACTIVE_INDICATOR)).toHaveCount(1);

    // Объявляем переменную style .
    const style = await indicator.evaluate((node) => {
      // Объявляем переменную computed .
      const computed = getComputedStyle(node);

      // Возвращаем результат: {.
      return {
        // Обрабатываем конструкцию: translate: computed.translate.
        translate: computed.translate,
        // Обрабатываем конструкцию: position: computed.position.
        position: computed.position,
        // Обрабатываем конструкцию: transitionProperty: computed.transitionProperty.
        transitionProperty: computed.transitionProperty,
        // Обрабатываем конструкцию: transitionDuration: computed.transitionDuration.
        transitionDuration: computed.transitionDuration,
        // Закрываем текущий блок.
      };
      // Закрываем текущий блок.
    });

    // Выполняем операцию: expect(style.position).toBe("absolute").
    expect(style.position).toBe("absolute");
    // transform двигает полоску, CSS-свойство translate не участвует:
    // вместе с transform они давали двойной сдвиг
    expect(style.translate).toBe("none");
    // Выполняем операцию: expect(style.transitionProperty).toContain("transform").
    expect(style.transitionProperty).toContain("transform");
    // Выполняем операцию: expect(Number.parseFloat(style.transitionDuration)).toBeGreate.
    expect(Number.parseFloat(style.transitionDuration)).toBeGreaterThan(0);

    // после перехода полоска точно совпадает с активным пунктом
    await expect
      // Выполняем операцию: .poll(async () => {.
      .poll(async () => {
        // Выполняем операцию: const [mark, item] = await Promise.all([.
        const [mark, item] = await Promise.all([
          // Выполняем операцию: indicator.boundingBox().
          indicator.boundingBox(),
          // Выполняем операцию: sidebar(page, "Монитор").boundingBox().
          sidebar(page, "Монитор").boundingBox(),
          // Закрываем массив или коллекцию.
        ]);

        // Возвращаем результат: Math.abs(.
        return Math.abs(
          // Выполняем операцию: (mark?.y ?? 0) +.
          (mark?.y ?? 0) +
            // Выполняем операцию: (mark?.height ?? 0) / 2 -.
            (mark?.height ?? 0) / 2 -
            // Выполняем операцию: ((item?.y ?? 0) + (item?.height ?? 0) / 2).
            ((item?.y ?? 0) + (item?.height ?? 0) / 2)
          // Закрываем выражение или список аргументов.
        );
        // Закрываем текущий блок.
      })
      // Выполняем операцию: .toBeLessThan(1).
      .toBeLessThan(1);

    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });
  // Закрываем текущий блок.
});
