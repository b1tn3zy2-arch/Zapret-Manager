// Импортируем зависимости из модуля react.
import { useCallback, useState } from "react";
// — разделитель логических блоков —

// Импортируем зависимости из модуля @/lib/serviceCommands.
import { fetchServiceConfig } from "@/lib/serviceCommands";
// Импортируем зависимости из модуля @/lib/utils.
import { toErrorMessage } from "@/lib/utils";
// Импортируем зависимости из модуля @/types.
import type { ServiceConfig } from "@/types";
// — разделитель логических блоков —

// Обрабатываем конструкцию: export.
export interface ServiceConfigState {
  // Текущее состояние движка.
  config: ServiceConfig | null;
  // Идёт сохранение.
  busy: boolean;
  // Ошибка последней операции.
  error: string | null;
  // Перечитать состояние.
  reload: () => Promise<void>;
  // Выполнить действие и перечитать состояние.
  apply: (action: () => Promise<unknown>) => Promise<void>;
  // Закрываем текущий блок.
}
// — разделитель логических блоков —

// Обрабатываем конструкцию: export.
export function useServiceConfig(): ServiceConfigState {
  // Обрабатываем конструкцию: const [config, setConfig].
  const [config, setConfig] = useState<ServiceConfig | null>(null);
  // Обрабатываем конструкцию: const [busy, setBusy].
  const [busy, setBusy] = useState(false);
  // Обрабатываем конструкцию: const [error, setError].
  const [error, setError] = useState<string | null>(null);
  // — разделитель логических блоков —

  // Обрабатываем конструкцию: const reload.
  const reload = useCallback(async () => {
    // Пробуем выполнить блок с обработкой ошибок.
    try {
      // Обрабатываем конструкцию: setConfig.
      setConfig(await fetchServiceConfig());
      // Обрабатываем конструкцию: setError.
      setError(null);
      // Закрываем текущий блок.
    } catch (caught) {
      // Обрабатываем конструкцию: setError.
      setError(toErrorMessage(caught));
      // Закрываем текущий блок.
    }
    // Закрываем текущий блок.
  }, []);
  // — разделитель логических блоков —

  // Загрузку запускает панель при открытии: это избегает лишнего
  // запроса к движку при каждом монтировании страницы.
  // Обрабатываем конструкцию: const apply.
  const apply = useCallback(
    // Обрабатываем конструкцию: async.
    async (action: () => Promise<unknown>) => {
      // Обрабатываем конструкцию: setBusy.
      setBusy(true);
      // Пробуем выполнить блок с обработкой ошибок.
      try {
        // Ожидаем завершение асинхронной операции await action().
        await action();
        // Обрабатываем конструкцию: await reload().
        await reload();
        // Закрываем текущий блок.
      } catch (caught) {
        // Обрабатываем конструкцию: setError.
        setError(toErrorMessage(caught));
        // Закрываем текущий блок.
      } finally {
        // Обрабатываем конструкцию: setBusy.
        setBusy(false);
        // Закрываем текущий блок.
      }
      // Закрываем текущий блок.
    },
    // Открываем массив.
    [reload]
    // Закрываем выражение или список аргументов.
  );

  // Возвращаем результат: { config, busy, error, reload, apply }.
  return { config, busy, error, reload, apply };
  // Закрываем текущий блок.
}
