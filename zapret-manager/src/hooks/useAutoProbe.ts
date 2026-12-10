// Импортируем зависимости из модуля react.
import { useEffect } from "react";
// — разделитель логических блоков —

// Импортируем зависимости из модуля @/lib/serviceCommands.
import { autoProbeStrategies } from "@/lib/serviceCommands";
// Импортируем зависимости из модуля @/stores/useAppStore.
import { useAppStore } from "@/stores/useAppStore";
// Импортируем зависимости из модуля @/stores/useStrategiesStore.
import { useStrategiesStore } from "@/stores/useStrategiesStore";
// Импортируем зависимости из модуля @/stores/useStrategyRatingStore.
import {
  // Подключаем именованный импорт loadStrategyRatings.
  loadStrategyRatings,
  // Подключаем именованный импорт useStrategyRatingStore.
  useStrategyRatingStore,
  // Закрываем текущий блок.
} from "@/stores/useStrategyRatingStore";
// Импортируем зависимости из модуля @/stores/useVpnStore.
import { useVpnStore } from "@/stores/useVpnStore";
// — разделитель логических блоков —

// Ключ времени последнего фонового подбора.
const LAST_PROBE_KEY = "zapret-manager:last-auto-probe";
// Не чаще одного пакета проверок в 30 минут.
const PROBE_INTERVAL_MS = 30 * 60 * 1000;
// За один запуск проверяем не больше 6 стратегий.
const PROBE_BATCH = 6;
// Первый запуск не сразу: даём приложению открыться.
const START_DELAY_MS = 25_000;
// Повторная проверка уже измеренных стратегий — раз в сутки.
const REFRESH_AFTER_SEC = 24 * 60 * 60;
// — разделитель логических блоков —

// Защита от параллельных запусков: таймер и первый запуск могут совпасть.
let probing = false;
// — разделитель логических блоков —

// Фоновый автоподбор: сам проверяет стратегии без кнопок и прогресса.
async function runAutoProbe(): Promise<void> {
  // Уже идёт проверка.
  if (probing) {
    // Возвращаем результат: .
    return;
    // Закрываем текущий блок.
  }

  // Свёрнутое окно не трогаем: проверка не должна мешать системе.
  if (document.hidden) {
    // Возвращаем результат: .
    return;
    // Закрываем текущий блок.
  }

  // Ручной подбор уже идёт — не запускаем второй параллельно.
  if (useAppStore.getState().autoProbing) {
    // Возвращаем результат: .
    return;
    // Закрываем текущий блок.
  }

  // Не мешаем активному обходу или VPN.
  const vpnState = useVpnStore.getState().status.state;
  // Проверяем условие: if (vpnState === "connected" || vpnState === "connecting") {.
  if (vpnState === "connected" || vpnState === "connecting") {
    // Возвращаем результат: .
    return;
    // Закрываем текущий блок.
  }

  // Активная стратегия тоже не должна пересекаться с проверкой.
  const strategies = useStrategiesStore.getState().strategies;
  // Проверяем условие: if (.
  if (
    // Выполняем операцию: strategies.some(.
    strategies.some(
      // Выполняем операцию: (strategy) =>.
      (strategy) =>
        // Выполняем операцию: strategy.status === "running" || strategy.status === "starting.
        strategy.status === "running" || strategy.status === "starting"
      // Закрываем выражение или список аргументов.
    )
    // Закрываем выражение или список аргументов.
  ) {
    // Возвращаем результат: .
    return;
    // Закрываем текущий блок.
  }

  // Ограничиваем частоту: между пакетами проверок проходит полчаса.
  const last = Number(window.localStorage.getItem(LAST_PROBE_KEY) ?? 0);
  // Проверяем условие: if (Date.now() - last < PROBE_INTERVAL_MS) {.
  if (Date.now() - last < PROBE_INTERVAL_MS) {
    // Возвращаем результат: .
    return;
    // Закрываем текущий блок.
  }

  // Подтягиваем сохранённые замеры.
  await loadStrategyRatings(
    // Выполняем операцию: strategies.map((strategy) => ({ id: strategy.id, path: strateg.
    strategies.map((strategy) => ({ id: strategy.id, path: strategy.path }))
    // Закрываем выражение или список аргументов.
  );
  // Объявляем переменную ratings .
  const ratings = useStrategyRatingStore.getState().records;
  // Объявляем переменную nowSec .
  const nowSec = Math.floor(Date.now() / 1000);

  // Сначала стратегии без замеров, затем давно не проверявшиеся.
  const pending = strategies
    // Выполняем операцию: .map((strategy) => ({.
    .map((strategy) => ({
      // Выполняем операцию: strategy.
      strategy,
      // Обрабатываем конструкцию: record: ratings[strategy.id].
      record: ratings[strategy.id],
      // Закрываем текущий блок.
    }))
    // Выполняем операцию: .filter(({ record }) => {.
    .filter(({ record }) => {
      // Замеров ещё нет.
      if (!record || record.samples === 0) {
        // Возвращаем результат: true.
        return true;
        // Закрываем текущий блок.
      }

      // Замер устарел: сеть и провайдер могли измениться.
      return nowSec - record.lastMeasuredAt > REFRESH_AFTER_SEC;
      // Закрываем текущий блок.
    })
    // Выполняем операцию: .sort(.
    .sort(
      // Выполняем операцию: (left, right) =>.
      (left, right) =>
        // Выполняем операцию: (left.record?.lastMeasuredAt ?? 0) - (right.record?.lastMeasur.
        (left.record?.lastMeasuredAt ?? 0) - (right.record?.lastMeasuredAt ?? 0)
      // Закрываем выражение или список аргументов.
    )
    // Выполняем операцию: .slice(0, PROBE_BATCH).
    .slice(0, PROBE_BATCH)
    // Выполняем операцию: .map(({ strategy }) => strategy).
    .map(({ strategy }) => strategy);

  // Нечего проверять.
  if (pending.length === 0) {
    // Возвращаем результат: .
    return;
    // Закрываем текущий блок.
  }

  // Проверка не должна менять карточки и логи пользователя.
  probing = true;
  // Выполняем операцию: useAppStore.getState().setAutoProbing(true).
  useAppStore.getState().setAutoProbing(true);
  // Выполняем операцию: try {.
  try {
    // Ожидаем завершение операции: await autoProbeStrategies(.
    await autoProbeStrategies(
      // Выполняем операцию: pending.map((strategy) => ({.
      pending.map((strategy) => ({
        // Обрабатываем конструкцию: strategyId: strategy.id.
        strategyId: strategy.id,
        // Обрабатываем конструкцию: path: strategy.path.
        path: strategy.path,
        // Обрабатываем конструкцию: services: strategy.services.
        services: strategy.services,
        // Закрываем текущий блок.
      })),
      // Выводим текстовое содержимое в JSX.
      { background: true }
      // Закрываем выражение или список аргументов.
    );
    // Ожидаем завершение операции: await loadStrategyRatings(.
    await loadStrategyRatings(
      // Выполняем операцию: useStrategiesStore.getState().strategies.map((strategy) => ({.
      useStrategiesStore.getState().strategies.map((strategy) => ({
        // Обрабатываем конструкцию: id: strategy.id.
        id: strategy.id,
        // Обрабатываем конструкцию: path: strategy.path.
        path: strategy.path,
        // Закрываем текущий блок.
      }))
      // Закрываем выражение или список аргументов.
    );
    // Выполняем операцию: window.localStorage.setItem(LAST_PROBE_KEY, String(Date.now()).
    window.localStorage.setItem(LAST_PROBE_KEY, String(Date.now()));
    // Закрываем текущий блок.
  } catch {
    // Нет прав администратора или сеть недоступна: повторим позже.
    window.localStorage.setItem(LAST_PROBE_KEY, String(Date.now()));
    // Закрываем текущий блок.
  } finally {
    // Обрабатываем конструкцию: probing = false.
    probing = false;
    // Выполняем операцию: useAppStore.getState().setAutoProbing(false).
    useAppStore.getState().setAutoProbing(false);
    // Закрываем текущий блок.
  }
  // Закрываем текущий блок.
}
// — разделитель логических блоков —

// Хук запускает фоновый автоподбор при открытии и повторяет его по таймеру.
export function useAutoProbe(): void {
  // Выполняем операцию: useEffect(() => {.
  useEffect(() => {
    // Первая проверка после открытия приложения.
    const first = window.setTimeout(() => {
      // Выполняем операцию: void runAutoProbe().
      void runAutoProbe();
      // Закрываем текущий блок.
    }, START_DELAY_MS);
    // Дальше проверяем каждые полчаса: за сутки обновляются все стратегии.
    const timer = window.setInterval(() => {
      // Выполняем операцию: void runAutoProbe().
      void runAutoProbe();
      // Закрываем текущий блок.
    }, PROBE_INTERVAL_MS);

    // Возвращаем результат: () => {.
    return () => {
      // Выполняем операцию: window.clearTimeout(first).
      window.clearTimeout(first);
      // Выполняем операцию: window.clearInterval(timer).
      window.clearInterval(timer);
      // Закрываем текущий блок.
    };
    // Закрываем текущий блок.
  }, []);
  // Закрываем текущий блок.
}
