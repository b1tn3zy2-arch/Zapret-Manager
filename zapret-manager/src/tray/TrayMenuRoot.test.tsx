// Импортируем зависимости из модуля @testing-library/react.
import { act, render, waitFor } from "@testing-library/react";
// Импортируем зависимости из модуля vitest.
import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
// — разделитель логических блоков —

// Захваченные обработчики событий Tauri и фокуса окна: тест вызывает их
// руками в том же порядке, что и бэкенд: open → shown.
// Обрабатываем конструкцию: const hoisted = vi.hoisted(() => ({ handlers: new Map(), focus: null as ….
const hoisted = vi.hoisted(() => ({
  // Обрабатываем конструкцию: handlers: new Map<string, (event: { payload: unknown }) => void>().
  handlers: new Map<string, (event: { payload: unknown }) => void>(),
  // Обрабатываем конструкцию: focus: null as ((event: { payload: boolean }) => void) | null.
  focus: null as ((event: { payload: boolean }) => void) | null,
  // Закрываем текущий блок.
}));
// — разделитель логических блоков —

// Обрабатываем конструкцию: vi.
vi.mock("@tauri-apps/api/event", () => ({
  // Обрабатываем конструкцию: listen: async (name: string, handler: ….
  listen: async (
    // Обрабатываем конструкцию: name: string.
    name: string,
    // Обрабатываем конструкцию: handler: (event: { payload: unknown }) => void.
    handler: (event: { payload: unknown }) => void
    // Закрываем выражение или список аргументов.
  ) => {
    // Обрабатываем конструкцию: hoisted.handlers.set(name, handler).
    hoisted.handlers.set(name, handler);
    // Возвращаем результат: () => undefined.
    return () => undefined;
    // Закрываем текущий блок.
  },
  // Закрываем текущий блок.
}));
// — разделитель логических блоков —

// Обрабатываем конструкцию: vi.
vi.mock("@tauri-apps/api/window", () => ({
  // Обрабатываем конструкцию: getCurrentWindow: () => ({.
  getCurrentWindow: () => ({
    // Обрабатываем конструкцию: onFocusChanged: async (handler: ….
    onFocusChanged: async (
      // Обрабатываем конструкцию: handler: (event: { payload: boolean }) => void.
      handler: (event: { payload: boolean }) => void
      // Закрываем выражение или список аргументов.
    ) => {
      // Обрабатываем конструкцию: hoisted.focus = handler.
      hoisted.focus = handler;
      // Возвращаем результат: () => undefined.
      return () => undefined;
      // Закрываем текущий блок.
    },
    // Закрываем текущий блок.
  }),
  // Закрываем текущий блок.
}));
// — разделитель логических блоков —

// Обрабатываем конструкцию: vi.
vi.mock("@/lib/secureInvoke", () => ({
  // Обрабатываем конструкцию: secureInvoke: async (command: string) => (.
  secureInvoke: async (
    // Обрабатываем конструкцию: command: string.
    command: string
    // Закрываем выражение или список аргументов.
  ) =>
    // Обрабатываем конструкцию: command === tray_menu_snapshot.
    command === "tray_menu_snapshot"
      ? // Обрабатываем конструкцию: ?.
        // Продолжаем предыдущую конструкцию.
        {
          // Обрабатываем конструкцию: state.
          state: "disconnected",
          // Обрабатываем конструкцию: activeStrategy.
          activeStrategy: null,
          // Обрабатываем конструкцию: vpnName.
          vpnName: null,
          // Закрываем текущий блок.
        }
      : // Обрабатываем конструкцию: :.
        // Продолжаем предыдущую конструкцию.
        undefined,
  // Закрываем текущий блок.
}));
// — разделитель логических блоков —

// Импортируем зависимости из модуля @/tray/TrayMenuRoot.
import TrayMenuRoot from "@/tray/TrayMenuRoot";
// — разделитель логических блоков —

// Обрабатываем конструкцию: const SNAPSHOT = { state: disconnected, activeStrategy: null,….
const SNAPSHOT = {
  // Обрабатываем конструкцию: state.
  state: "disconnected",
  // Обрабатываем конструкцию: activeStrategy.
  activeStrategy: null,
  // Обрабатываем конструкцию: vpnName.
  vpnName: null,
  // Закрываем текущий блок.
};
// — разделитель логических блоков —

// Обрабатываем конструкцию: describe.
describe("TrayMenuRoot", () => {
  // Обрабатываем конструкцию: beforeAll.
  beforeAll(() => {
    // jsdom не знает ResizeObserver: заглушка только для замеров высоты.
    // Обрабатываем конструкцию: globalThis.ResizeObserver = class { observe() {} disconnect() {} ….
    globalThis.ResizeObserver = class {
      // Обрабатываем конструкцию: observe(): void {}.
      observe(): void {}
      // Обрабатываем конструкцию: unobserve(): void {}.
      unobserve(): void {}
      // Обрабатываем конструкцию: disconnect(): void {}.
      disconnect(): void {}
      // Закрываем текущий блок.
    } as unknown as typeof ResizeObserver;
    // Закрываем текущий блок.
  });
  // — разделитель логических блоков —

  // Обрабатываем конструкцию: beforeEach.
  beforeEach(() => {
    // Обрабатываем конструкцию: hoisted.handlers.clear().
    hoisted.handlers.clear();
    // Обрабатываем конструкцию: hoisted.focus = null.
    hoisted.focus = null;
    // Закрываем текущий блок.
  });
  // — разделитель логических блоков —

  // Ожидаем регистрации слушателей бэкенд-событий после монтирования.
  // Обрабатываем конструкцию: const renderMenu = async () => {.
  const renderMenu = async () => {
    // Обрабатываем конструкцию: const view = render(.
    const view = render(
      // Рендерим самозакрывающийся элемент TrayMenuRoot.
      <TrayMenuRoot />
      // Закрываем выражение или список аргументов.
    );
    // Обрабатываем конструкцию: await waitFor(() => {.
    await waitFor(() => {
      // Выполняем операцию: expect(hoisted.handlers.has(tray-menu-open)).toBe(true);.
      expect(hoisted.handlers.has("tray-menu-open")).toBe(true);
      // Выполняем операцию: expect(hoisted.handlers.has(tray-menu-shown)).toBe(true);.
      expect(hoisted.handlers.has("tray-menu-shown")).toBe(true);
      // Закрываем текущий блок.
    });
    // Возвращаем результат: view.container.querySelector<HTMLElement>(.tray-menu-shell.).
    return view.container.querySelector<HTMLElement>(".tray-menu-shell");
    // Закрываем текущий блок.
  };
  // — разделитель логических блоков —

  // Обрабатываем конструкцию: it.
  it("раскрывается круговой маской из точки клика после показа окна", async () => {
    // Обрабатываем конструкцию: const panel = await renderMenu().
    const panel = await renderMenu();
    // Панель до открытия свёрнута в круг радиуса ноль, но всегда в DOM.
    // Выполняем операцию: expect(panel?.style.getPropertyValue(--reveal-radius)).toBe(0px);.
    expect(panel?.style.getPropertyValue("--reveal-radius")).toBe("0px");
    // Выполняем операцию: expect(panel?.style.clipPath).toContain(circle(0px);.
    expect(panel?.style.clipPath).toContain("circle(0px");

    // Открытие: снимок статуса до показа окна.
    // Обрабатываем конструкцию: act(() => {.
    act(() => {
      // Обрабатываем конструкцию: hoisted.handlers.get(tray-menu-open)?.({ payload: SNAPSHOT }).
      hoisted.handlers.get("tray-menu-open")?.({ payload: SNAPSHOT });
      // Закрываем текущий блок.
    });
    // Выполняем операцию: expect(panel?.style.getPropertyValue(--reveal-radius)).toBe(0px);.
    expect(panel?.style.getPropertyValue("--reveal-radius")).toBe("0px");

    // Окно показано бэкендом с точкой клика: круг расширяется от неё.
    // Обрабатываем конструкцию: act(() => {.
    act(() => {
      // Обрабатываем конструкцию: hoisted.handlers.get(tray-menu-shown)?.({ payload: { x: 200, y: 340 } }).
      hoisted.handlers.get("tray-menu-shown")?.({
        payload: { x: 200, y: 340 },
      });
      // Закрываем текущий блок.
    });
    // Обрабатываем конструкцию: await waitFor(() => {.
    await waitFor(() => {
      // Радиус обязан покрыть панель от точки клика: больше, чем расстояние до неё.
      // Выполняем операцию: expect(Number.parseFloat(panel?.style.getPropertyValue(--reveal-radius) ?? "0")).toBeGreaterThan(340);.
      expect(
        Number.parseFloat(
          panel?.style.getPropertyValue("--reveal-radius") ?? "0"
        )
      ).toBeGreaterThan(340);
      // Закрываем текущий блок.
    });
    // Центр маски совпадает с точкой клика (панель в jsdom стоит у (0,0)).
    // Выполняем операцию: expect(panel?.style.getPropertyValue(--origin-x)).toBe(200px);.
    expect(panel?.style.getPropertyValue("--origin-x")).toBe("200px");
    // Выполняем операцию: expect(panel?.style.getPropertyValue(--origin-y)).toBe(340px);.
    expect(panel?.style.getPropertyValue("--origin-y")).toBe("340px");
    // Открытое состояние приходит двумя кадрами позже выставления радиуса.
    // Обрабатываем конструкцию: await waitFor(() => {.
    await waitFor(() => {
      // Выполняем операцию: expect(panel?.style.clipPath).toContain(circle(var(--reveal-radius));.
      expect(panel?.style.clipPath).toContain("circle(var(--reveal-radius)");
      // Закрываем текущий блок.
    });
    // Закрываем текущий блок.
  });
  // — разделитель логических блоков —

  // Обрабатываем конструкцию: it.
  it("открывается по страховке, даже если событие показа потеряно", async () => {
    // Обрабатываем конструкцию: const panel = await renderMenu().
    const panel = await renderMenu();
    // Обрабатываем конструкцию: act(() => {.
    act(() => {
      // Обрабатываем конструкцию: hoisted.handlers.get(tray-menu-open)?.({ payload: SNAPSHOT }).
      hoisted.handlers.get("tray-menu-open")?.({ payload: SNAPSHOT });
      // Закрываем текущий блок.
    });
    // Обрабатываем конструкцию: await waitFor(() => {.
    await waitFor(() => {
      // Выполняем операцию: expect(Number.parseFloat(panel?.style.getPropertyValue(--reveal-radius) ?? "0")).toBeGreaterThan(0);.
      expect(
        Number.parseFloat(
          panel?.style.getPropertyValue("--reveal-radius") ?? "0"
        )
      ).toBeGreaterThan(0);
      // Закрываем текущий блок.
    });
    // Закрываем текущий блок.
  });
  // — разделитель логических блоков —

  // Обрабатываем конструкцию: it.
  it("не раскрывается по событию показа без открытия (прогрев окна)", async () => {
    // Обрабатываем конструкцию: const panel = await renderMenu().
    const panel = await renderMenu();
    // Обрабатываем конструкцию: act(() => {.
    act(() => {
      // Обрабатываем конструкцию: hoisted.handlers.get(tray-menu-shown)?.({ payload: undefined }).
      hoisted.handlers.get("tray-menu-shown")?.({ payload: undefined });
      // Закрываем текущий блок.
    });
    // Даём повременить окну с запасом: остаться обязано закрытым.
    // Обрабатываем конструкцию: await act(async () => {.
    await act(async () => {
      // Обрабатываем конструкцию: await new Promise((resolve) => setTimeout(resolve, 200)).
      await new Promise((resolve) => setTimeout(resolve, 200));
      // Закрываем текущий блок.
    });
    // Выполняем операцию: expect(panel?.style.getPropertyValue(--reveal-radius)).toBe(0px);.
    expect(panel?.style.getPropertyValue("--reveal-radius")).toBe("0px");
    // Закрываем текущий блок.
  });
  // — разделитель логических блоков —

  // Обрабатываем конструкцию: it.
  it("открывается по фокусу окна, если событие показа потеряно", async () => {
    // Обрабатываем конструкцию: const panel = await renderMenu().
    const panel = await renderMenu();
    // Обрабатываем конструкцию: await waitFor(() => {.
    await waitFor(() => {
      // Выполняем операцию: expect(hoisted.focus).not.toBeNull();.
      expect(hoisted.focus).not.toBeNull();
      // Закрываем текущий блок.
    });
    // Обрабатываем конструкцию: act(() => {.
    act(() => {
      // Обрабатываем конструкцию: hoisted.handlers.get(tray-menu-open)?.({ payload: SNAPSHOT }).
      hoisted.handlers.get("tray-menu-open")?.({ payload: SNAPSHOT });
      // Обрабатываем конструкцию: hoisted.focus?.({ payload: true }).
      hoisted.focus?.({ payload: true });
      // Закрываем текущий блок.
    });
    // Обрабатываем конструкцию: await waitFor(() => {.
    await waitFor(() => {
      // Выполняем операцию: expect(Number.parseFloat(panel?.style.getPropertyValue(--reveal-radius) ?? "0")).toBeGreaterThan(0);.
      expect(
        Number.parseFloat(
          panel?.style.getPropertyValue("--reveal-radius") ?? "0"
        )
      ).toBeGreaterThan(0);
      // Закрываем текущий блок.
    });
    // Закрываем текущий блок.
  });
  // Закрываем текущий блок.
});
