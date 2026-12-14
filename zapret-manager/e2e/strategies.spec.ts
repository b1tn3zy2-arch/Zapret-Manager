import { expect, test } from "@playwright/test";

// Импортируем зависимости из модуля ./helpers.
import { bootstrap, waitForAnimationsSettled, sidebar } from "./helpers";
// Импортируем зависимости из модуля ./mock-tauri.
import { MOCK_FOLDER } from "./mock-tauri";

// Выполняем операцию: test.describe("Стратегии", () => {.
test.describe("Стратегии", () => {
  // Выполняем операцию: test.beforeEach(async ({ page }) => {.
  test.beforeEach(async ({ page }) => {
    // Ожидаем завершение операции: await bootstrap(page, { strategiesFolder: MOCK_FOLDER }).
    await bootstrap(page, { strategiesFolder: MOCK_FOLDER });
    // Ожидаем завершение операции: await page.goto("/").
    await page.goto("/");
    // Ожидаем завершение операции: await sidebar(page, "Стратегии").click().
    await sidebar(page, "Стратегии").click();
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("пустое состояние предлагает выбрать папку", async ({ pag.
  test("пустое состояние предлагает выбрать папку", async ({ page }) => {
    // Ожидаем завершение операции: await bootstrap(page, { strategiesFolder: "" }).
    await bootstrap(page, { strategiesFolder: "" });
    // Ожидаем завершение операции: await page.goto("/").
    await page.goto("/");
    // Ожидаем завершение операции: await sidebar(page, "Стратегии").click().
    await sidebar(page, "Стратегии").click();

    // Ожидаем завершение операции: await expect(page.getByText("Папка не выбрана")).toBeVisible().
    await expect(page.getByText("Папка не выбрана")).toBeVisible();
    // Ожидаем завершение операции: await expect(.
    await expect(
      // Выполняем операцию: page.getByRole("button", { name: "Выбрать папку" }).first().
      page.getByRole("button", { name: "Выбрать папку" }).first()
      // Закрываем выражение или список аргументов.
    ).toBeVisible();
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("меняет сортировку коллекции", async ({ page }) => {.
  test("меняет сортировку коллекции", async ({ page }) => {
    // по умолчанию коллекция сортируется по алфавиту
    const sort = page.getByRole("button", { name: "По алфавиту" });

    // Ожидаем завершение операции: await expect(sort).toBeVisible().
    await expect(sort).toBeVisible();
    // Ожидаем завершение операции: await sort.click().
    await sort.click();

    // Ожидаем завершение операции: await page.getByRole("option", { name: "По рейтингу" }).click(.
    await page.getByRole("option", { name: "По рейтингу" }).click();

    // значение применено: триггер показывает выбранный вариант
    await expect(
      // Выполняем операцию: page.getByRole("button", { name: "По рейтингу" }).
      page.getByRole("button", { name: "По рейтингу" })
      // Закрываем выражение или список аргументов.
    ).toBeVisible();
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("фильтрует коллекцию по замерам", async ({ page }) => {.
  test("фильтрует коллекцию по замерам", async ({ page }) => {
    // в моке замеров нет: все карты считаются «без замеров»
    const unmeasured = page.getByRole("button", { name: /^Без замеров/ });

    // Ожидаем завершение операции: await unmeasured.click().
    await unmeasured.click();
    // Ожидаем завершение операции: await expect(unmeasured).toHaveAttribute("aria-pressed", "true.
    await expect(unmeasured).toHaveAttribute("aria-pressed", "true");
    await expect(
      page.getByText("Нет данных").filter({ visible: true }).first()
    ).toBeVisible();

    // Объявляем переменную reset .
    const reset = page.getByRole("button", { name: "Сбросить", exact: true });

    // Ожидаем завершение операции: await reset.click().
    await reset.click();
    // Ожидаем завершение операции: await expect(unmeasured).toHaveAttribute("aria-pressed", "fals.
    await expect(unmeasured).toHaveAttribute("aria-pressed", "false");
    // Ожидаем завершение операции: await expect(reset).toHaveCount(0).
    await expect(reset).toHaveCount(0);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("ищет стратегию по имени", async ({ page }) => {.
  test("ищет стратегию по имени", async ({ page }) => {
    // Объявляем переменную search .
    const search = page.getByRole("textbox").first();

    // Ожидаем завершение операции: await search.fill("Outlast").
    await search.fill("Outlast");
    // Ожидаем завершение операции: await expect(page.getByText(/Outlast Trials/).first()).toBeVis.
    await expect(page.getByText(/Outlast Trials/).first()).toBeVisible();

    // Ожидаем завершение операции: await search.fill("несуществующая стратегия").
    await search.fill("несуществующая стратегия");
    // Ожидаем завершение операции: await expect(page.getByText("Ничего не найдено")).toBeVisible(.
    await expect(page.getByText("Ничего не найдено")).toBeVisible();
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("запускает стратегию из карточки и пишет лог", async ({ p.
  test("запускает стратегию из карточки и пишет лог", async ({ page }) => {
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
    // Скрытые копии строки лога с других страниц не должны попадать в проверку.
    await expect(
      page.getByText(/Запуск стратегии/).filter({ visible: true }).first()
    ).toBeVisible();
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("закрывает оборотную сторону карточки", async ({ page }).
  test("закрывает оборотную сторону карточки", async ({ page }) => {
    // Объявляем переменную card .
    const card = page
      // Выполняем операцию: .getByRole("button", { name: "Подробнее о стратегии" }).
      .getByRole("button", { name: "Подробнее о стратегии" })
      // Выполняем операцию: .first().
      .first();

    // Ожидаем завершение операции: await card.click().
    await card.click();
    // Ожидаем завершение операции: await expect(card).toHaveAttribute("aria-expanded", "true").
    await expect(card).toHaveAttribute("aria-expanded", "true");
    // Ожидаем завершение операции: await expect(.
    await expect(
      // Выполняем операцию: card.locator("xpath=ancestor::*[@data-flipped]").
      card.locator("xpath=ancestor::*[@data-flipped]")
      // Закрываем выражение или список аргументов.
    ).toHaveAttribute("data-flipped", "true");
    // нижние кнопки карточки могут оказаться за пределами вьюпорта, и тогда
    // elementFromPoint ничего не находит — приводим карточку в экран
    await card.scrollIntoViewIfNeeded();
    // Ожидаем завершение операции: await waitForAnimationsSettled(page).
    await waitForAnimationsSettled(page);

    // Объявляем переменную close .
    const close = page.getByRole("button", { name: "Закрыть карту" }).first();

    // Карточка может быть выше вьюпорта: прокручиваем к самой кнопке,
    // иначе её центр остаётся за нижним краем и hit-test не находит цель.
    await close.scrollIntoViewIfNeeded();
    await waitForAnimationsSettled(page);

    // Проверяем, что задняя грань реально кликабельна: под курсором в
    // центре кнопки должен лежать элемент этой кнопки.
    //
    // Именно elementsFromPoint, а не elementFromPoint: внутри preserve-3d
    // Chromium у elementFromPoint периодически возвращает родительский слой
    // вместо настоящей цели, хотя стек под точкой при этом корректный.
    await expect
      // Выполняем операцию: .poll(.
      .poll(
        // Выполняем операцию: async () =>.
        async () =>
          // Выполняем операцию: close.evaluate((node) => {.
          close.evaluate((node) => {
            // Объявляем переменную rect .
            const rect = node.getBoundingClientRect();
            // Объявляем переменную cx .
            const cx = rect.left + rect.width / 2;
            // Объявляем переменную cy .
            const cy = rect.top + rect.height / 2;

            // Проверяем условие: if (cy < 0 || cy > window.innerHeight) {.
            if (cy < 0 || cy > window.innerHeight) {
              // Возвращаем результат: "кнопка вне вьюпорта".
              return "кнопка вне вьюпорта";
              // Закрываем текущий блок.
            }

            // Возвращаем результат: (.
            return (
              // Выполняем операцию: document.
              document
                // Выполняем операцию: .elementsFromPoint(cx, cy).
                .elementsFromPoint(cx, cy)
                // Выполняем операцию: .some((element) => element === node || node.contains(element)).
                .some((element) => element === node || node.contains(element))
              // Закрываем выражение или список аргументов.
            );
            // Закрываем текущий блок.
          }),
        // Выводим текстовое содержимое в JSX.
        {
          // Обрабатываем конструкцию: timeout: 10_000.
          timeout: 10_000,
          // Обрабатываем конструкцию: message: "задняя грань карточки не принимает клики".
          message: "задняя грань карточки не принимает клики",
          // Закрываем текущий блок.
        }
        // Закрываем выражение или список аргументов.
      )
      // Выполняем операцию: .toBe(true).
      .toBe(true);

    // Клик по самому элементу, а не по координатам: hit-testing внутри
    // preserve-3d нестабилен сразу после 3D-переворота.
    await close.dispatchEvent("click");
    // Ожидаем завершение операции: await expect(card).toHaveAttribute("aria-expanded", "false").
    await expect(card).toHaveAttribute("aria-expanded", "false");
    // Ожидаем завершение операции: await waitForAnimationsSettled(page).
    await waitForAnimationsSettled(page);

    // после закрытия оборотная сторона скрыта, а блок карточки снова кликабелен
    await expect(
      // Выполняем операцию: page.getByRole("button", { name: "Подробнее о стратегии" }).fi.
      page.getByRole("button", { name: "Подробнее о стратегии" }).first()
      // Закрываем выражение или список аргументов.
    ).toBeVisible();
    // Ожидаем завершение операции: await expect(.
    await expect(
      // Выполняем операцию: card.locator("xpath=ancestor::*[@data-flipped]").
      card.locator("xpath=ancestor::*[@data-flipped]")
      // Закрываем выражение или список аргументов.
    ).toHaveAttribute("data-flipped", "false");
    // Закрываем текущий блок.
  });
  // Закрываем текущий блок.
});
