// Импортируем зависимости из модуля @/lib/secureInvoke.
import { secureInvoke } from "@/lib/secureInvoke";
// Импортируем зависимости из модуля react.
import { useCallback, useEffect, useState } from "react";
// — разделитель логических блоков —

// Импортируем зависимости из модуля @/lib/constants.
import {
  // Подключаем именованный импорт MONITOR_PING_HISTORY_SIZE.
  MONITOR_PING_HISTORY_SIZE,
  // Подключаем именованный импорт PING_HISTORY_SIZE.
  PING_HISTORY_SIZE,
  // Подключаем именованный импорт PING_HOSTS.
  PING_HOSTS,
  // Подключаем именованный импорт PING_INTERVAL_MS.
  PING_INTERVAL_MS,
  // Закрываем текущий блок.
} from "@/lib/constants";
// Импортируем зависимости из модуля @/lib/pingUtils.
import type { PingPoint } from "@/lib/pingUtils";
// — разделитель логических блоков —

// Обрабатываем конструкцию: interface PingResult с контрактом данных.
interface PingResult {
  // Обрабатываем конструкцию: host.
  host: string;
  // Обрабатываем конструкцию: latencyMs.
  latencyMs: number | null;
  // Обрабатываем конструкцию: success.
  success: boolean;
  // Закрываем текущий блок.
}
// — разделитель логических блоков —

// Обрабатываем конструкцию: export.
export type PingHistory = Record<string, PingPoint[]>;
// — разделитель логических блоков —

// Обрабатываем конструкцию: export.
export interface UsePingOptions {
  // Обрабатываем конструкцию: hosts.
  hosts?: readonly { host: string; label: string }[];
  // Обрабатываем конструкцию: historySize.
  historySize?: number;
  // Закрываем текущий блок.
}
// — разделитель логических блоков —

// Обрабатываем конструкцию: export.
export interface UsePingResult {
  // Обрабатываем конструкцию: history.
  history: PingHistory;
  // Обрабатываем конструкцию: isLoading.
  isLoading: boolean;
  // Обрабатываем конструкцию: refresh.
  refresh: () => void;
  // Закрываем текущий блок.
}
// — разделитель логических блоков —

// Объявляем функцию buildHistory.
function buildHistory(hosts: readonly { host: string }[]): PingHistory {
  // Возвращаем результат: hosts.reduce<PingHistory>((accumulator, { host }) => { ….
  return hosts.reduce<PingHistory>((accumulator, { host }) => {
    // Обрабатываем конструкцию: accumulator.
    accumulator[host] = [];
    // Возвращаем результат: accumulator.
    return accumulator;
    // Закрываем текущий блок.
  }, {});
  // Закрываем текущий блок.
}
// — разделитель логических блоков —

// История опроса живёт на уровне модуля: перемонтирование панели
// (переключение режима обход ↔ VPN) получает уже собранные точки,
// а не пустой график на время первого замера.
let cachedHistory: PingHistory = buildHistory(PING_HOSTS);
let pollingStarted = false;
let probeInFlight = false;
// Хосты, которые потребители просили мерить сверх стандартных:
// опрос идёт по объединению, иначе опция hosts молча игнорировалась.
const extraHosts = new Set<string>();
// Подписчики получают новый снимок истории после каждого замера.
const listeners = new Set<(history: PingHistory) => void>();
// Храним с запасом: у монитора история длиннее, чем у главной панели.
const STORE_HISTORY_LIMIT = Math.max(
  PING_HISTORY_SIZE,
  MONITOR_PING_HISTORY_SIZE
);

// Объявляем функцию notifyListeners.
function notifyListeners(): void {
  // Перебираем элементы коллекции listeners.
  for (const listener of listeners) {
    // Обрабатываем конструкцию: listener(cachedHistory).
    listener(cachedHistory);
    // Закрываем текущий блок.
  }
  // Закрываем текущий блок.
}

// Объявляем функцию sliceHistory.
function sliceHistory(
  // Обрабатываем конструкцию: source.
  source: PingHistory,
  // Обрабатываем конструкцию: hosts.
  hosts: readonly { host: string }[],
  // Обрабатываем конструкцию: size.
  size: number
  // Закрываем выражение или список аргументов.
): PingHistory {
  // Обрабатываем конструкцию: const next: PingHistory = {}.
  const next: PingHistory = {};

  // Перебираем элементы коллекции hosts.
  for (const { host } of hosts) {
    // Обрабатываем конструкцию: next.
    next[host] = (source[host] ?? []).slice(-size);
    // Закрываем текущий блок.
  }

  // Возвращаем результат: next.
  return next;
  // Закрываем блок.
}

// Объявляем асинхронную функцию probeNow.
async function probeNow(): Promise<void> {
  // Проверяем бизнес-условие: probeInFlight || document.hidden.
  if (probeInFlight || document.hidden) {
    // Завершаем функцию без возвращаемого значения.
    return;
    // Закрываем блок.
  }

  // Обрабатываем конструкцию: probeInFlight = true.
  probeInFlight = true;

  // Пробуем выполнить блок с обработкой ошибок.
  try {
    // Обрабатываем конструкцию: const results = await secureInvoke<PingResult[]>(pin….
    const results = await secureInvoke<PingResult[]>("ping_hosts", {
      // Стандартные хосты плюс все, что зарегистрировали потребители.
      // Обрабатываем конструкцию: hosts.
      hosts: [
        // Разворачиваем ...PING_HOSTS.map(({ host }) => host) в коллекцию.
        ...new Set([
          // Разворачиваем ...PING_HOSTS.map(({ host }) => host) в коллекцию.
          ...PING_HOSTS.map(({ host }) => host),
          // Разворачиваем ...extraHosts в коллекцию.
          ...extraHosts,
          // Закрываем массив или список.
        ]),
        // Закрываем массив или список.
      ],
      // Закрываем текущий блок.
    });
    // Обрабатываем конструкцию: const timestamp = Date.now().
    const timestamp = Date.now();
    // Обрабатываем конструкцию: const next: PingHistory = { ...cachedHistory }.
    const next: PingHistory = { ...cachedHistory };

    // Перебираем элементы коллекции results.
    for (const result of results) {
      // Обрабатываем конструкцию: const existing = next[result.host] ?? [].
      const existing = next[result.host] ?? [];
      // Обрабатываем конструкцию: next.
      next[result.host] = [
        // Разворачиваем ...existing в коллекцию.
        ...existing,
        // Открываем объектный литерал.
        {
          // Передаём поле timestamp в объект.
          timestamp,
          // Обрабатываем конструкцию: latencyMs.
          latencyMs: result.latencyMs,
          // Обрабатываем конструкцию: success.
          success: result.success,
          // Закрываем текущий блок.
        },
        // Закрываем массив или список.
      ].slice(-STORE_HISTORY_LIMIT);
      // Закрываем текущий блок.
    }

    // Обрабатываем конструкцию: cachedHistory = next.
    cachedHistory = next;
    // Обрабатываем конструкцию: notifyListeners().
    notifyListeners();
    // Закрываем текущий блок.
  } catch {
    // Ошибка замера не затирает историю: график сохраняет последние точки.
    // Завершаем функцию без возвращаемого значения.
    return;
    // Закрываем блок.
  } finally {
    // Обрабатываем конструкцию: probeInFlight = false.
    probeInFlight = false;
    // Закрываем блок.
  }
  // Закрываем блок.
}

// Объявляем функцию ensurePolling.
function ensurePolling(): void {
  // Проверяем бизнес-условие: pollingStarted.
  if (pollingStarted) {
    // Завершаем функцию без возвращаемого значения.
    return;
    // Закрываем блок.
  }

  // Обрабатываем конструкцию: pollingStarted = true.
  pollingStarted = true;
  // Обрабатываем конструкцию: void probeNow().
  void probeNow();
  // Обрабатываем конструкцию: window.setInterval(() => { void probeNow(); }, PING_INTE….
  window.setInterval(() => {
    // Обрабатываем конструкцию: void probeNow().
    void probeNow();
    // Закрываем блок.
  }, PING_INTERVAL_MS);
  // Закрываем блок.
}

// Обрабатываем конструкцию: export.
export function usePing(options: UsePingOptions = {}): UsePingResult {
  // Обрабатываем конструкцию: const { hosts = PING_HOSTS, historySize = PING_HISTORY_….
  const { hosts = PING_HOSTS, historySize = PING_HISTORY_SIZE } = options;
  // Обрабатываем конструкцию: const [history, setHistory] = useState<PingHistory>(() ….
  const [history, setHistory] = useState<PingHistory>(() =>
    sliceHistory(cachedHistory, hosts, historySize)
  );

  // Обрабатываем конструкцию: useEffect.
  useEffect(() => {
    // Регистрируем хосты потребителя в общем опросе и сразу запускаем
    // пробу, если добавились новые хосты, которых ещё не мерили.
    // Перебираем элементы коллекции hosts.
    for (const { host } of hosts) {
      // Проверяем бизнес-условие: !extraHosts.has(host).
      if (!extraHosts.has(host)) {
        // Обрабатываем конструкцию: extraHosts.add(host).
        extraHosts.add(host);
        // Обрабатываем конструкцию: void probeNow().
        void probeNow();
        // Закрываем блок.
      }
      // Закрываем текущий блок.
    }

    // Обрабатываем конструкцию: ensurePolling().
    ensurePolling();
    // Обрабатываем конструкцию: const listener = (next: PingHistory): void => { setHis….
    const listener = (next: PingHistory): void => {
      // Обрабатываем конструкцию: setHistory.
      setHistory(sliceHistory(next, hosts, historySize));
      // Закрываем блок.
    };
    // Обрабатываем конструкцию: listeners.add(listener).
    listeners.add(listener);

    // Возвращаем результат: () => { listeners.delete(listener); }.
    return () => {
      // Обрабатываем конструкцию: listeners.delete(listener).
      listeners.delete(listener);
      // Закрываем блок.
    };
    // Закрываем блок.
  }, [hosts, historySize]);

  // Обрабатываем конструкцию: const refresh = useCallback((): void => { void probeNow….
  const refresh = useCallback((): void => {
    // Обрабатываем конструкцию: void probeNow().
    void probeNow();
    // Закрываем блок.
  }, []);

  // Загрузка — до первой точки по каждому запрошенному хосту:
  // раньше флаг был константным false и врал вызывающему коду.
  // Обрабатываем конструкцию: const isLoading = hosts.some(({ host }) => (history[host] ?? []).length === 0).
  const isLoading = hosts.some(
    // Обрабатываем конструкцию: ({ host }) => (history[host] ?? []).length === 0.
    ({ host }) => (history[host] ?? []).length === 0
    // Закрываем выражение или список аргументов.
  );

  // Возвращаем результат: { history, isLoading, refresh }.
  return { history, isLoading, refresh };
  // Закрываем блок.
}
