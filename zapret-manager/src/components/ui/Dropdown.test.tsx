// Импортируем зависимости из модуля @testing-library/react.
import { fireEvent, render, screen } from "@testing-library/react";
// Импортируем зависимости из модуля vitest.
import { describe, expect, it, vi } from "vitest";
// — разделитель логических блоков —

// Импортируем зависимости из модуля @/components/ui/Dropdown.
import Dropdown from "@/components/ui/Dropdown";
// — разделитель логических блоков —

// Обрабатываем конструкцию: const OPTIONS = [.
const OPTIONS = [
  // Обрабатываем конструкцию: { value: a, label: Alpha }.
  { value: "a", label: "Alpha" },
  // Обрабатываем конструкцию: { value: b, label: Beta, disabled: true }.
  { value: "b", label: "Beta", disabled: true },
  // Обрабатываем конструкцию: { value: c, label: Gamma }.
  { value: "c", label: "Gamma" },
  // Закрываем текущий блок.
] as const;
// — разделитель логических блоков —

// Обрабатываем конструкцию: const renderDropdown = (onChange = vi.fn()) => {.
const renderDropdown = (onChange: (value: string) => void = vi.fn()) => {
  // Обрабатываем конструкцию: const view = render(.
  const view = render(
    // Рендерим самозакрывающийся элемент Dropdown.
    <Dropdown value="a" options={OPTIONS} onChange={onChange} label="Pick" />
    // Закрываем выражение или список аргументов.
  );
  // Возвращаем результат: view.
  return view;
  // Закрываем текущий блок.
};
// — разделитель логических блоков —

// Обрабатываем конструкцию: describe.
describe("Dropdown", () => {
  // Обрабатываем конструкцию: it.
  it("открывается с клавиатуры и пропускает disabled", () => {
    // Обрабатываем конструкцию: const { container } = renderDropdown().
    const { container } = renderDropdown();
    // Обрабатываем конструкцию: const root = container.firstElementChild as HTMLElement.
    const root = container.firstElementChild as HTMLElement;

    // Первое открытие стрелкой: список появляется (rect замеряется).
    // Обрабатываем конструкцию: fireEvent.keyDown(root, { key: ArrowDown }).
    fireEvent.keyDown(root, { key: "ArrowDown" });
    // Выполняем операцию: expect(screen.getByRole(option, { name: /Gamma/ })).toBeInTheDocument();.
    expect(screen.getByRole("option", { name: /Gamma/ })).toBeInTheDocument();

    // Текущий выбор — Alpha, пункт Beta отключён: активным становится Gamma.
    // Выполняем операцию: expect(screen.getByRole(option, { name: /Gamma/ }).className).toContain(bg-glass-hover);.
    expect(screen.getByRole("option", { name: /Gamma/ }).className).toContain(
      "bg-glass-hover"
    );
    // Закрываем текущий блок.
  });
  // — разделитель логических блоков —

  // Обрабатываем конструкцию: it.
  it("выбирает пункт по Enter и сообщает onChange", () => {
    // Обрабатываем конструкцию: const onChange = vi.fn().
    const onChange = vi.fn<(value: string) => void>();
    // Обрабатываем конструкцию: const { container } = renderDropdown(onChange).
    const { container } = renderDropdown(onChange);
    // Обрабатываем конструкцию: const root = container.firstElementChild as HTMLElement.
    const root = container.firstElementChild as HTMLElement;

    // Обрабатываем конструкцию: fireEvent.keyDown(root, { key: ArrowDown }).
    fireEvent.keyDown(root, { key: "ArrowDown" });
    // Обрабатываем конструкцию: fireEvent.keyDown(root, { key: Enter }).
    fireEvent.keyDown(root, { key: "Enter" });
    // Выполняем операцию: expect(onChange).toHaveBeenCalledWith(c);.
    expect(onChange).toHaveBeenCalledWith("c");
    // Закрываем текущий блок.
  });
  // Закрываем текущий блок.
});
