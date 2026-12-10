// Состояние движка и параметров zapret для страницы сервиса.
// Обрабатываем конструкцию: export.
export interface ServiceConfig {
  // Версия пакета стратегий.
  version: string;
  // Режим игрового фильтра: disabled | all | tcp | udp.
  gameFilterMode: string;
  // TCP-диапазон игрового фильтра.
  gameFilterTcp: string;
  // UDP-диапазон игрового фильтра.
  gameFilterUdp: string;
  // Состояние списка IPSet: loaded | none | any.
  ipsetState: string;
  // Режим YouTube WS: disabled | ws-fake | ws-disorder | ws-disorder2.
  youtubeWsMode: string;
  // Включена ли проверка обновлений zapret.
  checkUpdates: boolean;
  // Состояние службы zapret.
  zapretService: string;
  // Состояние службы WinDivert.
  windivertService: string;
  // Запущен ли winws/winws2.
  winwsRunning: boolean;
  // Закрываем текущий блок.
}

// Результат проверки одной стратегии в автоподборе.
export interface ProbeOutcome {
  // Идентификатор стратегии.
  strategyId: string;
  // Сколько сервисов ответило.
  reachable: number;
  // Сколько сервисов проверялось.
  total: number;
  // Открывается ли YouTube.
  youtube: boolean;
  // Открывается ли Discord.
  discord: boolean;
  // Закрываем текущий блок.
}

// Событие прогресса автоподбора.
export interface AutoProbeEvent {
  // Стадия: start | done | finished.
  stage: "start" | "done" | "finished";
  // Индекс текущей стратегии.
  index?: number;
  // Всего стратегий.
  total?: number;
  // Идентификатор стратегии.
  strategyId?: string;
  // Закрываем текущий блок.
}
