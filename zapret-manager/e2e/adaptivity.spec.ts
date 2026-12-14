import { expect, test, type Page } from "@playwright/test";

// Импортируем зависимости из модуля ./mock-tauri.
import { mockTauri } from "./mock-tauri";

// Объявляем константу PAGES.
const PAGES: [string, string][] = [
  // Выполняем операцию: ["Главная", "dashboard"].
  ["Главная", "dashboard"],
  // Выполняем операцию: ["Стратегии", "strategies"].
  ["Стратегии", "strategies"],
  // Выполняем операцию: ["Настройки", "settings"].
  ["Настройки", "settings"],
  // Выполняем операцию: ["Монитор", "monitor"].
  ["Монитор", "monitor"],
  // Выполняем операцию: ["Логи", "logs"].
  ["Логи", "logs"],
  // Выполняем операцию: ["Игры", "games"].
  ["Игры", "games"],
  // Закрываем массив или коллекцию.
];

// Объявляем константу VIEWPORTS.
const VIEWPORTS: [number, number][] = [
  // Выполняем операцию: [1024, 768].
  [1024, 768],
  // Выполняем операцию: [1280, 800].
  [1280, 800],
  // Выполняем операцию: [1366, 768].
  [1366, 768],
  // Выполняем операцию: [1440, 900].
  [1440, 900],
  // Выполняем операцию: [1920, 1080].
  [1920, 1080],
  // Закрываем массив или коллекцию.
];

// Объявляем константу SHORT_VIEWPORTS.
const SHORT_VIEWPORTS: [number, number][] = [
  // Выполняем операцию: [1280, 632].
  [1280, 632],
  // Выполняем операцию: [1366, 600].
  [1366, 600],
  // Закрываем массив или коллекцию.
];

// Объявляем функцию navButton.
function navButton(page: Page, name: string) {
  // Возвращаем результат: page.
  return (
    // Выполняем операцию: page.
    page
      // Выполняем операцию: .getByRole("navigation", { name: "Основная навигация" }).
      .getByRole("navigation", { name: "Основная навигация" })
      // Выполняем операцию: .getByRole("button", { name, exact: true }).
      .getByRole("button", { name, exact: true })
    // Закрываем выражение или список аргументов.
  );
  // Закрываем текущий блок.
}

// Выполняем операцию: test.describe("Адаптив", () => {.
test.describe("Адаптив", () => {
  // Выполняем операцию: test("800x600: нет горизонтального переполнения на всех страни.
  test("800x600: нет горизонтального переполнения на всех страницах", async ({
    // Выполняем операцию: page.
    page,
    // Закрываем текущий блок.
  }) => {
    // Ожидаем завершение операции: await page.setViewportSize({ width: 800, height: 600 }).
    await page.setViewportSize({ width: 800, height: 600 });
    // Ожидаем завершение операции: await mockTauri(page).
    await mockTauri(page);
    // Ожидаем завершение операции: await page.goto("/").
    await page.goto("/");

    // Обрабатываем конструкцию: for (const [name, slug] of PAGES) {.
    for (const [name, slug] of PAGES) {
      // Ожидаем завершение операции: await navButton(page, name).click().
      await navButton(page, name).click();
      // Ожидаем завершение операции: await page.waitForTimeout(500).
      await page.waitForTimeout(500);

      // Объявляем переменную sizes .
      const sizes = await page.evaluate(() => ({
        // Обрабатываем конструкцию: content: document.documentElement.scrollWidth.
        content: document.documentElement.scrollWidth,
        // Обрабатываем конструкцию: viewport: window.innerWidth.
        viewport: window.innerWidth,
        // Обрабатываем конструкцию: body: document.body.scrollWidth.
        body: document.body.scrollWidth,
        // Закрываем текущий блок.
      }));

      // Выполняем операцию: expect(sizes.content, `переполнение на ${slug}`).toBeLessThanO.
      expect(sizes.content, `переполнение на ${slug}`).toBeLessThanOrEqual(
        // Выполняем операцию: sizes.viewport + 2.
        sizes.viewport + 2
        // Закрываем выражение или список аргументов.
      );
      // Выполняем операцию: expect(sizes.body, `переполнение body на ${slug}`).toBeLessTha.
      expect(sizes.body, `переполнение body на ${slug}`).toBeLessThanOrEqual(
        // Выполняем операцию: sizes.viewport + 2.
        sizes.viewport + 2
        // Закрываем выражение или список аргументов.
      );
      // Закрываем текущий блок.
    }
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("800x600: сетка игр даёт минимум две колонки", async ({ p.
  test("800x600: сетка игр даёт минимум две колонки", async ({ page }) => {
    // Ожидаем завершение операции: await page.setViewportSize({ width: 800, height: 600 }).
    await page.setViewportSize({ width: 800, height: 600 });
    // Ожидаем завершение операции: await mockTauri(page).
    await mockTauri(page);
    // Ожидаем завершение операции: await page.goto("/").
    await page.goto("/");
    // Ожидаем завершение операции: await navButton(page, "Игры").click().
    await navButton(page, "Игры").click();

    // Объявляем переменную grid .
    const grid = page.getByTestId("installed-games-grid");

    // Ожидаем завершение операции: await expect(grid).toBeVisible().
    await expect(grid).toBeVisible();

    // Объявляем переменную columns .
    const columns = await grid.evaluate(
      // Выполняем операцию: (element) =>.
      (element) =>
        // Выполняем операцию: getComputedStyle(element).gridTemplateColumns.split(" ").lengt.
        getComputedStyle(element).gridTemplateColumns.split(" ").length
      // Закрываем выражение или список аргументов.
    );

    // Выполняем операцию: expect(columns).toBeGreaterThanOrEqual(2).
    expect(columns).toBeGreaterThanOrEqual(2);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("2560x1440: дашборд раскладывает панели в две колонки", a.
  test("2560x1440: дашборд раскладывает панели в две колонки", async ({
    // Выполняем операцию: page.
    page,
    // Закрываем текущий блок.
  }) => {
    // Ожидаем завершение операции: await page.setViewportSize({ width: 2560, height: 1440 }).
    await page.setViewportSize({ width: 2560, height: 1440 });
    // Ожидаем завершение операции: await mockTauri(page).
    await mockTauri(page);
    // Ожидаем завершение операции: await page.goto("/").
    await page.goto("/");

    // Ожидаем завершение операции: await expect(page.getByRole("heading", { level: 1 }).first())..
    await expect(page.getByRole("heading", { level: 1 }).first()).toBeVisible();

    // Объявляем переменную columns .
    const columns = await page
      // Выполняем операцию: .locator(".dashboard-layout").
      .locator(".dashboard-layout")
      // Выполняем операцию: .evaluate((element) => getComputedStyle(element).gridTemplateC.
      .evaluate((element) => getComputedStyle(element).gridTemplateColumns);

    // Выполняем операцию: expect(columns.split(" ").length).toBeGreaterThanOrEqual(2).
    expect(columns.split(" ").length).toBeGreaterThanOrEqual(2);
    // Закрываем текущий блок.
  });

  // Обрабатываем конструкцию: for (const [width, height] of SHORT_VIEWPORTS) {.
  for (const [width, height] of SHORT_VIEWPORTS) {
    // Выполняем операцию: test(`${width}x${height}: низ страниц не прилипает к краю при.
    test(`${width}x${height}: низ страниц не прилипает к краю при прокрутке`, async ({
      // Выполняем операцию: page.
      page,
      // Закрываем текущий блок.
    }) => {
      // Ожидаем завершение операции: await page.setViewportSize({ width, height }).
      await page.setViewportSize({ width, height });
      // Ожидаем завершение операции: await mockTauri(page).
      await mockTauri(page);
      // Ожидаем завершение операции: await page.goto("/").
      await page.goto("/");

      // Обрабатываем конструкцию: for (const [name, slug] of PAGES) {.
      for (const [name, slug] of PAGES) {
        // Ожидаем завершение операции: await navButton(page, name).click().
        await navButton(page, name).click();
        // Ожидаем завершение операции: await page.waitForTimeout(400).
        await page.waitForTimeout(400);

        // Замер идёт до появления настоящего отступа: пока контент ещё переезжает
        // (stagger-анимации карточек, тики графиков), значения скачут и успевают
        // обойти проверку. Такой опрос стабилизирует себя сам.
        await expect
          // Выполняем операцию: .poll(.
          .poll(
            // Выполняем операцию: async () =>.
            async () =>
              // Выполняем операцию: page.evaluate(() => {.
              page.evaluate(() => {
                // Объявляем переменную main .
                const main = document.querySelector("main");

                // Проверяем условие: if (main === null) {.
                if (main === null) {
                  // Возвращаем результат: -1.
                  return -1;
                  // Закрываем текущий блок.
                }

                // Выполняем операцию: main.scrollTop = main.scrollHeight.
                main.scrollTop = main.scrollHeight;

                // Объявляем переменную mainRect .
                const mainRect = main.getBoundingClientRect();
                // Объявляем переменную deepest .
                let deepest = mainRect.top;

                // Обрабатываем конструкцию: for (const node of Array.from(main.querySelectorAll("*"))) {.
                for (const node of Array.from(main.querySelectorAll("*"))) {
                  // Объявляем переменную rect .
                  const rect = node.getBoundingClientRect();

                  // Проверяем условие: if (rect.width === 0 || rect.height === 0) {.
                  if (rect.width === 0 || rect.height === 0) {
                    // Выполняем операцию: continue.
                    continue;
                    // Закрываем текущий блок.
                  }

                  // Проверяем условие: if (getComputedStyle(node).position === "fixed") {.
                  if (getComputedStyle(node).position === "fixed") {
                    // Выполняем операцию: continue.
                    continue;
                    // Закрываем текущий блок.
                  }

                  // Свёрнутые секции (Collapsible) остаются в DOM и сохраняют
                  // полную высоту детей, хотя визуально обрезаны. Их содержимое
                  // не должно считаться нижним краем страницы.
                  const clipped = node.closest('[aria-hidden="true"], [inert]');

                  if (clipped !== null && main.contains(clipped)) {
                    // Выполняем операцию: continue.
                    continue;
                    // Закрываем текущий блок.
                  }

                  // Проверяем условие: if (rect.bottom > mainRect.top) {.
                  if (rect.bottom > mainRect.top) {
                    // Обрабатываем конструкцию: deepest = Math.max(deepest, rect.bottom).
                    deepest = Math.max(deepest, rect.bottom);
                    // Закрываем текущий блок.
                  }
                  // Закрываем текущий блок.
                }

                // Возвращаем результат: Math.round(mainRect.bottom - deepest).
                return Math.round(mainRect.bottom - deepest);
                // Закрываем текущий блок.
              }),
            // Выводим текстовое содержимое в JSX.
            {
              // Обрабатываем конструкцию: timeout: 10_000.
              timeout: 10_000,
              // Обрабатываем конструкцию: message: `нет нижнего отступа на ${slug} @${width}x${height}`.
              message: `нет нижнего отступа на ${slug} @${width}x${height}`,
              // Закрываем текущий блок.
            }
            // Закрываем выражение или список аргументов.
          )
          // Выполняем операцию: .toBeGreaterThanOrEqual(24).
          .toBeGreaterThanOrEqual(24);
        // Закрываем текущий блок.
      }
      // Закрываем текущий блок.
    });
    // Закрываем текущий блок.
  }

  // Обрабатываем конструкцию: for (const [width, height] of VIEWPORTS) {.
  for (const [width, height] of VIEWPORTS) {
    // Выполняем операцию: test(`${width}x${height}: страницы без переполнения и обрезанн.
    test(`${width}x${height}: страницы без переполнения и обрезанных блоков`, async ({
      // Выполняем операцию: page.
      page,
      // Закрываем текущий блок.
    }) => {
      // Ожидаем завершение операции: await page.setViewportSize({ width, height }).
      await page.setViewportSize({ width, height });
      // Ожидаем завершение операции: await mockTauri(page).
      await mockTauri(page);
      // Ожидаем завершение операции: await page.goto("/").
      await page.goto("/");

      // Обрабатываем конструкцию: for (const [name, slug] of PAGES) {.
      for (const [name, slug] of PAGES) {
        // Ожидаем завершение операции: await navButton(page, name).click().
        await navButton(page, name).click();
        // Ожидаем завершение операции: await page.waitForTimeout(400).
        await page.waitForTimeout(400);

        // Объявляем переменную result .
        const result = await page.evaluate(() => {
          // Объявляем переменную main .
          const main = document.querySelector("main");

          // Проверяем условие: if (main === null) {.
          if (main === null) {
            // Возвращаем результат: { overflow: true, offenders: ["main не найден"] }.
            return { overflow: true, offenders: ["main не найден"] };
            // Закрываем текущий блок.
          }

          // Объявляем переменную mainRect .
          const mainRect = main.getBoundingClientRect();
          // Объявляем переменную offenders .
          const offenders: string[] = [];
          // Объявляем переменную nodes .
          const nodes = Array.from(main.querySelectorAll("*")).slice(0, 800);

          // Обрабатываем конструкцию: for (const node of nodes) {.
          for (const node of nodes) {
            // Объявляем переменную rect .
            const rect = node.getBoundingClientRect();

            // Проверяем условие: if (rect.width === 0 || rect.height === 0) {.
            if (rect.width === 0 || rect.height === 0) {
              // Выполняем операцию: continue.
              continue;
              // Закрываем текущий блок.
            }

            // Проверяем условие: if (.
            if (
              // Выполняем операцию: rect.right > mainRect.right + 2 ||.
              rect.right > mainRect.right + 2 ||
              // Выполняем операцию: rect.left < mainRect.left - 2.
              rect.left < mainRect.left - 2
              // Закрываем выражение или список аргументов.
            ) {
              // Объявляем переменную className .
              const className =
                // Выполняем операцию: typeof node.className === "string".
                typeof node.className === "string"
                  ? // Продолжаем предыдущую конструкцию.
                    // Выполняем операцию: node.className.
                    node.className
                      // Выполняем операцию: .split(" ").
                      .split(" ")
                      // Выполняем операцию: .filter((value) => value !== "").
                      .filter((value) => value !== "")
                      // Выполняем операцию: .slice(-2).
                      .slice(-2)
                      // Выполняем операцию: .join(".").
                      .join(".")
                  : // Продолжаем предыдущую конструкцию.
                    // Выполняем операцию: "".
                    "";

              // Выполняем операцию: offenders.push(.
              offenders.push(
                // Выполняем операцию: `${node.tagName.toLowerCase()}.${className}:${Math.round(rect..
                `${node.tagName.toLowerCase()}.${className}:${Math.round(rect.right)}>${Math.round(mainRect.right)}`
                // Закрываем выражение или список аргументов.
              );

              // Проверяем условие: if (offenders.length >= 3) {.
              if (offenders.length >= 3) {
                // Выполняем операцию: break.
                break;
                // Закрываем текущий блок.
              }
              // Закрываем текущий блок.
            }
            // Закрываем текущий блок.
          }

          // Возвращаем результат: {.
          return {
            // Обрабатываем конструкцию: overflow:.
            overflow:
              // Выполняем операцию: document.documentElement.scrollWidth > window.innerWidth + 2.
              document.documentElement.scrollWidth > window.innerWidth + 2,
            // Выполняем операцию: offenders.
            offenders,
            // Закрываем текущий блок.
          };
          // Закрываем текущий блок.
        });

        // Выполняем операцию: expect(.
        expect(
          // Выполняем операцию: result.overflow.
          result.overflow,
          // Выполняем операцию: `переполнение на ${slug} @${width}x${height}`.
          `переполнение на ${slug} @${width}x${height}`
          // Закрываем выражение или список аргументов.
        ).toBe(false);
        // Выполняем операцию: expect(.
        expect(
          // Выполняем операцию: result.offenders.
          result.offenders,
          // Выполняем операцию: `блоки за границей на ${slug} @${width}x${height}`.
          `блоки за границей на ${slug} @${width}x${height}`
          // Закрываем выражение или список аргументов.
        ).toEqual([]);
        // Закрываем текущий блок.
      }
      // Закрываем текущий блок.
    });
    // Закрываем текущий блок.
  }
  // Закрываем текущий блок.
});
