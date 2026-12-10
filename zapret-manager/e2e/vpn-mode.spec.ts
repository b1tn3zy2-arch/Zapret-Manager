import { expect, test } from "@playwright/test";
// Импортируем зависимости из модуля @playwright/test.
import type { Page } from "@playwright/test";

// Импортируем зависимости из модуля ./helpers.
import { bootstrap, modeSwitcher } from "./helpers";

// Объявляем функцию openVpn.
async function openVpn(page: Page): Promise<void> {
  // Ожидаем завершение операции: await page.goto("/").
  await page.goto("/");
  // Ожидаем завершение операции: await modeSwitcher(page).
  await modeSwitcher(page)
    // Выполняем операцию: .getByRole("radio", { name: "Переключить на VPN" }).
    .getByRole("radio", { name: "Переключить на VPN" })
    // Выполняем операцию: .click().
    .click();
  // Ожидаем завершение операции: await expect(page.getByText("Умное подключение")).toBeVisible(.
  await expect(page.getByText("Умное подключение")).toBeVisible();
  // Закрываем текущий блок.
}

// Выполняем операцию: test.describe("Режим VPN", () => {.
test.describe("Режим VPN", () => {
  // Список серверов прошлой сборки приложение больше не хранит:
  // подписка всегда скачивается заново. Старые записи в хранилище
  // не должны ломать интерфейс.
  test("переживает список, сохранённый прошлой сборкой", async ({ page }) => {
    // Ожидаем завершение операции: await page.addInitScript(() => {.
    await page.addInitScript(() => {
      // Выполняем операцию: window.localStorage.setItem(.
      window.localStorage.setItem(
        // Выполняем операцию: "zapret-manager:vpn-core".
        "zapret-manager:vpn-core",
        // Выполняем операцию: JSON.stringify({.
        JSON.stringify({
          // Обрабатываем конструкцию: state: {.
          state: {
            // Обрабатываем конструкцию: subscriptionUrl: "https://sub.example.com/list".
            subscriptionUrl: "https://sub.example.com/list",
            // Обрабатываем конструкцию: servers: [.
            servers: [
              // Выводим текстовое содержимое в JSX.
              {
                // Обрабатываем конструкцию: id: "srv_legacy".
                id: "srv_legacy",
                // Обрабатываем конструкцию: name: "Старый сервер".
                name: "Старый сервер",
                // Обрабатываем конструкцию: protocol: "vless".
                protocol: "vless",
                // Обрабатываем конструкцию: host: "legacy.example.com".
                host: "legacy.example.com",
                // Обрабатываем конструкцию: port: 443.
                port: 443,
                // Обрабатываем конструкцию: link: "vless://uuid@legacy.example.com:443#Legacy".
                link: "vless://uuid@legacy.example.com:443#Legacy",
                // Закрываем текущий блок.
              },
              // Закрываем массив или коллекцию.
            ],
            // Обрабатываем конструкцию: activeServerId: "srv_legacy".
            activeServerId: "srv_legacy",
            // Закрываем текущий блок.
          },
          // Обрабатываем конструкцию: version: 1.
          version: 1,
          // Закрываем текущий блок.
        })
        // Закрываем выражение или список аргументов.
      );
      // Закрываем текущий блок.
    });

    // Выполняем операцию: const { errors } = await bootstrap(page).
    const { errors } = await bootstrap(page);
    // Ожидаем завершение операции: await openVpn(page).
    await openVpn(page);

    // Ожидаем завершение операции: await expect(page.getByText("Умное подключение")).toBeVisible(.
    await expect(page.getByText("Умное подключение")).toBeVisible();
    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("подключается одной кнопкой к самому быстрому серверу", a.
  test("подключается одной кнопкой к самому быстрому серверу", async ({
    // Выполняем операцию: page.
    page,
    // Закрываем текущий блок.
  }) => {
    // Выполняем операцию: const { errors } = await bootstrap(page).
    const { errors } = await bootstrap(page);
    // Ожидаем завершение операции: await openVpn(page).
    await openVpn(page);

    // Списка серверов в интерфейсе нет: приложение само скачивает
    // подписку и выбирает самый быстрый узел.
    await expect(page.getByText("Нет VPN-конфигов")).toHaveCount(0);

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

  // Выполняем операцию: test("показывает панель подключения сверху и убирает нижний по.
  test("показывает панель подключения сверху и убирает нижний подвал", async ({
    // Выполняем операцию: page.
    page,
    // Закрываем текущий блок.
  }) => {
    // Выполняем операцию: const { errors } = await bootstrap(page).
    const { errors } = await bootstrap(page);
    // Ожидаем завершение операции: await openVpn(page).
    await openVpn(page);

    // Ожидаем завершение операции: await expect(page.getByText("Время работы")).toHaveCount(0).
    await expect(page.getByText("Время работы")).toHaveCount(0);

    // Ожидаем завершение операции: await page.getByRole("button", { name: "Подключить VPN" }).cli.
    await page.getByRole("button", { name: "Подключить VPN" }).click();

    // панель появляется сверху со временем работы и скоростями
    await expect(page.getByText("Время работы")).toBeVisible();
    // Ожидаем завершение операции: await expect(.
    await expect(
      // Выполняем операцию: page.getByText("Alpha", { exact: true }).first().
      page.getByText("Alpha", { exact: true }).first()
      // Закрываем выражение или список аргументов.
    ).toBeVisible();

    // нижний подвал с PID и портами убран
    await expect(page.getByText(/^PID:/)).toHaveCount(0);
    // Ожидаем завершение операции: await expect(page.getByText(/SOCKS:/)).toHaveCount(0).
    await expect(page.getByText(/SOCKS:/)).toHaveCount(0);

    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("убирает настройки VPN с главной страницы", async ({ page.
  test("убирает настройки VPN с главной страницы", async ({ page }) => {
    // Выполняем операцию: const { errors } = await bootstrap(page).
    const { errors } = await bootstrap(page);
    // Ожидаем завершение операции: await openVpn(page).
    await openVpn(page);

    // панель настроек переехала в раздел «Настройки → VPN»
    await expect(page.getByText("Проверка соединения")).toHaveCount(0);
    // Ожидаем завершение операции: await expect(page.getByText("Kill Switch")).toHaveCount(0).
    await expect(page.getByText("Kill Switch")).toHaveCount(0);
    // Ожидаем завершение операции: await expect(page.getByText("Держать соединение активным")).to.
    await expect(page.getByText("Держать соединение активным")).toHaveCount(0);

    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });

  // Выполняем операцию: test("настройка VPN включает и выключает подключение", async (.
  test("настройка VPN включает и выключает подключение", async ({ page }) => {
    // Выполняем операцию: const { errors } = await bootstrap(page).
    const { errors } = await bootstrap(page);
    // Ожидаем завершение операции: await openVpn(page).
    await openVpn(page);

    // Ожидаем завершение операции: await page.getByRole("button", { name: "Настройки" }).click().
    await page.getByRole("button", { name: "Настройки" }).click();
    // Ожидаем завершение операции: await page.
    await page
      // Выполняем операцию: .getByRole("button", { name: "VPN", exact: true }).
      .getByRole("button", { name: "VPN", exact: true })
      // Выполняем операцию: .first().
      .first()
      // Выполняем операцию: .click().
      .click();

    // Объявляем переменную toggle .
    const toggle = page.getByRole("switch", { name: "VPN включён" });
    // Ожидаем завершение операции: await expect(toggle).toBeChecked().
    await expect(toggle).toBeChecked();

    // Ожидаем завершение операции: await toggle.click().
    await toggle.click();
    // Ожидаем завершение операции: await expect(toggle).not.toBeChecked().
    await expect(toggle).not.toBeChecked();

    // переключатель режима живёт на главной, а не в настройках
    await page.getByRole("button", { name: "Главная" }).click();
    // Ожидаем завершение операции: await modeSwitcher(page).
    await modeSwitcher(page)
      // Выполняем операцию: .getByRole("radio", { name: "Переключить на VPN" }).
      .getByRole("radio", { name: "Переключить на VPN" })
      // Выполняем операцию: .click().
      .click();
    // Ожидаем завершение операции: await expect(page.getByText("VPN выключен в настройках")).toBe.
    await expect(page.getByText("VPN выключен в настройках")).toBeVisible();

    // Выполняем операцию: expect(errors).toEqual([]).
    expect(errors).toEqual([]);
    // Закрываем текущий блок.
  });
  // Закрываем текущий блок.
});
