import { expect, test } from "@playwright/test";
// Импортируем зависимости из модуля @playwright/test.
import type { Page } from "@playwright/test";

// Импортируем зависимости из модуля ./helpers.
import { bootstrap, modeSwitcher } from "./helpers";

/**
 * Открывает режим VPN. Ожидание зависит от состояния подписки:
 * в обычном состоянии кнопка обещает умное подключение, а без
 * подписки — честно объясняет, что сначала нужна ссылка.
 */
async function openVpn(page: Page, idle = true): Promise<void> {
  // Ожидаем завершение операции: await page.goto("/").
  await page.goto("/");
  // Ожидаем завершение операции: await modeSwitcher(page).
  await modeSwitcher(page)
    // Выполняем операцию: .getByRole("radio", { name: "Переключить на VPN" }).
    .getByRole("radio", { name: "Переключить на VPN" })
    // Выполняем операцию: .click().
    .click();

  // Карточка подписки рендерится в любом состоянии режима.
  await expect(page.getByText("Моя подписка")).toBeVisible();

  // Ожидаем завершение операции: await expect(.
  await expect(
    // Выполняем операцию: idle.
    idle
      ? // Продолжаем предыдущую конструкцию.
        // Выполняем операцию: page.getByText("Умное подключение").
        page.getByText("Умное подключение")
      : // Продолжаем предыдущую конструкцию.
        // Выполняем операцию: page.getByText(.
        page.getByText(
          // Выполняем операцию: "Сначала добавьте подписку — без неё VPN не подключается".
          "Сначала добавьте подписку — без неё VPN не подключается"
          // Закрываем выражение или список аргументов.
        )
    // Закрываем выражение или список аргументов.
  ).toBeVisible();
  // Закрываем текущий блок.
}

// Объявляем функцию failCommands.
async function failCommands(page: Page, commands: string[]): Promise<void> {
  // Ожидаем завершение операции: await page.evaluate((list) => {.
  await page.evaluate((list) => {
    // Выполняем операцию: (.
    // Закрываем выражение или список аргументов.
    // Выполняем операцию: window as unknown as { __MOCK_FAIL_COMMANDS__?: string[] }.
    // Закрываем выражение или список аргументов.
    // Выполняем операцию: window as unknown as { __MOCK_FAIL_COMMANDS__?: string[] }.
    // Закрываем выражение или список аргументов.
    // Выполняем операцию: window as unknown as { __MOCK_FAIL_COMMANDS__?: string[] }.
    // Закрываем выражение или список аргументов.
    // Выполняем операцию: window as unknown as { __MOCK_FAIL_COMMANDS__?: string[] }.
    // Выполняем операцию: window as unknown as { __MOCK_FAIL_COMMANDS__?: string[] }.
    // Выполняем операцию: window as unknown as { __MOCK_FAIL_COMMANDS__?: string[] }.
    // Выполняем операцию: window as unknown as { __MOCK_FAIL_COMMANDS__?: string[] }.
    // Выполняем операцию: window as unknown as { __MOCK_FAIL_COMMANDS__?: string[] }.
    (
      window as unknown as { __MOCK_FAIL_COMMANDS__?: string[] }
    ) // Выполняем операцию: window as unknown as { __MOCK_FAIL_COMMANDS__?: string[] }.
    .__MOCK_FAIL_COMMANDS__ = list; // Закрываем выражение или список аргументов.
    // Закрываем текущий блок.
  }, commands);
  // Закрываем текущий блок.
}

/** Список команд, дошедших до mock-моста. */
async function invokeLog(page: Page): Promise<string[]> {
  // Возвращаем результат: page.evaluate(() => {.
  return page.evaluate(() => {
    // Объявляем переменную log .
    const log =
      // Выполняем операцию: .__MOCK_INVOKE_LOG__ as { command: string }[].
      (window as unknown as Record<string, unknown>).__MOCK_INVOKE_LOG__ as {
        // Обрабатываем конструкцию: command: string.
        command: string;
        // Закрываем текущий блок.
      }[];

    // Возвращаем результат: (log ?? []).map((item) => item.command).
    return (log ?? []).map((item) => item.command);
    // Закрываем текущий блок.
  });
  // Закрываем текущий блок.
}

/** Аргументы, с которыми вызывалась команда mock-моста. */
async function invokeArgs(
  // Обрабатываем конструкцию: page: Page.
  page: Page,
  // Обрабатываем конструкцию: command: string.
  command: string
  // Закрываем выражение или список аргументов.
): Promise<{ url?: string }[]> {
  // Возвращаем результат: page.evaluate((name) => {.
  return page.evaluate((name) => {
    // Объявляем переменную log .
    const log =
      // Выполняем операцию: .__MOCK_INVOKE_LOG__ as { command: string; args?: unknown }[].
      (window as unknown as Record<string, unknown>).__MOCK_INVOKE_LOG__ as {
        // Обрабатываем конструкцию: command: string.
        command: string;
        // Выполняем операцию: args?: unknown.
        args?: unknown;
        // Закрываем текущий блок.
      }[];

    // Возвращаем результат: (log ?? []).
    return (
      // Выполняем операцию: (log ?? []).
      (log ?? [])
        // Выполняем операцию: .filter((item) => item.command === name).
        .filter((item) => item.command === name)
        // Выполняем операцию: .map((item) => (item.args ?? {}) as { url?: string }).
        .map((item) => (item.args ?? {}) as { url?: string })
      // Закрываем выражение или список аргументов.
    );
    // Закрываем текущий блок.
  }, command);
  // Закрываем текущий блок.
}

// Выполняем операцию: test.describe("Подписка и оплата", () => {.
test.describe("Подписка и оплата", () => {
  // Выполняем операцию: test("карточка показывает трафик, срок и серверы", async ({ pa.
  test("карточка показывает трафик, срок и серверы", async ({ page }) => {
    // Выполняем операцию: const { errors } = await bootstrap(page).
    const { errors } = await bootstrap(page);

    // Ожидаем завершение операции: await openVpn(page).
    await openVpn(page);

    // Ожидаем завершение операции: await expect(page.getByText("Моя подписка")).toBeVisible().
    await expect(page.getByText("Моя подписка")).toBeVisible();
    // Ожидаем завершение операции: await expect(page.getByText("Активна")).toBeVisible().
    await expect(page.getByText("Активна")).toBeVisible();
    // Ожидаем завершение операции: await expect(page.getByText("45.2 ГБ / 100.0 ГБ")).toBeVisible.
    await expect(page.getByText("45.2 ГБ / 100.0 ГБ")).toBeVisible();
    // Ожидаем завершение операции: await expect(page.getByText("Профиль 3 месяца")).toBeVisible().
    await expect(page.getByText("Профиль 3 месяца")).toBeVisible();
    // Ожидаем завершение операции: await expect(page.getByText("Осталось 14 дней")).toBeVisible().
    await expect(page.getByText("Осталось 14 дней")).toBeVisible();

    // Объявляем переменную expiry .
    const expiry = await page.evaluate(
      // Выполняем операцию: () =>.
      () =>
        // Выполняем операцию: new Date(1_798_782_953 * 1000).toLocaleDateString().
        new Date(1_798_782_953 * 1000).toLocaleDateString()
      // Закрываем выражение или список аргументов.
    );

    // Ожидаем завершение операции: await expect(page.getByText(expiry)).toBeVisible().
    await expect(page.getByText(expiry)).toBeVisible();

    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("без подписки карточка объясняет, что делать", async ({ p.
  test("без подписки карточка объясняет, что делать", async ({ page }) => {
    // Выполняем операцию: const { errors } = await bootstrap(page, { subscriptionPresent.
    const { errors } = await bootstrap(page, { subscriptionPresent: false });

    // Ожидаем завершение операции: await openVpn(page, false).
    await openVpn(page, false);

    // Ожидаем завершение операции: await expect(page.getByText("Подписки нет")).toBeVisible().
    await expect(page.getByText("Подписки нет")).toBeVisible();
    // Ожидаем завершение операции: await expect(.
    await expect(
      // Выполняем операцию: page.getByText(.
      page.getByText(
        // Выполняем операцию: "Добавьте ссылку на подписку — серверы подтянутся автоматическ.
        "Добавьте ссылку на подписку — серверы подтянутся автоматически. VPN включается после этого."
        // Закрываем выражение или список аргументов.
      )
      // Закрываем выражение или список аргументов.
    ).toBeVisible();
    // Ручной кнопки «Обновить» больше нет: снимок перечитывается сам.
    // В пустом состоянии доступно добавление подписки, а удалять нечего.
    await expect(
      page.getByRole("button", { name: "Добавить подписку", exact: true })
    ).toBeVisible();
    await expect(page.getByRole("button", { name: "Убрать" })).toHaveCount(0);

    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("VPN без подписки честно объясняет кнопку", async ({ page.
  test("VPN без подписки честно объясняет кнопку", async ({ page }) => {
    // Выполняем операцию: const { errors } = await bootstrap(page, { subscriptionPresent.
    const { errors } = await bootstrap(page, { subscriptionPresent: false });

    // Ожидаем завершение операции: await openVpn(page, false).
    await openVpn(page, false);

    // Объявляем переменную connect .
    const connect = page.getByRole("button", { name: "Подключить VPN" });

    // Ожидаем завершение операции: await expect(connect).toBeDisabled().
    await expect(connect).toBeDisabled();
    // Ожидаем завершение операции: await expect(.
    await expect(
      // Выполняем операцию: page.getByText("Сначала добавьте подписку — без неё VPN не под.
      page.getByText("Сначала добавьте подписку — без неё VPN не подключается")
      // Закрываем выражение или список аргументов.
    ).toBeVisible();

    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("добавление подписки снимает блокировку VPN", async ({ pa.
  test("добавление подписки снимает блокировку VPN", async ({ page }) => {
    // Выполняем операцию: const { errors } = await bootstrap(page, { subscriptionPresent.
    const { errors } = await bootstrap(page, { subscriptionPresent: false });

    // Ожидаем завершение операции: await openVpn(page, false).
    await openVpn(page, false);

    // Ожидаем завершение операции: await expect(.
    await expect(
      // Выполняем операцию: page.getByRole("button", { name: "Подключить VPN" }).
      page.getByRole("button", { name: "Подключить VPN" })
      // Закрываем выражение или список аргументов.
    ).toBeDisabled();

    // Добавляем ссылку: кнопка Подключить VPN должна ожить без
    // перезагрузки страницы.
    await page
      // Выполняем операцию: .getByRole("button", { name: "Добавить подписку", exact: true.
      .getByRole("button", { name: "Добавить подписку", exact: true })
      // Выполняем операцию: .click().
      .click();

    // Объявляем переменную dialog .
    const dialog = page.getByRole("dialog");
    // Ожидаем завершение операции: await expect(dialog.getByText("Добавить подписку")).toBeVisibl.
    await expect(dialog.getByText("Добавить подписку")).toBeVisible();
    // Ожидаем завершение операции: await dialog.
    await dialog
      // Выполняем операцию: .getByRole("textbox", { name: "Ссылка или письмо" }).
      .getByRole("textbox", { name: "Ссылка или письмо" })
      // Выполняем операцию: .fill("https://maximavps.cloud/api/v1/client/subscribe?token=d.
      .fill("https://maximavps.cloud/api/v1/client/subscribe?token=demo");
    // Ожидаем завершение операции: await dialog.getByRole("button", { name: "Добавить", exact: tr.
    await dialog.getByRole("button", { name: "Добавить", exact: true }).click();

    // Ожидаем завершение операции: await expect(dialog).toBeHidden().
    await expect(dialog).toBeHidden();
    // Ожидаем завершение операции: await expect(page.getByText("Активна")).toBeVisible().
    await expect(page.getByText("Активна")).toBeVisible();
    // Ожидаем завершение операции: await expect(.
    await expect(
      // Выполняем операцию: page.getByRole("button", { name: "Подключить VPN" }).
      page.getByRole("button", { name: "Подключить VPN" })
      // Закрываем выражение или список аргументов.
    ).toBeEnabled();
    // Ожидаем завершение операции: await page.getByRole("button", { name: "Подключить VPN" }).cli.
    await page.getByRole("button", { name: "Подключить VPN" }).click();
    // Ожидаем завершение операции: await expect(.
    await expect(
      // Выполняем операцию: page.getByText("Подключено: Alpha (24 ms)").first().
      page.getByText("Подключено: Alpha (24 ms)").first()
      // Закрываем выражение или список аргументов.
    ).toBeVisible();

    // Ссылка сохранена ровно в том виде, в котором её ввели.
    const calls = await invokeArgs(page, "add_subscription");

    // Выполняем операцию: expect(calls[0]?.url).toBe(.
    expect(calls[0]?.url).toBe(
      // Выполняем операцию: "https://maximavps.cloud/api/v1/client/subscribe?token=demo".
      "https://maximavps.cloud/api/v1/client/subscribe?token=demo"
      // Закрываем выражение или список аргументов.
    );

    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("ссылка извлекается из письма целиком", async ({ page }).
  test("ссылка извлекается из письма целиком", async ({ page }) => {
    // Выполняем операцию: const { errors } = await bootstrap(page, { subscriptionPresent.
    const { errors } = await bootstrap(page, { subscriptionPresent: false });

    // Ожидаем завершение операции: await openVpn(page, false).
    await openVpn(page, false);

    // Ожидаем завершение операции: await page.
    await page
      // Выполняем операцию: .getByRole("button", { name: "Добавить подписку", exact: true.
      .getByRole("button", { name: "Добавить подписку", exact: true })
      // Выполняем операцию: .click().
      .click();

    // Объявляем переменную dialog .
    const dialog = page.getByRole("dialog");

    // Ожидаем завершение операции: await dialog.
    await dialog
      // Выполняем операцию: .getByRole("textbox", { name: "Ссылка или письмо" }).
      .getByRole("textbox", { name: "Ссылка или письмо" })
      // Выполняем операцию: .fill(.
      .fill(
        // Выполняем операцию: "Здравствуйте!\nВаша подписка Maxima VPS активна.\nЛичный каби.
        "Здравствуйте!\nВаша подписка Maxima VPS активна.\nЛичный кабинет: https://maximavps.cloud/api/v1/client/subscribe?token=letter-demo\nПриятной игры!"
        // Закрываем выражение или список аргументов.
      );
    // Ожидаем завершение операции: await dialog.getByRole("button", { name: "Добавить", exact: tr.
    await dialog.getByRole("button", { name: "Добавить", exact: true }).click();

    // Ожидаем завершение операции: await expect(dialog).toBeHidden().
    await expect(dialog).toBeHidden();
    // Ожидаем завершение операции: await expect(page.getByText("Активна")).toBeVisible().
    await expect(page.getByText("Активна")).toBeVisible();

    // Объявляем переменную calls .
    const calls = await invokeArgs(page, "add_subscription");

    // Выполняем операцию: expect(calls[0]?.url).toBe(.
    expect(calls[0]?.url).toBe(
      // Выполняем операцию: "https://maximavps.cloud/api/v1/client/subscribe?token=letter-.
      "https://maximavps.cloud/api/v1/client/subscribe?token=letter-demo"
      // Закрываем выражение или список аргументов.
    );

    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("письмо с личным кабинетом открывает кабинет во встроенно.
  test("письмо с личным кабинетом открывает кабинет во встроенном окне", async ({
    // Выполняем операцию: page.
    page,
    // Закрываем текущий блок.
  }) => {
    // Выполняем операцию: const { errors } = await bootstrap(page, { subscriptionPresent.
    const { errors } = await bootstrap(page, { subscriptionPresent: false });

    // Ожидаем завершение операции: await openVpn(page, false).
    await openVpn(page, false);

    // Ожидаем завершение операции: await page.
    await page
      // Выполняем операцию: .getByRole("button", { name: "Добавить подписку", exact: true.
      .getByRole("button", { name: "Добавить подписку", exact: true })
      // Выполняем операцию: .click().
      .click();

    // Объявляем переменную dialog .
    const dialog = page.getByRole("dialog");

    // Ожидаем завершение операции: await dialog.
    await dialog
      // Выполняем операцию: .getByRole("textbox", { name: "Ссылка или письмо" }).
      .getByRole("textbox", { name: "Ссылка или письмо" })
      // Выполняем операцию: .fill(.
      .fill(
        // Выполняем операцию: "Добро пожаловать в MaximaVPS!\nВойти в личный кабинет: https:.
        "Добро пожаловать в MaximaVPS!\nВойти в личный кабинет: https://maximavps.cloud/ru/dashboard\nПриятной игры!"
        // Закрываем выражение или список аргументов.
      );

    // Подписку из такого письма не добавить: кнопка остаётся неактивной.
    await expect(
      // Выполняем операцию: dialog.getByRole("button", { name: "Добавить" }).
      dialog.getByRole("button", { name: "Добавить" })
      // Закрываем выражение или список аргументов.
    ).toBeDisabled();

    // Появляется панель кабинета с кнопкой открытия встроенного окна.
    await expect(
      // Выполняем операцию: dialog.getByText("Это приветственное письмо", { exact: false }.
      dialog.getByText("Это приветственное письмо", { exact: false })
      // Закрываем выражение или список аргументов.
    ).toBeVisible();
    // Ожидаем завершение операции: await dialog.
    await dialog
      // Выполняем операцию: .getByRole("button", { name: "Открыть личный кабинет" }).
      .getByRole("button", { name: "Открыть личный кабинет" })
      // Выполняем операцию: .click().
      .click();

    // Объявляем переменную windows .
    const windows = await invokeArgs(page, "open_payment_window");

    // Выполняем операцию: expect(windows[0]?.url).toBe("https://maximavps.cloud/ru/dashb.
    expect(windows[0]?.url).toBe("https://maximavps.cloud/ru/dashboard");

    // Выполняем операцию: expect(await invokeLog(page)).not.toContain("add_subscription".
    expect(await invokeLog(page)).not.toContain("add_subscription");
    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("адрес сайта вместо подписки поясняется подсказкой", asyn.
  test("адрес сайта вместо подписки поясняется подсказкой", async ({
    // Выполняем операцию: page.
    page,
    // Закрываем текущий блок.
  }) => {
    // Выполняем операцию: const { errors } = await bootstrap(page, { subscriptionPresent.
    const { errors } = await bootstrap(page, { subscriptionPresent: false });

    // Ожидаем завершение операции: await openVpn(page, false).
    await openVpn(page, false);

    // Ожидаем завершение операции: await page.
    await page
      // Выполняем операцию: .getByRole("button", { name: "Добавить подписку", exact: true.
      .getByRole("button", { name: "Добавить подписку", exact: true })
      // Выполняем операцию: .click().
      .click();

    // Объявляем переменную dialog .
    const dialog = page.getByRole("dialog");

    // Ожидаем завершение операции: await dialog.
    await dialog
      // Выполняем операцию: .getByRole("textbox", { name: "Ссылка или письмо" }).
      .getByRole("textbox", { name: "Ссылка или письмо" })
      // Выполняем операцию: .fill("https://maxima-vps.online/").
      .fill("https://maxima-vps.online/");
    // Ожидаем завершение операции: await dialog.getByRole("button", { name: "Добавить", exact: tr.
    await dialog.getByRole("button", { name: "Добавить", exact: true }).click();

    // Модалка остаётся открытой: пользователь должен вставить
    // собственную ссылку из письма.
    await expect(dialog).toBeVisible();
    // Ожидаем завершение операции: await expect(.
    await expect(
      // Выполняем операцию: dialog.getByText(.
      dialog.getByText(
        // Выполняем операцию: "Это адрес сайта, а не подписки. Своя ссылка приходит в письме.
        "Это адрес сайта, а не подписки. Своя ссылка приходит в письме после оплаты — она вида https://…/sub/ключ"
        // Закрываем выражение или список аргументов.
      )
      // Закрываем выражение или список аргументов.
    ).toBeVisible();

    // Выполняем операцию: expect(await invokeLog(page)).not.toContain("add_subscription".
    expect(await invokeLog(page)).not.toContain("add_subscription");

    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("несовпадение схемы ссылки не добавляет подписку", async.
  test("несовпадение схемы ссылки не добавляет подписку", async ({ page }) => {
    // Выполняем операцию: const { errors } = await bootstrap(page, { subscriptionPresent.
    const { errors } = await bootstrap(page, { subscriptionPresent: false });

    // Ожидаем завершение операции: await openVpn(page, false).
    await openVpn(page, false);

    // Ожидаем завершение операции: await page.
    await page
      // Выполняем операцию: .getByRole("button", { name: "Добавить подписку", exact: true.
      .getByRole("button", { name: "Добавить подписку", exact: true })
      // Выполняем операцию: .click().
      .click();

    // Объявляем переменную dialog .
    const dialog = page.getByRole("dialog");
    // Ожидаем завершение операции: await dialog.
    await dialog
      // Выполняем операцию: .getByRole("textbox", { name: "Ссылка или письмо" }).
      .getByRole("textbox", { name: "Ссылка или письмо" })
      // Выполняем операцию: .fill("http://example.com/sub").
      .fill("http://example.com/sub");
    // Ожидаем завершение операции: await dialog.getByRole("button", { name: "Добавить", exact: tr.
    await dialog.getByRole("button", { name: "Добавить", exact: true }).click();

    // Ошибка видна и в модалке, и в карточке позади неё (общий state).
    await expect(
      // Выполняем операцию: dialog.getByText("Ссылка должна начинаться с https://").
      dialog.getByText("Ссылка должна начинаться с https://")
      // Закрываем выражение или список аргументов.
    ).toBeVisible();
    // Модалка не закрывается: пользователь должен исправить ссылку.
    await expect(dialog).toBeVisible();

    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("подписка постороннего провайдера не добавляется", async.
  test("подписка постороннего провайдера не добавляется", async ({ page }) => {
    // Выполняем операцию: const { errors } = await bootstrap(page, { subscriptionPresent.
    const { errors } = await bootstrap(page, { subscriptionPresent: false });

    // Ожидаем завершение операции: await openVpn(page, false).
    await openVpn(page, false);

    // Ожидаем завершение операции: await page.
    await page
      // Выполняем операцию: .getByRole("button", { name: "Добавить подписку", exact: true.
      .getByRole("button", { name: "Добавить подписку", exact: true })
      // Выполняем операцию: .click().
      .click();

    // Объявляем переменную dialog .
    const dialog = page.getByRole("dialog");
    // Ожидаем завершение операции: await dialog.
    await dialog
      // Выполняем операцию: .getByRole("textbox", { name: "Ссылка или письмо" }).
      .getByRole("textbox", { name: "Ссылка или письмо" })
      // Выполняем операцию: .fill("https://sub.example.com/list").
      .fill("https://sub.example.com/list");
    // Ожидаем завершение операции: await dialog.getByRole("button", { name: "Добавить", exact: tr.
    await dialog.getByRole("button", { name: "Добавить", exact: true }).click();

    // Ошибка видна и в модалке, и в карточке позади неё (общий state).
    await expect(
      // Выполняем операцию: dialog.getByText("Подписка принимается только от Maxima VPS").
      dialog.getByText("Подписка принимается только от Maxima VPS")
      // Закрываем выражение или список аргументов.
    ).toBeVisible();
    // Ожидаем завершение операции: await expect(dialog).toBeVisible().
    await expect(dialog).toBeVisible();

    // Ожидаем завершение операции: await dialog.getByRole("button", { name: "Отмена" }).click().
    await dialog.getByRole("button", { name: "Отмена" }).click();
    // Ожидаем завершение операции: await expect(page.getByText("Подписки нет")).toBeVisible().
    await expect(page.getByText("Подписки нет")).toBeVisible();
    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("отмена модалки добавления не меняет состояние", async ({.
  test("отмена модалки добавления не меняет состояние", async ({ page }) => {
    // Выполняем операцию: const { errors } = await bootstrap(page, { subscriptionPresent.
    const { errors } = await bootstrap(page, { subscriptionPresent: false });

    // Ожидаем завершение операции: await openVpn(page, false).
    await openVpn(page, false);

    // Ожидаем завершение операции: await page.
    await page
      // Выполняем операцию: .getByRole("button", { name: "Добавить подписку", exact: true.
      .getByRole("button", { name: "Добавить подписку", exact: true })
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

    // Ожидаем завершение операции: await expect(page.getByText("Подписки нет")).toBeVisible().
    await expect(page.getByText("Подписки нет")).toBeVisible();
    // Выполняем операцию: expect(await invokeLog(page)).not.toContain("add_subscription".
    expect(await invokeLog(page)).not.toContain("add_subscription");

    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("удаление подписки возвращает карточку в исходное состоян.
  test("удаление подписки возвращает карточку в исходное состояние", async ({
    // Выполняем операцию: page.
    page,
    // Закрываем текущий блок.
  }) => {
    // Выполняем операцию: const { errors } = await bootstrap(page).
    const { errors } = await bootstrap(page);

    // Ожидаем завершение операции: await openVpn(page).
    await openVpn(page);

    // Ожидаем завершение операции: await page.getByRole("button", { name: "Убрать" }).click().
    await page.getByRole("button", { name: "Убрать" }).click();

    // Ожидаем завершение операции: await expect(page.getByText("Подписки нет")).toBeVisible().
    await expect(page.getByText("Подписки нет")).toBeVisible();
    // Ожидаем завершение операции: await expect(.
    await expect(
      // Выполняем операцию: page.getByRole("button", { name: "Подключить VPN" }).
      page.getByRole("button", { name: "Подключить VPN" })
      // Закрываем выражение или список аргументов.
    ).toBeDisabled();

    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("обновление подписки перечитывает данные без удаления", a.
  test("обновление подписки перечитывает данные без удаления", async ({
    // Выполняем операцию: page.
    page,
    // Закрываем текущий блок.
  }) => {
    // Кнопку «Обновить» убрали: привязанная подписка перечитывается
    // таймером раз в минуту. Управляем временем страницы, чтобы не ждать.
    await page.clock.install();

    // Выполняем операцию: const { errors } = await bootstrap(page).
    const { errors } = await bootstrap(page);

    // Ожидаем завершение операции: await openVpn(page).
    await openVpn(page);

    // Объявляем переменную refreshCalls .
    const refreshCalls = async (): Promise<number> =>
      (await invokeArgs(page, "refresh_subscription")).length;

    // До срабатывания таймера снимок уже загружен, но ещё не перечитывался.
    expect(await refreshCalls()).toBe(0);

    // Ожидаем завершение операции: await page.clock.fastForward(60_000).
    await page.clock.fastForward(60_000);

    // Ожидаем завершение операции: await expect.
    await expect
      .poll(refreshCalls, { message: "подписка не перечиталась по таймеру" })
      .toBeGreaterThan(0);

    // Карточка жива: обновление не убрало данные.
    await expect(page.getByText("Активна")).toBeVisible();
    // Ожидаем завершение операции: await expect(page.getByText("45.2 ГБ / 100.0 ГБ")).toBeVisible.
    await expect(page.getByText("45.2 ГБ / 100.0 ГБ")).toBeVisible();

    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("кнопка продления открывает модалку с тарифами", async ({.
  test("кнопка продления открывает модалку с тарифами", async ({ page }) => {
    // Выполняем операцию: const { errors } = await bootstrap(page).
    const { errors } = await bootstrap(page);

    // Ожидаем завершение операции: await openVpn(page).
    await openVpn(page);
    // Ожидаем завершение операции: await page.getByRole("button", { name: "Продлить подписку" })..
    await page.getByRole("button", { name: "Продлить подписку" }).click();

    // Объявляем переменную dialog .
    const dialog = page.getByRole("dialog");
    // Ожидаем завершение операции: await expect(dialog.getByText("Покупка VPN")).toBeVisible().
    await expect(dialog.getByText("Покупка VPN")).toBeVisible();
    // Ожидаем завершение операции: await expect(.
    await expect(
      // Выполняем операцию: dialog.getByText(.
      dialog.getByText(
        // Выполняем операцию: "Подключайте больше устройств и пользуйтесь VPN вместе с друзь.
        "Подключайте больше устройств и пользуйтесь VPN вместе с друзьями и близкими"
        // Закрываем выражение или список аргументов.
      )
      // Закрываем выражение или список аргументов.
    ).toBeVisible();

    // Четыре тарифа.
    await expect(dialog.getByText("1 месяц")).toBeVisible();
    // Ожидаем завершение операции: await expect(dialog.getByText("3 месяца")).toBeVisible().
    await expect(dialog.getByText("3 месяца")).toBeVisible();
    // Ожидаем завершение операции: await expect(dialog.getByText("6 месяцев")).toBeVisible().
    await expect(dialog.getByText("6 месяцев")).toBeVisible();
    // Ожидаем завершение операции: await expect(dialog.getByText("1 год")).toBeVisible().
    await expect(dialog.getByText("1 год")).toBeVisible();

    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("открытие модалки не трогает сеть и не открывает сайты",.
  test("открытие модалки не трогает сеть и не открывает сайты", async ({
    // Выполняем операцию: page.
    page,
    // Закрываем текущий блок.
  }) => {
    // Выполняем операцию: const { errors } = await bootstrap(page).
    const { errors } = await bootstrap(page);

    // Ожидаем завершение операции: await openVpn(page).
    await openVpn(page);
    // Ожидаем завершение операции: await page.getByRole("button", { name: "Продлить подписку" })..
    await page.getByRole("button", { name: "Продлить подписку" }).click();

    // Ожидаем завершение операции: await expect(page.getByRole("dialog")).toBeVisible().
    await expect(page.getByRole("dialog")).toBeVisible();

    // Объявляем переменную calls .
    const calls = await invokeLog(page);

    // Цены уже пришли с тарифами; платёж начинается только по кнопке.
    expect(calls).not.toContain("open_payment_window");
    // Выполняем операцию: expect(calls).not.toContain("open_external_url").
    expect(calls).not.toContain("open_external_url");

    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("число устройств меняет цену", async ({ page }) => {.
  test("число устройств меняет цену", async ({ page }) => {
    // Выполняем операцию: const { errors } = await bootstrap(page).
    const { errors } = await bootstrap(page);

    // Ожидаем завершение операции: await openVpn(page).
    await openVpn(page);
    // Ожидаем завершение операции: await page.getByRole("button", { name: "Продлить подписку" })..
    await page.getByRole("button", { name: "Продлить подписку" }).click();

    // Объявляем переменную dialog .
    const dialog = page.getByRole("dialog");

    // Ожидаем завершение операции: await dialog.
    await dialog
      // Выполняем операцию: .getByRole("slider", { name: "Сколько устройств охватывает под.
      .getByRole("slider", { name: "Сколько устройств охватывает подписка" })
      // Выполняем операцию: .press("ArrowRight").
      .press("ArrowRight");

    // Ожидаем завершение операции: await expect(dialog.getByText("Выбрано: 3")).toBeVisible().
    await expect(dialog.getByText("Выбрано: 3")).toBeVisible();
    // Ожидаем завершение операции: await expect(.
    await expect(
      // Выполняем операцию: dialog.getByRole("button", { name: "Оплатить 299 ₽" }).
      dialog.getByRole("button", { name: "Оплатить 299 ₽" })
      // Закрываем выражение или список аргументов.
    ).toBeDisabled();

    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("выбор тарифа меняет итоговую цену", async ({ page }) =>.
  test("выбор тарифа меняет итоговую цену", async ({ page }) => {
    // Выполняем операцию: const { errors } = await bootstrap(page).
    const { errors } = await bootstrap(page);

    // Ожидаем завершение операции: await openVpn(page).
    await openVpn(page);
    // Ожидаем завершение операции: await page.getByRole("button", { name: "Продлить подписку" })..
    await page.getByRole("button", { name: "Продлить подписку" }).click();

    // Объявляем переменную dialog .
    const dialog = page.getByRole("dialog");

    // Ожидаем завершение операции: await dialog.getByRole("button", { name: /3 месяца/ }).click().
    await dialog.getByRole("button", { name: /3 месяца/ }).click();
    // Ожидаем завершение операции: await expect(.
    await expect(
      // Выполняем операцию: dialog.getByRole("button", { name: "Оплатить 399 ₽" }).
      dialog.getByRole("button", { name: "Оплатить 399 ₽" })
      // Закрываем выражение или список аргументов.
    ).toBeDisabled();

    // Ожидаем завершение операции: await dialog.
    await dialog
      // Выполняем операцию: .getByRole("slider", { name: "Сколько устройств охватывает под.
      .getByRole("slider", { name: "Сколько устройств охватывает подписка" })
      // Выполняем операцию: .press("ArrowRight").
      .press("ArrowRight");
    // Ожидаем завершение операции: await dialog.getByRole("button", { name: /1 год/ }).click().
    await dialog.getByRole("button", { name: /1 год/ }).click();
    // Ожидаем завершение операции: await expect(.
    await expect(
      // Выполняем операцию: dialog.getByRole("button", { name: "Оплатить 1399 ₽" }).
      dialog.getByRole("button", { name: "Оплатить 1399 ₽" })
      // Закрываем выражение или список аргументов.
    ).toBeDisabled();

    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("согласие с условиями включает оплату", async ({ page }).
  test("согласие с условиями включает оплату", async ({ page }) => {
    // Выполняем операцию: const { errors } = await bootstrap(page).
    const { errors } = await bootstrap(page);

    // Ожидаем завершение операции: await openVpn(page).
    await openVpn(page);
    // Ожидаем завершение операции: await page.getByRole("button", { name: "Продлить подписку" })..
    await page.getByRole("button", { name: "Продлить подписку" }).click();

    // Объявляем переменную dialog .
    const dialog = page.getByRole("dialog");
    // Объявляем переменную pay .
    const pay = dialog.getByRole("button", { name: "Оплатить 199 ₽" });

    // Ожидаем завершение операции: await expect(pay).toBeDisabled().
    await expect(pay).toBeDisabled();

    // Ожидаем завершение операции: await dialog.
    await dialog
      // Выполняем операцию: .getByRole("textbox", { name: "Email для подписки" }).
      .getByRole("textbox", { name: "Email для подписки" })
      // Выполняем операцию: .fill("user@example.com").
      .fill("user@example.com");
    // Ожидаем завершение операции: await dialog.getByRole("checkbox").check().
    await dialog.getByRole("checkbox").check();
    // Ожидаем завершение операции: await expect(pay).toBeEnabled().
    await expect(pay).toBeEnabled();

    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("оплата создаёт свежий заказ и открывает его во встроенно.
  test("оплата создаёт свежий заказ и открывает его во встроенном окне", async ({
    // Выполняем операцию: page.
    page,
    // Закрываем текущий блок.
  }) => {
    // Выполняем операцию: const { errors } = await bootstrap(page).
    const { errors } = await bootstrap(page);

    // Ожидаем завершение операции: await openVpn(page).
    await openVpn(page);
    // Ожидаем завершение операции: await page.getByRole("button", { name: "Продлить подписку" })..
    await page.getByRole("button", { name: "Продлить подписку" }).click();

    // Объявляем переменную dialog .
    const dialog = page.getByRole("dialog");
    // Ожидаем завершение операции: await dialog.
    await dialog
      // Выполняем операцию: .getByRole("textbox", { name: "Email для подписки" }).
      .getByRole("textbox", { name: "Email для подписки" })
      // Выполняем операцию: .fill("user@example.com").
      .fill("user@example.com");
    // Ожидаем завершение операции: await dialog.getByRole("checkbox").check().
    await dialog.getByRole("checkbox").check();
    // Ожидаем завершение операции: await dialog.getByRole("button", { name: /3 месяца/ }).click().
    await dialog.getByRole("button", { name: /3 месяца/ }).click();
    // Ожидаем завершение операции: await dialog.getByRole("button", { name: "Оплатить 399 ₽" }).c.
    await dialog.getByRole("button", { name: "Оплатить 399 ₽" }).click();

    // Объявляем переменную opened .
    const opened = await invokeArgs(page, "open_payment_window");

    // Ссылка приходит из только что созданного заказа: вшитых
    // yoomoney-заказов больше нет, «Время истекло» исчезло.
    expect(opened.map((item) => item.url)).toContain(
      // Выполняем операцию: "https://maximacloud.online/pay/transactions/mock-3m-1".
      "https://maximacloud.online/pay/transactions/mock-3m-1"
      // Закрываем выражение или список аргументов.
    );

    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("кнопка покупки одна и только на странице VPN", async ({.
  test("кнопка покупки одна и только на странице VPN", async ({ page }) => {
    // Выполняем операцию: const { errors } = await bootstrap(page, { subscriptionPresent.
    const { errors } = await bootstrap(page, { subscriptionPresent: false });

    // Ожидаем завершение операции: await openVpn(page, false).
    await openVpn(page, false);

    // На карточке подписки ровно одна кнопка оплаты; кнопка сайта
    // провайдера рядом больше не живёт: оплата идёт через модалку.
    await expect(
      // Выполняем операцию: page.getByRole("button", { name: "Оплатить", exact: true }).
      page.getByRole("button", { name: "Оплатить", exact: true })
      // Закрываем выражение или список аргументов.
    ).toHaveCount(1);
    // Ожидаем завершение операции: await expect(.
    await expect(
      // Выполняем операцию: page.getByRole("button", { name: "Купить на Maxima VPS" }).
      page.getByRole("button", { name: "Купить на Maxima VPS" })
      // Закрываем выражение или список аргументов.
    ).toHaveCount(0);

    // Ожидаем завершение операции: await page.
    await page
      // Выполняем операцию: .getByRole("button", { name: "Добавить подписку", exact: true.
      .getByRole("button", { name: "Добавить подписку", exact: true })
      // Выполняем операцию: .click().
      .click();

    // Объявляем переменную dialog .
    const dialog = page.getByRole("dialog");

    // Ожидаем завершение операции: await expect(dialog).toBeVisible().
    await expect(dialog).toBeVisible();
    // Ожидаем завершение операции: await expect(dialog.getByRole("button", { name: /Купить/ })).t.
    await expect(dialog.getByRole("button", { name: /Купить/ })).toHaveCount(0);

    // Ожидаем завершение операции: await dialog.getByRole("button", { name: "Отмена" }).click().
    await dialog.getByRole("button", { name: "Отмена" }).click();
    // Ожидаем завершение операции: await expect(dialog).toBeHidden().
    await expect(dialog).toBeHidden();

    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("в модалке оплаты нет кнопки сайта провайдера", async ({.
  test("в модалке оплаты нет кнопки сайта провайдера", async ({ page }) => {
    // Выполняем операцию: const { errors } = await bootstrap(page).
    const { errors } = await bootstrap(page);

    // Ожидаем завершение операции: await openVpn(page).
    await openVpn(page);
    // Ожидаем завершение операции: await page.getByRole("button", { name: "Продлить подписку" })..
    await page.getByRole("button", { name: "Продлить подписку" }).click();

    // Объявляем переменную dialog .
    const dialog = page.getByRole("dialog");
    // Ожидаем завершение операции: await expect(dialog.getByText("Покупка VPN")).toBeVisible().
    await expect(dialog.getByText("Покупка VPN")).toBeVisible();

    // Единственная кнопка покупки живёт на карточке; в модалке оплаты
    // остаётся только чекаут внутренним окном.
    await expect(
      // Выполняем операцию: dialog.getByRole("button", { name: "Открыть сайт провайдера" }.
      dialog.getByRole("button", { name: "Открыть сайт провайдера" })
      // Закрываем выражение или список аргументов.
    ).toHaveCount(0);
    // Ожидаем завершение операции: await expect(dialog.getByRole("button", { name: /Оплатить/ })).
    await expect(dialog.getByRole("button", { name: /Оплатить/ })).toHaveCount(
      // Выполняем операцию: 1.
      1
      // Закрываем выражение или список аргументов.
    );

    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("ошибка сети при оплате показывается понятным текстом", a.
  test("ошибка сети при оплате показывается понятным текстом", async ({
    // Выполняем операцию: page.
    page,
    // Закрываем текущий блок.
  }) => {
    // Выполняем операцию: const { errors } = await bootstrap(page).
    const { errors } = await bootstrap(page);

    // Ожидаем завершение операции: await openVpn(page).
    await openVpn(page);
    // Ожидаем завершение операции: await failCommands(page, ["create_payment_order_command"]).
    await failCommands(page, ["create_payment_order_command"]);

    // Ожидаем завершение операции: await page.getByRole("button", { name: "Продлить подписку" })..
    await page.getByRole("button", { name: "Продлить подписку" }).click();

    // Объявляем переменную dialog .
    const dialog = page.getByRole("dialog");
    // Ожидаем завершение операции: await dialog.
    await dialog
      // Выполняем операцию: .getByRole("textbox", { name: "Email для подписки" }).
      .getByRole("textbox", { name: "Email для подписки" })
      // Выполняем операцию: .fill("user@example.com").
      .fill("user@example.com");
    // Ожидаем завершение операции: await dialog.getByRole("checkbox").check().
    await dialog.getByRole("checkbox").check();
    // Ожидаем завершение операции: await dialog.getByRole("button", { name: "Оплатить 199 ₽" }).c.
    await dialog.getByRole("button", { name: "Оплатить 199 ₽" }).click();

    // Ожидаем завершение операции: await expect(dialog.getByText("Нет подключения к интернету"))..
    await expect(dialog.getByText("Нет подключения к интернету")).toBeVisible();

    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("закрытие модалки оплаты сохраняет подписку и соединение".
  test("закрытие модалки оплаты сохраняет подписку и соединение", async ({
    // Выполняем операцию: page.
    page,
    // Закрываем текущий блок.
  }) => {
    // Выполняем операцию: const { errors } = await bootstrap(page).
    const { errors } = await bootstrap(page);

    // Ожидаем завершение операции: await openVpn(page).
    await openVpn(page);

    // Ожидаем завершение операции: await page.getByRole("button", { name: "Продлить подписку" })..
    await page.getByRole("button", { name: "Продлить подписку" }).click();

    // Объявляем переменную dialog .
    const dialog = page.getByRole("dialog");
    // Ожидаем завершение операции: await expect(dialog.getByText("Покупка VPN")).toBeVisible().
    await expect(dialog.getByText("Покупка VPN")).toBeVisible();

    // Ожидаем завершение операции: await page.keyboard.press("Escape").
    await page.keyboard.press("Escape");
    // Ожидаем завершение операции: await expect(dialog).toBeHidden().
    await expect(dialog).toBeHidden();

    // Ожидаем завершение операции: await expect(page.getByText("Моя подписка")).toBeVisible().
    await expect(page.getByText("Моя подписка")).toBeVisible();
    // Ожидаем завершение операции: await expect(page.getByText("45.2 ГБ / 100.0 ГБ")).toBeVisible.
    await expect(page.getByText("45.2 ГБ / 100.0 ГБ")).toBeVisible();

    // Ожидаем завершение операции: await page.getByRole("button", { name: "Подключить VPN" }).cli.
    await page.getByRole("button", { name: "Подключить VPN" }).click();
    // Ожидаем завершение операции: await expect(.
    await expect(
      // Выполняем операцию: page.getByText("Подключено: Alpha (24 ms)").first().
      page.getByText("Подключено: Alpha (24 ms)").first()
      // Закрываем выражение или список аргументов.
    ).toBeVisible();

    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("в интерфейсе нет названий сторонних сервисов", async ({.
  test("в интерфейсе нет названий сторонних сервисов", async ({ page }) => {
    // Выполняем операцию: const { errors } = await bootstrap(page).
    const { errors } = await bootstrap(page);

    // Ожидаем завершение операции: await openVpn(page).
    await openVpn(page);
    // Ожидаем завершение операции: await page.getByRole("button", { name: "Продлить подписку" })..
    await page.getByRole("button", { name: "Продлить подписку" }).click();

    // Ожидаем завершение операции: await expect(page.getByRole("dialog")).toBeVisible().
    await expect(page.getByRole("dialog")).toBeVisible();

    // Объявляем переменную body .
    const body = await page.locator("body").innerText();

    // Выполняем операцию: expect(body.toLowerCase()).not.toContain("maxima").
    expect(body.toLowerCase()).not.toContain("maxima");
    // Выполняем операцию: expect(body.toLowerCase()).not.toContain("vps").
    expect(body.toLowerCase()).not.toContain("vps");

    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });
  // Закрываем текущий блок.
});
