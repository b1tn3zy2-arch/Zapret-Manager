import { expect, test } from "@playwright/test";
// Импортируем зависимости из модуля @playwright/test.
import type { Page } from "@playwright/test";

// Выполняем операцию: import { .
import {
  // Подключаем именованный импорт GREETING.
  GREETING,
  // Подключаем именованный импорт bootstrap.
  bootstrap,
  // Подключаем именованный импорт modeSwitcher.
  modeSwitcher,
  // Подключаем именованный импорт settingsNav.
  settingsNav,
  // Подключаем именованный импорт waitForAnimationsSettled.
  waitForAnimationsSettled,
  // Подключаем именованный импорт sidebar.
  sidebar,
  // Закрываем текущий блок.
} from "./helpers";

// Выполняем операцию: type Failures = string[] | Record<string, string>.
type Failures = string[] | Record<string, string>;

// Объявляем функцию setFailures.
async function setFailures(page: Page, failures: Failures): Promise<void> {
  // Ожидаем завершение операции: await page.evaluate((value) => {.
  await page.evaluate((value) => {
    // Выполняем операцию: (.
    // Закрываем выражение или список аргументов.
    // Выполняем операцию: window as unknown as { __MOCK_FAIL_COMMANDS__?: Failures }.
    // Закрываем выражение или список аргументов.
    // Выполняем операцию: window as unknown as { __MOCK_FAIL_COMMANDS__?: Failures }.
    // Закрываем выражение или список аргументов.
    // Выполняем операцию: window as unknown as { __MOCK_FAIL_COMMANDS__?: Failures }.
    // Закрываем выражение или список аргументов.
    // Выполняем операцию: window as unknown as { __MOCK_FAIL_COMMANDS__?: Failures }.
    // Выполняем операцию: window as unknown as { __MOCK_FAIL_COMMANDS__?: Failures }.
    // Выполняем операцию: window as unknown as { __MOCK_FAIL_COMMANDS__?: Failures }.
    // Выполняем операцию: window as unknown as { __MOCK_FAIL_COMMANDS__?: Failures }.
    // Выполняем операцию: window as unknown as { __MOCK_FAIL_COMMANDS__?: Failures }.
    (
      window as unknown as { __MOCK_FAIL_COMMANDS__?: Failures }
    ) // Выполняем операцию: window as unknown as { __MOCK_FAIL_COMMANDS__?: Failures }.
    .__MOCK_FAIL_COMMANDS__ = value; // Закрываем выражение или список аргументов.
    // Закрываем текущий блок.
  }, failures);
  // Закрываем текущий блок.
}

/** Снимок журнала вызовов mock-моста. */
async function invocations(page: Page, command: string): Promise<number> {
  // Возвращаем результат: page.evaluate((name) => {.
  return page.evaluate((name) => {
    // Объявляем переменную log .
    const log =
      // Выполняем операцию: .__MOCK_INVOKE_LOG__ as { command: string }[].
      (window as unknown as Record<string, unknown>).__MOCK_INVOKE_LOG__ as {
        // Обрабатываем конструкцию: command: string.
        command: string;
        // Закрываем текущий блок.
      }[];

    // Возвращаем результат: (log ?? []).filter((item) => item.command === name).length.
    return (log ?? []).filter((item) => item.command === name).length;
    // Закрываем текущий блок.
  }, command);
  // Закрываем текущий блок.
}

// Объявляем функцию openVpn.
async function openVpn(page: Page, idle = true): Promise<void> {
  // Ожидаем завершение операции: await page.goto("/").
  await page.goto("/");
  // Ожидаем завершение операции: await modeSwitcher(page).
  await modeSwitcher(page)
    // Выполняем операцию: .getByRole("radio", { name: "Переключить на VPN" }).
    .getByRole("radio", { name: "Переключить на VPN" })
    // Выполняем операцию: .click().
    .click();

  // Подпись кнопки зависит от состояния подписки: в обычном
  // состоянии — «Умное подключение», без подписки (или при сбое
  // чтения) — честное объяснение.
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

// Выполняем операцию: test.describe("Zero bugs: сквозной проход", () => {.
test.describe("Zero bugs: сквозной проход", () => {
  // Выполняем операцию: test("все разделы, настройки и модалки без ошибок и предупрежд.
  test("все разделы, настройки и модалки без ошибок и предупреждений", async ({
    // Выполняем операцию: page.
    page,
    // Закрываем текущий блок.
  }) => {
    // Объявляем переменную warnings .
    const warnings: string[] = [];

    // Выполняем операцию: const { errors } = await bootstrap(page).
    const { errors } = await bootstrap(page);

    // Выполняем операцию: page.on("console", (message) => {.
    page.on("console", (message) => {
      // Проверяем условие: if (message.type() === "warning") {.
      if (message.type() === "warning") {
        // Выполняем операцию: warnings.push(message.text()).
        warnings.push(message.text());
        // Закрываем текущий блок.
      }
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

    // Объявляем переменную sections .
    const sections = [
      // Выводим текстовое содержимое в JSX.
      { name: "Стратегии", heading: /Стратегии/i },
      // Выводим текстовое содержимое в JSX.
      { name: "Игры", heading: /^Игры$/ },
      // Выводим текстовое содержимое в JSX.
      { name: "Монитор", heading: /Монитор/i },
      // Выводим текстовое содержимое в JSX.
      { name: "Логи", heading: /Логи/i },
      // Выводим текстовое содержимое в JSX.
      { name: "Настройки", heading: /Настройки/i },
      // Выводим текстовое содержимое в JSX.
      { name: "О приложении", heading: /^Zapret$/ },
      // Выводим текстовое содержимое в JSX.
      { name: "Главная", heading: GREETING },
      // Закрываем массив или коллекцию.
    ] as const;

    // Обрабатываем конструкцию: for (const section of sections) {.
    for (const section of sections) {
      // Ожидаем завершение операции: await sidebar(page, section.name).click().
      await sidebar(page, section.name).click();
      // Ожидаем завершение операции: await expect(.
      await expect(
        // Выполняем операцию: page.getByRole("heading", { name: section.heading }).first().
        page.getByRole("heading", { name: section.heading }).first()
        // Закрываем выражение или список аргументов.
      ).toBeVisible();
      // Ожидаем завершение операции: await waitForAnimationsSettled(page).
      await waitForAnimationsSettled(page);
      // Закрываем текущий блок.
    }

    // Все вкладки настроек: каждая монтируется и не пишет в консоль.
    await sidebar(page, "Настройки").click();

    // Обрабатываем конструкцию: for (const tab of [.
    for (const tab of [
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
        // Выполняем операцию: .getByRole("button", { name: tab, exact: true }).
        .getByRole("button", { name: tab, exact: true })
        // Выполняем операцию: .click().
        .click();
      // Ожидаем завершение операции: await waitForAnimationsSettled(page).
      await waitForAnimationsSettled(page);
      // Закрываем текущий блок.
    }

    // Модалки оплаты и сброса трафика.
    await sidebar(page, "Главная").click();
    // Ожидаем завершение операции: await modeSwitcher(page).
    await modeSwitcher(page)
      // Выполняем операцию: .getByRole("radio", { name: "Переключить на VPN" }).
      .getByRole("radio", { name: "Переключить на VPN" })
      // Выполняем операцию: .click().
      .click();
    // Ожидаем завершение операции: await expect(page.getByText("Умное подключение")).toBeVisible(.
    await expect(page.getByText("Умное подключение")).toBeVisible();

    // Ожидаем завершение операции: await page.getByRole("button", { name: "Продлить подписку" })..
    await page.getByRole("button", { name: "Продлить подписку" }).click();
    // Ожидаем завершение операции: await expect(.
    await expect(
      // Выполняем операцию: page.getByRole("dialog").getByText("Покупка VPN").
      page.getByRole("dialog").getByText("Покупка VPN")
      // Закрываем выражение или список аргументов.
    ).toBeVisible();
    // Ожидаем завершение операции: await page.keyboard.press("Escape").
    await page.keyboard.press("Escape");
    // Ожидаем завершение операции: await expect(page.getByRole("dialog")).toBeHidden().
    await expect(page.getByRole("dialog")).toBeHidden();

    // Модалки игр: ручное добавление и папки.
    await sidebar(page, "Игры").click();
    // Ожидаем завершение операции: await page.getByRole("button", { name: "Добавить игру" }).firs.
    await page.getByRole("button", { name: "Добавить игру" }).first().click();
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

    // Ожидаем завершение операции: await page.getByRole("button", { name: "Добавить папку" }).cli.
    await page.getByRole("button", { name: "Добавить папку" }).click();
    // Ожидаем завершение операции: await expect(.
    await expect(
      // Выполняем операцию: page.getByRole("dialog").getByText("Папки с играми").
      page.getByRole("dialog").getByText("Папки с играми")
      // Закрываем выражение или список аргументов.
    ).toBeVisible();
    // Ожидаем завершение операции: await page.keyboard.press("Escape").
    await page.keyboard.press("Escape");
    // Ожидаем завершение операции: await expect(page.getByRole("dialog")).toBeHidden().
    await expect(page.getByRole("dialog")).toBeHidden();

    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Выполняем операцию: expect(warnings).toEqual([]).
    expect(warnings).toEqual([]);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("сбой сканирования игр показывает причину и лечится повто.
  test("сбой сканирования игр показывает причину и лечится повтором", async ({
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

    // Ожидаем завершение операции: await setFailures(page, ["scan_installed_games"]).
    await setFailures(page, ["scan_installed_games"]);
    // Ожидаем завершение операции: await page.getByRole("button", { name: "Пересканировать" }).cl.
    await page.getByRole("button", { name: "Пересканировать" }).click();

    // Объявляем переменную alert .
    const alert = page.getByRole("alert");

    // Ожидаем завершение операции: await expect(alert).toContainText("Нет подключения к интернету.
    await expect(alert).toContainText("Нет подключения к интернету");

    // Ожидаем завершение операции: await setFailures(page, []).
    await setFailures(page, []);
    // Ожидаем завершение операции: await alert.getByRole("button", { name: "Повторить" }).click().
    await alert.getByRole("button", { name: "Повторить" }).click();

    // Ожидаем завершение операции: await expect(page.getByRole("alert")).toHaveCount(0).
    await expect(page.getByRole("alert")).toHaveCount(0);
    // Ожидаем завершение операции: await expect(page.getByText("Portal 2")).toBeVisible().
    await expect(page.getByText("Portal 2")).toBeVisible();

    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("сбой сканирования стратегий показывает причину и лечится.
  test("сбой сканирования стратегий показывает причину и лечится повтором", async ({
    // Выполняем операцию: page.
    page,
    // Закрываем текущий блок.
  }) => {
    // Выполняем операцию: const { errors } = await bootstrap(page).
    const { errors } = await bootstrap(page);

    // Ожидаем завершение операции: await page.goto("/").
    await page.goto("/");
    // Ожидаем завершение операции: await sidebar(page, "Стратегии").click().
    await sidebar(page, "Стратегии").click();
    // Ожидаем завершение операции: await expect(page.getByText("Discord + YouTube").first()).toBe.
    await expect(page.getByText("Discord + YouTube").first()).toBeVisible();

    // Ожидаем завершение операции: await setFailures(page, ["scan_strategies"]).
    await setFailures(page, ["scan_strategies"]);
    // Ожидаем завершение операции: await page.getByRole("button", { name: "Обновить", exact: true.
    await page.getByRole("button", { name: "Обновить", exact: true }).click();

    // Объявляем переменную alert .
    const alert = page.getByRole("alert");

    // Ожидаем завершение операции: await expect(alert).toContainText("Нет подключения к интернету.
    await expect(alert).toContainText("Нет подключения к интернету");

    // Ожидаем завершение операции: await setFailures(page, []).
    await setFailures(page, []);
    // Ожидаем завершение операции: await alert.getByRole("button", { name: "Повторить" }).click().
    await alert.getByRole("button", { name: "Повторить" }).click();

    // Ожидаем завершение операции: await expect(page.getByRole("alert")).toHaveCount(0).
    await expect(page.getByRole("alert")).toHaveCount(0);
    // Ожидаем завершение операции: await expect(page.getByText("Discord + YouTube").first()).toBe.
    await expect(page.getByText("Discord + YouTube").first()).toBeVisible();

    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("без интернета подписка показывает ошибку, приложение раб.
  test("без интернета подписка показывает ошибку, приложение работает", async ({
    // Выполняем операцию: page.
    page,
    // Закрываем текущий блок.
  }) => {
    // Выполняем операцию: const { errors } = await bootstrap(page).
    const { errors } = await bootstrap(page);

    // Ожидаем завершение операции: await page.addInitScript(() => {.
    await page.addInitScript(() => {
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
      .__MOCK_FAIL_COMMANDS__ = ["get_subscription", "fetch_tariff_matrix"]; // Закрываем выражение или список аргументов.
      // Закрываем текущий блок.
    });

    // Ожидаем завершение операции: await openVpn(page, false).
    await openVpn(page, false);

    // Ожидаем завершение операции: await expect(page.getByText("Нет подключения к интернету")).to.
    await expect(page.getByText("Нет подключения к интернету")).toBeVisible();

    // Интерфейс жив: режимы переключаются, ошибка не роняет страницу.
    await modeSwitcher(page)
      // Выполняем операцию: .getByRole("radio", { name: "Переключить на обход" }).
      .getByRole("radio", { name: "Переключить на обход" })
      // Выполняем операцию: .click().
      .click();
    // Ожидаем завершение операции: await expect(page.getByText("Пинг до сервисов").first()).toBeV.
    await expect(page.getByText("Пинг до сервисов").first()).toBeVisible();

    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("удалённое ядро Xray показывает настоящую причину сбоя",.
  test("удалённое ядро Xray показывает настоящую причину сбоя", async ({
    // Выполняем операцию: page.
    page,
    // Закрываем текущий блок.
  }) => {
    // Выполняем операцию: const { errors } = await bootstrap(page).
    const { errors } = await bootstrap(page);

    // Ожидаем завершение операции: await openVpn(page).
    await openVpn(page);

    // Ожидаем завершение операции: await setFailures(page, {.
    await setFailures(page, {
      // Обрабатываем конструкцию: auto_connect_vpn:.
      auto_connect_vpn:
        // Выполняем операцию: "Ядро Xray не установлено. Установите его в настройках.".
        "Ядро Xray не установлено. Установите его в настройках.",
      // Закрываем текущий блок.
    });

    // Ожидаем завершение операции: await page.getByRole("button", { name: "Подключить VPN" }).cli.
    await page.getByRole("button", { name: "Подключить VPN" }).click();

    // exact: строка неудачи добавляется и в «Recent logs» на главной,
    // где она идёт в составе «Серверы не отвечают, …: Ядро Xray …».
    await expect(
      // Выполняем операцию: page.getByText("Ядро Xray не установлено. Установите его в нас.
      page.getByText("Ядро Xray не установлено. Установите его в настройках.", {
        // Обрабатываем конструкцию: exact: true.
        exact: true,
        // Закрываем текущий блок.
      })
      // Закрываем выражение или список аргументов.
    ).toBeVisible();
    // Ожидаем завершение операции: await expect(page.getByText("Нет доступных серверов")).toHaveC.
    await expect(page.getByText("Нет доступных серверов")).toHaveCount(0);

    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("невалидный путь к игре не роняет приложение", async ({ p.
  test("невалидный путь к игре не роняет приложение", async ({ page }) => {
    // Выполняем операцию: const { errors } = await bootstrap(page).
    const { errors } = await bootstrap(page);

    // Ожидаем завершение операции: await page.goto("/").
    await page.goto("/");
    // Ожидаем завершение операции: await sidebar(page, "Игры").click().
    await sidebar(page, "Игры").click();
    // Ожидаем завершение операции: await page.getByRole("button", { name: "Добавить игру" }).firs.
    await page.getByRole("button", { name: "Добавить игру" }).first().click();

    // Объявляем переменную dialog .
    const dialog = page.getByRole("dialog");

    // Ожидаем завершение операции: await dialog.getByLabel("Название").fill("Broken Game").
    await dialog.getByLabel("Название").fill("Broken Game");
    // Ожидаем завершение операции: await dialog.getByLabel("Путь к .exe").fill("C:\\missing\\game.
    await dialog.getByLabel("Путь к .exe").fill("C:\\missing\\game.exe");
    // Ожидаем завершение операции: await dialog.getByRole("button", { name: "Добавить" }).click().
    await dialog.getByRole("button", { name: "Добавить" }).click();
    // Ожидаем завершение операции: await expect(dialog).toBeHidden().
    await expect(dialog).toBeHidden();

    // Объявляем переменную card .
    const card = page
      // Выполняем операцию: .locator("[data-game-id]").
      .locator("[data-game-id]")
      // Выполняем операцию: .filter({ hasText: "Broken Game" }).
      .filter({ hasText: "Broken Game" });

    // Ожидаем завершение операции: await expect(card).toBeVisible().
    await expect(card).toBeVisible();
    // Ожидаем завершение операции: await card.hover().
    await card.hover();
    // Ожидаем завершение операции: await card.getByRole("button", { name: "Запустить игру" }).cli.
    await card.getByRole("button", { name: "Запустить игру" }).click();

    // первый запуск: выбор способа запуска, затем неудачный старт exe
    await expect(page.getByText("Как запустить игру?")).toBeVisible();
    // Ожидаем завершение операции: await page.getByRole("button", { name: "Без обхода" }).click().
    await page.getByRole("button", { name: "Без обхода" }).click();

    // Ожидаем завершение операции: await expect(page.getByText("Не удалось запустить игру")).toBe.
    await expect(page.getByText("Не удалось запустить игру")).toBeVisible();

    // Страница и остальные игры на месте.
    await expect(page.getByRole("heading", { name: "Игры" })).toBeVisible();
    // Ожидаем завершение операции: await expect(page.getByText("Portal 2")).toBeVisible().
    await expect(page.getByText("Portal 2")).toBeVisible();

    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("модалка оплаты циклится без утечек и следа оплаты", asyn.
  test("модалка оплаты циклится без утечек и следа оплаты", async ({
    // Выполняем операцию: page.
    page,
    // Закрываем текущий блок.
  }) => {
    // Выполняем операцию: const { errors } = await bootstrap(page).
    const { errors } = await bootstrap(page);

    // Ожидаем завершение операции: await openVpn(page).
    await openVpn(page);

    // Двадцать циклов открытия/закрытия не должны копить таймеры.
    for (let index = 0; index < 20; index += 1) {
      // Ожидаем завершение операции: await page.getByRole("button", { name: "Продлить подписку" })..
      await page.getByRole("button", { name: "Продлить подписку" }).click();
      // Ожидаем завершение операции: await expect(.
      await expect(
        // Выполняем операцию: page.getByRole("dialog").getByText("Покупка VPN").
        page.getByRole("dialog").getByText("Покупка VPN")
        // Закрываем выражение или список аргументов.
      ).toBeVisible();
      // Ожидаем завершение операции: await page.keyboard.press("Escape").
      await page.keyboard.press("Escape");
      // Ожидаем завершение операции: await expect(page.getByRole("dialog")).toBeHidden().
      await expect(page.getByRole("dialog")).toBeHidden();
      // Закрываем текущий блок.
    }

    // Один лишь цикл модалки не оплачивает и не открывает сайты:
    // платёж начинается только по явному «Продлить подписку».
    expect(await invocations(page, "open_payment_window")).toBe(0);

    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });
  // Закрываем текущий блок.
});
