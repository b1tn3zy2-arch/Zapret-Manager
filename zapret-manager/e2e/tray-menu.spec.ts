import { expect, test, type Page } from "@playwright/test";

// Импортируем зависимости из модуля ./helpers.
import { bootstrap, waitForAnimationsSettled } from "./helpers";

/** Ждёт, пока TrayMenuRoot подпишется на событие открытия меню. */
async function waitForTrayListener(page: Page): Promise<void> {
  await page.waitForFunction(() => {
    const log = (
      window as unknown as {
        __MOCK_INVOKE_LOG__?: {
          command: string;
          args?: { event?: string };
        }[];
      }
    ).__MOCK_INVOKE_LOG__;

    return (log ?? []).some(
      (entry) =>
        entry.command === "plugin:event|listen" &&
        entry.args?.event === "tray-menu-open"
    );
  });
}

// Выполняем операцию: test.describe("Меню трея", () => {.
test.describe("Меню трея", () => {
  // Выполняем операцию: test("рендерит компактное меню со всеми пунктами", async ({ pa.
  test("рендерит компактное меню со всеми пунктами", async ({ page }) => {
    // Объявляем переменную collector .
    const collector = await bootstrap(page);
    // Ожидаем завершение операции: await page.goto("/?view=tray").
    await page.goto("/?view=tray");

    // Ожидаем завершение операции: await expect(.
    await expect(
      // Выполняем операцию: page.getByText("Zapret", { exact: true }).first().
      page.getByText("Zapret", { exact: true }).first()
      // Закрываем выражение или список аргументов.
    ).toBeVisible();
    // Ожидаем завершение операции: await expect(.
    await expect(
      // Выполняем операцию: page.getByRole("button", { name: "Запустить последнюю стратеги.
      page.getByRole("button", { name: "Запустить последнюю стратегию" })
      // Закрываем выражение или список аргументов.
    ).toBeVisible();
    // Ожидаем завершение операции: await expect(.
    await expect(
      // Выполняем операцию: page.getByRole("button", { name: "Остановить" }).
      page.getByRole("button", { name: "Остановить" })
      // Закрываем выражение или список аргументов.
    ).toBeVisible();
    // Ожидаем завершение операции: await expect(page.getByRole("button", { name: "Главная" })).to.
    await expect(page.getByRole("button", { name: "Главная" })).toBeVisible();
    // Ожидаем завершение операции: await expect(page.getByRole("button", { name: "Стратегии" }))..
    await expect(page.getByRole("button", { name: "Стратегии" })).toBeVisible();
    // Ожидаем завершение операции: await expect(page.getByRole("button", { name: "Логи" })).toBeV.
    await expect(page.getByRole("button", { name: "Логи" })).toBeVisible();
    // Ожидаем завершение операции: await expect(page.getByRole("button", { name: "Настройки" }))..
    await expect(page.getByRole("button", { name: "Настройки" })).toBeVisible();
    // Ожидаем завершение операции: await expect(.
    await expect(
      // Выполняем операцию: page.getByRole("button", { name: "Проверить обновления" }).
      page.getByRole("button", { name: "Проверить обновления" })
      // Закрываем выражение или список аргументов.
    ).toBeVisible();
    // Ожидаем завершение операции: await expect(page.getByRole("button", { name: "Выход" })).toBe.
    await expect(page.getByRole("button", { name: "Выход" })).toBeVisible();

    // Выполняем операцию: expect(collector.errors).toEqual([]).
    expect(collector.errors).toEqual([]);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("пункт «Выход» попадает в границы окна меню", async ({ pa.
  test("пункт «Выход» попадает в границы окна меню", async ({ page }) => {
    // Окно трея фиксированного размера, а список длиннее. Раньше «Выход»
    // оказывался ниже края и просто не нажимался: окно должно подстраиваться
    // под реальную высоту контента, которую приложение ему сообщает.
    await bootstrap(page);
    // Ожидаем завершение операции: await page.setViewportSize({ width: 236, height: 332 }).
    await page.setViewportSize({ width: 236, height: 332 });
    // Ожидаем завершение операции: await page.goto("/?view=tray").
    await page.goto("/?view=tray");
    // меню появляется с анимацией-масштабом: во время неё геометрия плавает,
    // замер делаем после покоя
    await waitForAnimationsSettled(page);

    // Объявляем переменную exit .
    const exit = page.getByRole("button", { name: "Выход" });
    // Объявляем переменную box .
    const box = await exit.boundingBox();

    // Выполняем операцию: expect(box, "пункт «Выход» не отрисовался").not.toBeNull().
    expect(box, "пункт «Выход» не отрисовался").not.toBeNull();

    // Объявляем переменную contentBottom .
    const contentBottom = (box?.y ?? 0) + (box?.height ?? 0);

    // Выполняем операцию: expect(.
    expect(
      // Выполняем операцию: contentBottom.
      contentBottom,
      // Выполняем операцию: "контент выше окна 332px — нижние пункты будут обрезаны".
      "контент выше окна 332px — нижние пункты будут обрезаны"
      // Закрываем выражение или список аргументов.
    ).toBeGreaterThan(332);

    // Объявляем переменную reported .
    const reported = await expect
      // Выполняем операцию: .poll(.
      .poll(
        // Выполняем операцию: async () =>.
        async () =>
          // Выполняем операцию: page.evaluate(() => {.
          page.evaluate(() => {
            // Объявляем переменную log .
            const log =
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
              ).__MOCK_INVOKE_LOG__; // Закрываем выражение или список аргументов.

            // Объявляем переменную call .
            const call = log
              // Продолжаем предыдущую конструкцию.
              ?.filter((item) => item.command === "tray_menu_set_height")
              // Выполняем операцию: .at(-1).
              .at(-1);
            // Объявляем переменную height .
            const height = // Продолжаем предыдущую конструкцию.
              // Выполняем операцию: (call?.args as { height?: number } | undefined)?.height.
              (call?.args as { height?: number } | undefined)?.height;

            // Возвращаем результат: typeof height === "number" ? Math.ceil(height) : 0.
            return typeof height === "number" ? Math.ceil(height) : 0;
            // Закрываем текущий блок.
          }),
        // Выводим текстовое содержимое в JSX.
        { message: "высота меню не сообщена бэкенду" }
        // Закрываем выражение или список аргументов.
      )
      // Выполняем операцию: .toBeGreaterThan(0).
      .toBeGreaterThan(0)
      // Выполняем операцию: .then(() => true).
      .then(() => true);

    // Выполняем операцию: expect(reported).toBe(true).
    expect(reported).toBe(true);

    // Объявляем переменную reportedHeight .
    const reportedHeight = await page.evaluate(() => {
      // Объявляем переменную log .
      const log =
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
        ).__MOCK_INVOKE_LOG__; // Закрываем выражение или список аргументов.

      // Объявляем переменную call .
      const call = log
        // Продолжаем предыдущую конструкцию.
        ?.filter((item) => item.command === "tray_menu_set_height")
        // Выполняем операцию: .at(-1).
        .at(-1);

      // Возвращаем результат: Math.ceil(.
      return Math.ceil(
        // Выполняем операцию: (call?.args as { height?: number } | undefined)?.height ?? 0.
        (call?.args as { height?: number } | undefined)?.height ?? 0
        // Закрываем выражение или список аргументов.
      );
      // Закрываем текущий блок.
    });

    // Выполняем операцию: expect(reportedHeight).toBeGreaterThanOrEqual(contentBottom).
    expect(reportedHeight).toBeGreaterThanOrEqual(contentBottom);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("меню не пересоздаётся при каждом открытии", async ({ pag.
  test("меню не пересоздаётся при каждом открытии", async ({ page }) => {
    // Раньше на каждое открытие менялся key оболочки, и всё меню пересоздавалось:
    // анимация начиналась заново, ResizeObserver заново измерял высоту, и уже
    // открытое окно подстраивалось на глазах — отсюда рывок.
    await bootstrap(page);
    // Ожидаем завершение операции: await page.goto("/?view=tray").
    await page.goto("/?view=tray");
    // Ожидаем завершение операции: await waitForAnimationsSettled(page).
    await waitForAnimationsSettled(page);
    // Ожидаем завершение операции: await expect(page.locator(".tray-menu-shell")).toBeVisible().
    await expect(page.locator(".tray-menu-shell")).toBeVisible();

    // Ожидаем завершение операции: await page.evaluate(() => {.
    await page.evaluate(() => {
      // Объявляем переменную shell .
      const shell = document.querySelector(".tray-menu-shell") as
        // Выполняем операцию: (Element & { __probe?: number }) | null.
        (Element & { __probe?: number }) | null;

      // Проверяем условие: if (shell !== null) {.
      if (shell !== null) {
        // Выполняем операцию: shell.__probe = 1.
        shell.__probe = 1;
        // Закрываем текущий блок.
      }
      // Закрываем текущий блок.
    });

    // Ожидаем завершение операции: await page.evaluate(() => {.
    await page.evaluate(() => {
      // Объявляем переменную internals .
      const internals =
        // Выполняем операцию: .__TAURI_EVENT_PLUGIN_INTERNALS__ as.
        // Выполняем операцию: .__TAURI_EVENT_PLUGIN_INTERNALS__ as.
        // Выполняем операцию: .__TAURI_EVENT_PLUGIN_INTERNALS__ as.
        // Выполняем операцию: .__TAURI_EVENT_PLUGIN_INTERNALS__ as.
        (window as unknown as Record<string, unknown>)
          .__TAURI_EVENT_PLUGIN_INTERNALS__ as  // Выполняем операцию: .__TAURI_EVENT_PLUGIN_INTERNALS__ as.
          // Выполняем операцию: | { emit: (event: string, payload?: unknown) => Promise<null>.
          | { emit: (event: string, payload?: unknown) => Promise<null> }
          // Выполняем операцию: | undefined.
          | undefined;

      // Возвращаем результат: internals?.emit("tray-menu-open", {.
      return internals?.emit("tray-menu-open", {
        // Обрабатываем конструкцию: state: "connected".
        state: "connected",
        // Обрабатываем конструкцию: activeStrategy: "Fake TLS Auto".
        activeStrategy: "Fake TLS Auto",
        // Обрабатываем конструкцию: vpnName: null.
        vpnName: null,
        // Закрываем текущий блок.
      });
      // Закрываем текущий блок.
    });

    // Ожидаем завершение операции: await page.waitForTimeout(400).
    await page.waitForTimeout(400);

    // Объявляем переменную survived .
    const survived = await page.evaluate(() => {
      // Объявляем переменную shell .
      const shell = document.querySelector(".tray-menu-shell") as
        // Выполняем операцию: (Element & { __probe?: number }) | null.
        (Element & { __probe?: number }) | null;

      // Возвращаем результат: shell?.__probe === 1.
      return shell?.__probe === 1;
      // Закрываем текущий блок.
    });

    // Выполняем операцию: expect(survived).toBe(true).
    expect(survived).toBe(true);

    // Ожидаем завершение операции: await expect(page.getByRole("button", { name: "Выход" })).toBe.
    await expect(page.getByRole("button", { name: "Выход" })).toBeVisible();
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("клик по пункту не роняет окно меню", async ({ page }) =>.
  test("клик по пункту не роняет окно меню", async ({ page }) => {
    // Объявляем переменную collector .
    const collector = await bootstrap(page);
    // Ожидаем завершение операции: await page.goto("/?view=tray").
    await page.goto("/?view=tray");

    // Событие должно дождаться подписки: emit сразу после goto
    // терялся, пока эффект TrayMenuRoot ещё не выполнился.
    await waitForTrayListener(page);

    // Меню стартует закрытым: оболочка обрезана маской и не принимает
    // клики. Открываем его тем же событием, что и настоящий трей.
    await page.evaluate(() => {
      const internals = (
        window as unknown as Record<string, unknown>
      ).__TAURI_EVENT_PLUGIN_INTERNALS__ as
        | { emit: (event: string, payload?: unknown) => Promise<null> }
        | undefined;

      return internals?.emit("tray-menu-open", {
        state: "connected",
        activeStrategy: "Fake TLS Auto",
        vpnName: null,
      });
    });

    await expect(page.locator(".tray-menu-shell")).toHaveClass(
      /pointer-events-auto/
    );
    await waitForAnimationsSettled(page);

    // Ожидаем завершение операции: await page.getByRole("button", { name: "Стратегии" }).click().
    await page.getByRole("button", { name: "Стратегии" }).click();

    // Ожидаем завершение операции: await expect(.
    await expect(
      // Выполняем операцию: page.getByText("Zapret", { exact: true }).first().
      page.getByText("Zapret", { exact: true }).first()
      // Закрываем выражение или список аргументов.
    ).toBeVisible();

    // Выполняем операцию: expect(collector.errors).toEqual([]).
    expect(collector.errors).toEqual([]);
    // Закрываем текущий блок.
  });
  // Закрываем текущий блок.
});
