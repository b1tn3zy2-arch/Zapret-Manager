// Импортируем зависимости из модуля react.
import { useCallback, useEffect, useState } from "react";
// — разделитель логических блоков —

// Импортируем зависимости из модуля @/lib/vpnCommands.
import {
  // Обрабатываем конструкцию: addSubscription.
  addSubscription as addSubscriptionCommand,
  // Подключаем именованный импорт fetchTariffMatrix.
  fetchTariffMatrix,
  // Подключаем именованный импорт getSubscription.
  getSubscription,
  // Подключаем именованный импорт prepareSubscriptionServers.
  prepareSubscriptionServers,
  // Обрабатываем конструкцию: refreshSubscription.
  refreshSubscription as refreshSubscriptionCommand,
  // Обрабатываем конструкцию: removeSubscription.
  removeSubscription as removeSubscriptionCommand,
  // Закрываем текущий блок.
} from "@/lib/vpnCommands";
// Импортируем зависимости из модуля @/lib/utils.
import { toErrorMessage } from "@/lib/utils";
// Импортируем зависимости из модуля @/types.
import type { SubscriptionInfo, TariffMatrix } from "@/types";
// — разделитель логических блоков —

// Последний успешно загруженный снимок переживает повторные переходы
// на VPN: уже полученные данные не заменяются скелетоном.
let cachedInfo: SubscriptionInfo | null = null;
// Объявляем переменную cachedMatrix .
let cachedMatrix: TariffMatrix | null = null;
// Объявляем переменную cacheLoaded .
let cacheLoaded = false;

// Идущий сейчас запрос снимка: предзагрузка при старте приложения
// и монтирование хука не должны плодить параллельные запросы одних
// и тех же данных.
let loadInFlight: Promise<{
  // Обрабатываем конструкцию: subscription.
  subscription: SubscriptionInfo;
  // Обрабатываем конструкцию: tariffs.
  tariffs: TariffMatrix;
  // Закрываем текущий блок.
}> | null = null;

/// Снимок подписки и тарифов: один общий запрос на всех потребителей.
function fetchSubscriptionSnapshot(
  // Обрабатываем конструкцию: force.
  force = false
  // Закрываем выражение или список аргументов.
): Promise<{ subscription: SubscriptionInfo; tariffs: TariffMatrix }> {
  // Проверяем условие: !force && cacheLoaded && cachedInfo !== null .
  if (!force && cacheLoaded && cachedInfo !== null && cachedMatrix !== null) {
    // Возвращаем результат: Promise.resolve({ subscription: cachedInfo, tariffs: c….
    return Promise.resolve({ subscription: cachedInfo, tariffs: cachedMatrix });
    // Закрываем блок.
  }

  // Проверяем условие: !force && loadInFlight !== null {.
  if (!force && loadInFlight !== null) {
    // Возвращаем результат: loadInFlight.
    return loadInFlight;
    // Закрываем блок.
  }

  // Выполняем операцию: loadInFlight = (async () => {.
  loadInFlight = (async () => {
    // Пробуем выполнить блок с обработкой ошибок.
    try {
      // Обрабатываем конструкцию: const [subscription, tariffs] = await Promise.all([...
      const [subscription, tariffs] = await Promise.all([
        // Обрабатываем конструкцию: getSubscription.
        getSubscription(),
        // Обрабатываем конструкцию: fetchTariffMatrix.
        fetchTariffMatrix(),
        // Закрываем массив или список.
      ]);
      // Выполняем операцию: cachedInfo = subscription;.
      cachedInfo = subscription;
      // Выполняем операцию: cachedMatrix = tariffs;.
      cachedMatrix = tariffs;
      // Выполняем операцию: cacheLoaded = true;.
      cacheLoaded = true;

      // Возвращаем результат: { subscription, tariffs }.
      return { subscription, tariffs };
      // Закрываем блок.
    } finally {
      // Выполняем операцию: loadInFlight = null;.
      loadInFlight = null;
      // Закрываем блок.
    }
    // Закрываем блок.
  })();

  // Возвращаем результат: loadInFlight.
  return loadInFlight;
  // Закрываем блок.
}

/// Предзагрузка подписки при запуске приложения: первый переход
/// в VPN-режим встречает уже полученные данные, без скелетона.
/// Обрабатываем конструкцию: export.
export function preloadSubscriptionInfo(): void {
  // Выполняем операцию: void fetchSubscriptionSnapshot().catch(() => undefined);.
  void fetchSubscriptionSnapshot().catch(() => undefined);
  // Закрываем блок.
}

// Объявляем константу EMPTY_SUBSCRIPTION.
const EMPTY_SUBSCRIPTION: SubscriptionInfo = {
  // Обрабатываем конструкцию: trafficUsedGb: null.
  trafficUsedGb: null,
  // Обрабатываем конструкцию: trafficLimitGb: null.
  trafficLimitGb: null,
  // Обрабатываем конструкцию: trafficPercent: null.
  trafficPercent: null,
  // Обрабатываем конструкцию: daysRemaining: null.
  daysRemaining: null,
  // Обрабатываем конструкцию: isActive: false.
  isActive: false,
  // Обрабатываем конструкцию: isLinked: false.
  isLinked: false,
  // Обрабатываем конструкцию: title: null.
  title: null,
  // Обрабатываем конструкцию: serverCount: null.
  serverCount: null,
  // Обрабатываем конструкцию: expiresAt: null.
  expiresAt: null,
  // Обрабатываем конструкцию: lastCheckedAt: null.
  lastCheckedAt: null,
  // Закрываем текущий блок.
};

// Обрабатываем конструкцию: export.
export interface UseSubscriptionInfoResult {
  // Обрабатываем конструкцию: info.
  info: SubscriptionInfo | null;
  // Обрабатываем конструкцию: matrix.
  matrix: TariffMatrix | null;
  // Обрабатываем конструкцию: isLoading.
  isLoading: boolean;
  // Обрабатываем конструкцию: isSaving.
  isSaving: boolean;
  // Обрабатываем конструкцию: isRefreshing.
  isRefreshing: boolean;
  // Обрабатываем конструкцию: error.
  error: string | null;
  // Обрабатываем конструкцию: reload.
  reload: () => Promise<void>;
  // Обрабатываем конструкцию: add.
  add: (url: string) => Promise<boolean>;
  // Обрабатываем конструкцию: remove.
  remove: () => Promise<void>;
  // Обрабатываем конструкцию: refresh.
  refresh: () => Promise<void>;
  // Закрываем текущий блок.
}
// — разделитель логических блоков —

// Сохраняем пояснение разработчика:
/**
 // Сохраняем пояснение разработчика: * Состояние подписки и тарифы.
 * Состояние подписки и тарифы.
 // Сохраняем пояснение разработчика: *
 *
 // Сохраняем пояснение разработчика: * getSubscription читает только сохранённый снимок: карточка…
 * `getSubscription` читает только сохранённый снимок: карточка не
 // Сохраняем пояснение разработчика: * ждёт сеть. Свежие данные приходят командой refresh_subscri…
 * ждёт сеть. Свежие данные приходят командой `refresh_subscription`,
 // Сохраняем пояснение разработчика: * её же вызываем после оплаты.
 * её же вызываем после оплаты.
 // Сохраняем пояснение разработчика: 
 */
// Обрабатываем конструкцию: export.
export function useSubscriptionInfo(): UseSubscriptionInfoResult {
  // Обрабатываем конструкцию: const [info, setInfo] = useState<SubscriptionInfo | nul….
  const [info, setInfo] = useState<SubscriptionInfo | null>(cachedInfo);
  // Обрабатываем конструкцию: const [matrix, setMatrix] = useState<TariffMatrix | nul….
  const [matrix, setMatrix] = useState<TariffMatrix | null>(cachedMatrix);
  // Обрабатываем конструкцию: const [isLoading, setIsLoading] = useState(!cacheLoaded).
  const [isLoading, setIsLoading] = useState(!cacheLoaded);
  // Обрабатываем конструкцию: const [isSaving, setIsSaving] = useState(false).
  const [isSaving, setIsSaving] = useState(false);
  // Обрабатываем конструкцию: const [isRefreshing, setIsRefreshing] = useState(false).
  const [isRefreshing, setIsRefreshing] = useState(false);
  // Обрабатываем конструкцию: const [error, setError] = useState<string | null>(null).
  const [error, setError] = useState<string | null>(null);
  // — разделитель логических блоков —

  // Обрабатываем конструкцию: const load = useCallback(async (force = false): Promi….
  const load = useCallback(
    // Обрабатываем конструкцию: async.
    async (force = false): Promise<void> => {
      // Пробуем выполнить блок с обработкой ошибок.
      try {
        // Обрабатываем конструкцию: const { subscription, tariffs } = await fetchSubscr….
        const { subscription, tariffs } =
          // Ожидаем завершение операции: await fetchSubscriptionSnapshot(force).
          await fetchSubscriptionSnapshot(force);
        // Обрабатываем конструкцию: setInfo.
        setInfo(subscription);
        // Обрабатываем конструкцию: setMatrix.
        setMatrix(tariffs);
        // Закрываем текущий блок.
      } catch (caught) {
        // Обрабатываем конструкцию: setError.
        setError(toErrorMessage(caught));
        // Закрываем текущий блок.
      } finally {
        // Обрабатываем конструкцию: setIsLoading.
        setIsLoading(false);
        // Закрываем текущий блок.
      }
      // Закрываем текущий блок.
    },
    // Выполняем операцию: [].
    []
    // Закрываем выражение или список аргументов.
  );
  // — разделитель логических блоков —

  // Обрабатываем конструкцию: const reload = useCallback(async (): Promise<void> => {….
  const reload = useCallback(async (): Promise<void> => {
    // Обрабатываем конструкцию: setIsLoading.
    if (!cacheLoaded) setIsLoading(true);
    // Ожидаем завершение асинхронной операции await load(true).
    await load(true);
    // Закрываем текущий блок.
  }, [load]);
  // — разделитель логических блоков —

  // Обрабатываем конструкцию: const add = useCallback(async (url: string): Promise<bo….
  const add = useCallback(async (url: string): Promise<boolean> => {
    // Обрабатываем конструкцию: setIsSaving.
    setIsSaving(true);
    // Обрабатываем конструкцию: setError.
    setError(null);
    // — разделитель логических блоков —

    // Пробуем выполнить блок с обработкой ошибок.
    try {
      // Сохраняем пояснение разработчика: // Ссылку сохраняет backend: без этого вызова ничего бы не
      // Ссылку сохраняет backend: без этого вызова ничего бы не
      // Сохраняем пояснение разработчика: // записалось. Результат не нужен — свежий снимок приходит и…
      // записалось. Результат не нужен — свежий снимок приходит из
      // Сохраняем пояснение разработчика: // refresh_subscription ниже.
      // refresh_subscription ниже.
      // Ожидаем завершение асинхронной операции await addSubscriptionCommand(url).
      await addSubscriptionCommand(url);
      // Сохраняем пояснение разработчика: // Список серверов подтягивается сам: кнопка VPN становится
      // Список серверов подтягивается сам: кнопка VPN становится
      // Сохраняем пояснение разработчика: // доступной сразу после подтверждения подписки.
      // доступной сразу после подтверждения подписки.
      // Обрабатываем конструкцию: const [prepared, refreshed] = await Promise.allSettled(….
      const [prepared, refreshed] = await Promise.allSettled([
        // Обрабатываем конструкцию: prepareSubscriptionServers.
        prepareSubscriptionServers(),
        // Обрабатываем конструкцию: refreshSubscriptionCommand.
        refreshSubscriptionCommand(),
        // Закрываем массив или список.
      ]);
      // — разделитель логических блоков —

      // Проверяем бизнес-условие: refreshed.status === fulfilled.
      if (refreshed.status === "fulfilled") {
        // Обрабатываем конструкцию: cachedInfo = refreshed.value.
        cachedInfo = refreshed.value;
        // Обрабатываем конструкцию: cacheLoaded = true.
        cacheLoaded = true;
        // Обрабатываем конструкцию: setInfo.
        setInfo(refreshed.value);
        // Закрываем текущий блок.
      } else if (prepared.status === "rejected") {
        // Обрабатываем конструкцию: setError.
        setError(toErrorMessage(prepared.reason));
        // Закрываем текущий блок.
      }
      // — разделитель логических блоков —

      // Возвращаем результат: true.
      return true;
      // Закрываем текущий блок.
    } catch (caught) {
      // Обрабатываем конструкцию: setError.
      setError(toErrorMessage(caught));
      // — разделитель логических блоков —

      // Возвращаем результат: false.
      return false;
      // Закрываем текущий блок.
    } finally {
      // Обрабатываем конструкцию: setIsSaving.
      setIsSaving(false);
      // Закрываем текущий блок.
    }
    // Закрываем текущий блок.
  }, []);
  // — разделитель логических блоков —

  // Обрабатываем конструкцию: const remove = useCallback(async (): Promise<void> => {….
  const remove = useCallback(async (): Promise<void> => {
    // Обрабатываем конструкцию: setIsSaving.
    setIsSaving(true);
    // — разделитель логических блоков —

    // Пробуем выполнить блок с обработкой ошибок.
    try {
      // Ожидаем завершение асинхронной операции await removeSubscriptionCommand().
      await removeSubscriptionCommand();
      // Обрабатываем конструкцию: cachedInfo = EMPTY_SUBSCRIPTION.
      cachedInfo = EMPTY_SUBSCRIPTION;
      // Обрабатываем конструкцию: cacheLoaded = true.
      cacheLoaded = true;
      // Обрабатываем конструкцию: setInfo.
      setInfo(EMPTY_SUBSCRIPTION);
      // Закрываем текущий блок.
    } catch (caught) {
      // Обрабатываем конструкцию: setError.
      setError(toErrorMessage(caught));
      // Закрываем текущий блок.
    } finally {
      // Обрабатываем конструкцию: setIsSaving.
      setIsSaving(false);
      // Закрываем текущий блок.
    }
    // Закрываем текущий блок.
  }, []);
  // — разделитель логических блоков —

  // Обрабатываем конструкцию: const refresh = useCallback(async (): Promise<void> => ….
  const refresh = useCallback(async (): Promise<void> => {
    // Проверяем бизнес-условие: isRefreshing.
    if (isRefreshing) return;
    // Обрабатываем конструкцию: setIsRefreshing.
    setIsRefreshing(true);
    // — разделитель логических блоков —

    // Пробуем выполнить блок с обработкой ошибок.
    try {
      // Объявляем переменную refreshed .
      const refreshed = await refreshSubscriptionCommand();
      // Обрабатываем конструкцию: cachedInfo = refreshed.
      cachedInfo = refreshed;
      // Обрабатываем конструкцию: cacheLoaded = true.
      cacheLoaded = true;
      // Обрабатываем конструкцию: setInfo.
      setInfo(refreshed);
      // Закрываем текущий блок.
    } catch (caught) {
      // Обрабатываем конструкцию: setError.
      setError(toErrorMessage(caught));
      // Закрываем текущий блок.
    } finally {
      // Обрабатываем конструкцию: setIsRefreshing.
      setIsRefreshing(false);
      // Закрываем текущий блок.
    }
    // Закрываем текущий блок.
  }, [isRefreshing]);
  // — разделитель логических блоков —

  // Обрабатываем конструкцию: useEffect.
  useEffect(() => {
    // Сохраняем пояснение разработчика: // Через микротаску: загрузка обновляет состояние, а вызов
    // Через микротаску: загрузка обновляет состояние, а вызов
    // Сохраняем пояснение разработчика: // напрямую в теле эффекта ломает правило react-hooks/set-st…
    // напрямую в теле эффекта ломает правило react-hooks/set-state-in-effect.
    // Обрабатываем конструкцию: queueMicrotask.
    queueMicrotask(() => {
      // Обрабатываем конструкцию: void load().
      void load();
      // Закрываем текущий блок.
    });
    // Закрываем текущий блок.
  }, [load]);
  // — разделитель логических блоков —

  // Свежие гигабайты без кнопки «Обновить»: пока хук смонтирован
  // и подписка привязана, снимок обновляется раз в минуту.
  // Обрабатываем конструкцию: useEffect.
  useEffect(() => {
    // Проверяем бизнес-условие: !cacheLoaded || info?.isLinked !== true.
    if (!cacheLoaded || info?.isLinked !== true) {
      // Завершаем функцию без возвращаемого значения.
      return;
      // Закрываем блок.
    }

    // Обрабатываем конструкцию: const timer = window.setInterval(() => { void refres….
    const timer = window.setInterval(() => {
      // Обрабатываем конструкцию: void refresh().
      void refresh();
      // Закрываем блок.
    }, 60_000);

    // Возвращаем результат: () => { window.clearInterval(timer); }.
    return () => {
      // Обрабатываем конструкцию: window.
      window.clearInterval(timer);
      // Закрываем блок.
    };
    // Закрываем блок.
  }, [refresh, info?.isLinked]);
  // — разделитель логических блоков —

  // Возвращаем результат: { info, matrix, isLoading, isSaving, isRefreshing, erro….
  return {
    // Передаём поле info в объект.
    info,
    // Передаём поле matrix в объект.
    matrix,
    // Передаём поле isLoading в объект.
    isLoading,
    // Передаём поле isSaving в объект.
    isSaving,
    // Передаём поле isRefreshing в объект.
    isRefreshing,
    // Передаём поле error в объект.
    error,
    // Передаём поле reload в объект.
    reload,
    // Передаём поле add в объект.
    add,
    // Передаём поле remove в объект.
    remove,
    // Передаём поле refresh в объект.
    refresh,
    // Закрываем текущий блок.
  };
  // Закрываем текущий блок.
}
// — разделитель логических блоков —
