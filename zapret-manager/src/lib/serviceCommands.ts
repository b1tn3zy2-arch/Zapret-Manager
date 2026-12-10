// Импортируем зависимости из модуля @/lib/secureInvoke.
import { secureInvoke } from "@/lib/secureInvoke";
// Импортируем зависимости из модуля @/types.
import type { ProbeOutcome, ServiceConfig } from "@/types";
// — разделитель логических блоков —

// Читаем состояние движка и параметров.
// Обрабатываем конструкцию: export.
export async function fetchServiceConfig(): Promise<ServiceConfig> {
  // Возвращаем результат: secureInvoke<ServiceConfig>(get_service_config).
  return secureInvoke<ServiceConfig>("get_service_config");
  // Закрываем текущий блок.
}
// — разделитель логических блоков —

// Сохраняем игровой фильтр.
// Обрабатываем конструкцию: export.
export async function saveGameFilter(
  // Обрабатываем конструкцию: mode.
  mode: string,
  // Обрабатываем конструкцию: tcp.
  tcp: string,
  // Обрабатываем конструкцию: udp.
  udp: string
  // Закрываем выражение или список аргументов.
): Promise<void> {
  // Ожидаем завершение асинхронной операции await secureInvoke(save_game_filter, { mode, tcp, udp }).
  await secureInvoke("save_game_filter", { mode, tcp, udp });
  // Закрываем текущий блок.
}
// — разделитель логических блоков —

// Сохраняем режим YouTube WS.
// Обрабатываем конструкцию: export.
export async function saveYoutubeWsMode(mode: string): Promise<void> {
  // Ожидаем завершение асинхронной операции await secureInvoke(set_youtube_ws_mode, { mode }).
  await secureInvoke("set_youtube_ws_mode", { mode });
  // Закрываем текущий блок.
}
// — разделитель логических блоков —

// Включаем или выключаем проверку обновлений zapret.
// Обрабатываем конструкцию: export.
export async function saveCheckUpdates(enabled: boolean): Promise<void> {
  // Ожидаем завершение асинхронной операции await secureInvoke(set_check_updates, { enabled }).
  await secureInvoke("set_check_updates", { enabled });
  // Закрываем текущий блок.
}
// — разделитель логических блоков —

// Переключаем состояние списка IPSet.
// Обрабатываем конструкцию: export.
export async function saveIpsetState(state: string): Promise<void> {
  // Ожидаем завершение асинхронной операции await secureInvoke(set_ipset_state, { state }).
  await secureInvoke("set_ipset_state", { state });
  // Закрываем текущий блок.
}
// — разделитель логических блоков —

// Скачиваем свежий список IPSet.
// Обрабатываем конструкцию: export.
export async function updateIpsetList(): Promise<number> {
  // Возвращаем результат: secureInvoke<number>(update_ipset_list).
  return secureInvoke<number>("update_ipset_list");
  // Закрываем текущий блок.
}
// — разделитель логических блоков —

// Запускаем автоподбор: backend сам запускает и останавливает стратегии.
// Обрабатываем конструкцию: export.
export async function autoProbeStrategies(
  // Обрабатываем конструкцию: strategies.
  strategies: { strategyId: string; path: string; services: string[] }[],
  // Фоновый режим не трогает активную стратегию и VPN.
  options?: { background?: boolean }
  // Закрываем выражение или список аргументов.
): Promise<ProbeOutcome[]> {
  // Возвращаем результат: secureInvoke<ProbeOutcome[]>(auto_probe_strategies, { strategies, background }).
  return secureInvoke<ProbeOutcome[]>("auto_probe_strategies", {
    // Передаём список стратегий.
    strategies,
    // Фоновый подбор молча уступает пользовательским действиям.
    background: options?.background ?? false,
    // Закрываем текущий блок.
  });
  // Закрываем текущий блок.
}
// — разделитель логических блоков —

// Отменяем текущий автоподбор.
// Обрабатываем конструкцию: export.
export async function cancelAutoProbe(): Promise<void> {
  // Ожидаем завершение асинхронной операции await secureInvoke(cancel_auto_probe).
  await secureInvoke("cancel_auto_probe");
  // Закрываем текущий блок.
}
