import { expect, test } from "@playwright/test";

// Импортируем зависимости из модуля ./mock-tauri.
import { mockTauri } from "./mock-tauri";

// Выполняем операцию: test.describe("Карточки стратегий: запуск с обратной стороны",.
test.describe("Карточки стратегий: запуск с обратной стороны", () => {
  // Выполняем операцию: test("кнопка Запустить на карте запускает стратегию и пишет ло.
  test("кнопка Запустить на карте запускает стратегию и пишет лог", async ({
    // Выполняем операцию: page.
    page,
    // Закрываем текущий блок.
  }) => {
    // Ожидаем завершение операции: await mockTauri(page).
    await mockTauri(page);
    // Ожидаем завершение операции: await page.goto("/").
    await page.goto("/");
    // Ожидаем завершение операции: await page.
    await page
      // Выполняем операцию: .getByRole("navigation", { name: "Основная навигация" }).
      .getByRole("navigation", { name: "Основная навигация" })
      // Выполняем операцию: .getByRole("button", { name: "Стратегии", exact: true }).
      .getByRole("button", { name: "Стратегии", exact: true })
      // Выполняем операцию: .click().
      .click();
    // Ожидаем завершение операции: await expect(.
    await expect(
      // Выполняем операцию: page.getByRole("heading", { name: "Стратегии" }).
      page.getByRole("heading", { name: "Стратегии" })
      // Закрываем выражение или список аргументов.
    ).toBeVisible();

    // Объявляем переменную firstCard .
    const firstCard = page.locator(".strategy-card").first();

    // Кнопка «подробнее» открывает карту: запуск живут на обратной
    // стороне, лицевая остаётся описанием.
    await firstCard
      // Выполняем операцию: .getByRole("button", { name: /^Подробнее о стратегии/ }).
      .getByRole("button", { name: /^Подробнее о стратегии/ })
      // Выполняем операцию: .first().
      .first()
      // Выполняем операцию: .click().
      .click();

    // Ожидаем завершение операции: await firstCard.
    await firstCard
      // Выполняем операцию: .getByRole("button", { name: "Запустить", exact: true }).
      .getByRole("button", { name: "Запустить", exact: true })
      // Выполняем операцию: .click().
      .click();

    // Состояние запуска окон на лицевой стороне: оверлей с кнопкой
    // остановки рисуется поверх картинки.
    await expect(firstCard).toHaveAttribute("data-running", "true");
    // Ожидаем завершение операции: await expect(.
    await expect(
      // Выполняем операцию: firstCard.getByRole("button", { name: "Остановить стратегию" }.
      firstCard.getByRole("button", { name: "Остановить стратегию" })
      // Закрываем выражение или список аргументов.
    ).toBeVisible();

    // Ожидаем завершение операции: await page.
    await page
      // Выполняем операцию: .getByRole("navigation", { name: "Основная навигация" }).
      .getByRole("navigation", { name: "Основная навигация" })
      // Выполняем операцию: .getByRole("button", { name: "Логи", exact: true }).
      .getByRole("button", { name: "Логи", exact: true })
      // Выполняем операцию: .click().
      .click();
    // Скрытые копии строки лога с других страниц не должны попадать в проверку.
    await expect(
      page.getByText(/Запуск стратегии/).filter({ visible: true }).first()
    ).toBeVisible();
    // Закрываем текущий блок.
  });
  // Закрываем текущий блок.
});
