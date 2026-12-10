// Импортируем зависимости из модуля vitest.
import { beforeEach, describe, expect, it, vi } from "vitest";
// Импортируем зависимости из модуля zod.
import { z } from "zod";
// — разделитель логических блоков —

// Мок invoke: каждый тест задаёт свой сценарий ответа/ошибки.
// Обрабатываем конструкцию: const invokeMock = vi.hoisted(() => vi.fn()).
const invokeMock = vi.hoisted(() => vi.fn());
// — разделитель логических блоков —

// Обрабатываем конструкцию: vi.
vi.mock("@tauri-apps/api/core", () => ({
  // Обрабатываем конструкцию: invoke: invokeMock.
  invoke: invokeMock,
  // Закрываем текущий блок.
}));
// — разделитель логических блоков —

// Импортируем зависимости из модуля @/lib/secureInvoke.
import { secureInvoke, secureInvokeValidated } from "@/lib/secureInvoke";
// — разделитель логических блоков —

// Обрабатываем конструкцию: describe.
describe("secureInvoke", () => {
  // Обрабатываем конструкцию: beforeEach.
  beforeEach(() => {
    // Обрабатываем конструкцию: invokeMock.mockReset().
    invokeMock.mockReset();
    // Закрываем текущий блок.
  });
  // — разделитель логических блоков —

  // Обрабатываем конструкцию: it.
  it("возвращает значение команды и пробрасывает аргументы", async () => {
    // Обрабатываем конструкцию: invokeMock.mockResolvedValueOnce({ ok: true }).
    invokeMock.mockResolvedValueOnce({ ok: true });
    // Обрабатываем конструкцию: const result = await secureInvoke(noop, { a: 1 }).
    const result = await secureInvoke<{ ok: boolean }>("noop", { a: 1 });
    // Выполняем операцию: expect(result).toEqual({ ok: true });.
    expect(result).toEqual({ ok: true });
    // Выполняем операцию: expect(invokeMock).toHaveBeenCalledWith(noop, { a: 1 });.
    expect(invokeMock).toHaveBeenCalledWith("noop", { a: 1 });
    // Закрываем текущий блок.
  });
  // — разделитель логических блоков —

  // Обрабатываем конструкцию: it.
  it("редактирует секреты в строковой ошибке и сохраняет команду", async () => {
    // Обрабатываем конструкцию: invokeMock.mockRejectedValueOnce(.
    invokeMock.mockRejectedValueOnce("bad token=supersecretvalue end");
    // Обрабатываем конструкцию: await expect(secureInvoke(connect_vpn)).rejects.toThrowError(.
    await expect(secureInvoke("connect_vpn")).rejects.toThrowError(
      // Обрабатываем конструкцию: expect.not.stringContaining(supersecretvalue).
      expect.not.stringContaining("supersecretvalue")
      // Закрываем выражение или список аргументов.
    );
    // Закрываем текущий блок.
  });
  // — разделитель логических блоков —

  // Обрабатываем конструкцию: it.
  it("берёт message из объектной ошибки", async () => {
    // Обрабатываем конструкцию: invokeMock.mockRejectedValueOnce({ message: boom }).
    invokeMock.mockRejectedValueOnce({ message: "boom" });
    // Обрабатываем конструкцию: await expect(secureInvoke(noop)).rejects.toThrowError(boom).
    await expect(secureInvoke("noop")).rejects.toThrowError("boom");
    // Закрываем текущий блок.
  });
  // — разделитель логических блоков —

  // Обрабатываем конструкцию: it.
  it("не падает на непонятной ошибке", async () => {
    // Обрабатываем конструкцию: invokeMock.mockRejectedValueOnce(42).
    invokeMock.mockRejectedValueOnce(42);
    // Обрабатываем конструкцию: await expect(secureInvoke(noop)).rejects.toBeInstanceOf(Error).
    await expect(secureInvoke("noop")).rejects.toBeInstanceOf(Error);
    // Закрываем текущий блок.
  });
  // — разделитель логических блоков —

  // Обрабатываем конструкцию: it.
  it("валидирует ответ по схеме и отбрасывает несоответствие", async () => {
    // Обрабатываем конструкцию: const schema = z.object({ n: z.number() }).
    const schema = z.object({ n: z.number() });
    // Обрабатываем конструкцию: invokeMock.mockResolvedValueOnce({ n: 7 }).
    invokeMock.mockResolvedValueOnce({ n: 7 });
    // Обрабатываем конструкцию: await expect(secureInvokeValidated(noop, schema)).resolves.toEqual({ n: 7 }).
    await expect(secureInvokeValidated("noop", schema)).resolves.toEqual({
      n: 7,
    });

    // Обрабатываем конструкцию: invokeMock.mockResolvedValueOnce({ n: str }).
    invokeMock.mockResolvedValueOnce({ n: "str" });
    // Обрабатываем конструкцию: await expect(secureInvokeValidated(noop, schema)).rejects.toBeInstanceOf(Error).
    await expect(secureInvokeValidated("noop", schema)).rejects.toBeInstanceOf(
      Error
    );
    // Закрываем текущий блок.
  });
  // Закрываем текущий блок.
});
