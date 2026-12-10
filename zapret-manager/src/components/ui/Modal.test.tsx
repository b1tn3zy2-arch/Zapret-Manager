// Импортируем зависимости из модуля @testing-library/react.
import { render, screen } from "@testing-library/react";
// Импортируем зависимости из модуля vitest.
import { afterEach, describe, expect, it, vi } from "vitest";
// — разделитель логических блоков —

// Импортируем зависимости из модуля @/components/ui/Modal.
import Modal from "@/components/ui/Modal";
// — разделитель логических блоков —

// Обрабатываем конструкцию: describe.
describe("Modal", () => {
  // Обрабатываем конструкцию: afterEach.
  afterEach(() => {
    // Обрабатываем конструкцию: document.body.style.overflow = "".
    document.body.style.overflow = "";
    // Закрываем текущий блок.
  });
  // — разделитель логических блоков —

  // Обрабатываем конструкцию: it.
  it("показывает описание без заголовка и без кнопки закрытия", () => {
    // Обрабатываем конструкцию: render(.
    render(
      // Рендерим самозакрывающийся элемент Modal.
      <Modal
        open
        onClose={vi.fn()}
        description="Описание без заголовка"
        showCloseButton={false}
      >
        {/* Выводим текстовое содержимое в JSX. */}
        Тело
        {/* Выводим текстовое содержимое в JSX. */}
      </Modal>
      // Закрываем выражение или список аргументов.
    );
    // Выполняем операцию: expect(screen.getByText(Описание без заголовка)).toBeInTheDocument();.
    expect(screen.getByText("Описание без заголовка")).toBeInTheDocument();
    // Крестика нет: кнопок в шапке модалки быть не должно.
    // Выполняем операцию: expect(screen.queryByRole(button)).toBeNull();.
    expect(screen.queryByRole("button")).toBeNull();
    // Закрываем текущий блок.
  });
  // — разделитель логических блоков —

  // Обрабатываем конструкцию: it.
  it("блокирует скролл фона и восстанавливает после закрытия", () => {
    // Обрабатываем конструкцию: const view = render(.
    const view = render(
      // Рендерим самозакрывающийся элемент Modal.
      <Modal open onClose={vi.fn()} title="Заголовок">
        {/* Выводим текстовое содержимое в JSX. */}
        Тело
        {/* Выводим текстовое содержимое в JSX. */}
      </Modal>
      // Закрываем выражение или список аргументов.
    );
    // Выполняем операцию: expect(document.body.style.overflow).toBe(hidden);.
    expect(document.body.style.overflow).toBe("hidden");

    // Обрабатываем конструкцию: view.unmount().
    view.unmount();
    // Выполняем операцию: expect(document.body.style.overflow).toBe("");.
    expect(document.body.style.overflow).toBe("");
    // Закрываем текущий блок.
  });
  // Закрываем текущий блок.
});
