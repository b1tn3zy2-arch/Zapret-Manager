// Импортируем зависимости из модуля react.
import { memo } from "react";
// — разделитель логических блоков —

// Импортируем зависимости из модуля @/components/dashboard/ConnectionMap.
import ConnectionMap from "@/components/dashboard/ConnectionMap";
// Импортируем зависимости из модуля @/hooks/useNetworkInfo.
import { useNetworkInfo } from "@/hooks/useNetworkInfo";
// Импортируем зависимости из модуля @/hooks/usePing.
import { usePing } from "@/hooks/usePing";
// Импортируем зависимости из модуля @/i18n.
import { useI18n } from "@/i18n";
// Импортируем зависимости из модуля @/lib/constants.
import { PING_HOSTS } from "@/lib/constants";
// Импортируем зависимости из модуля @/lib/pingUtils.
import { formatPing, getPingColor, lastLatency } from "@/lib/pingUtils";
// — разделитель логических блоков —

// Отдельная карточка карты на главном экране: карта мира с точкой
// текущего местоположения и пинг в подвале. Тексты подключения
// при этом живут обычной строкой ConnectionStrip и не дублируются.
// Объявляем функцию ConnectionMapCard.
function ConnectionMapCard() {
  // Обрабатываем конструкцию: const { t } = useI18n().
  const { t } = useI18n();
  // Обрабатываем конструкцию: const { info } = useNetworkInfo().
  const { info } = useNetworkInfo();
  // Обрабатываем конструкцию: const { history } = usePing().
  const { history } = usePing();
  // Обрабатываем конструкцию: const pingHost = PING_HOSTS[0]?.host ?? "".
  const pingHost = PING_HOSTS[0]?.host ?? "";
  // Обрабатываем конструкцию: const latency = lastLatency(history[pingHost] ?? []).
  const latency = lastLatency(history[pingHost] ?? []);
  // — разделитель логических блоков —

  // Возвращаем результат: ( <div className=border-glass-border bg-glass-bg/50 ….
  return (
    // Обрабатываем конструкцию: <div.
    <div className="border-glass-border bg-glass-bg/50 flex w-[320px] shrink-0 flex-col gap-3 rounded-2xl border px-5 py-4 backdrop-blur-md">
      {/* Выводим текстовое содержимое в JSX. */}
      <ConnectionMap
        // Обрабатываем конструкцию: lat.
        lat={info?.lat}
        // Обрабатываем конструкцию: lon.
        lon={info?.lon}
        // Обрабатываем конструкцию: countryCode.
        countryCode={info?.countryCode}
        // Обрабатываем конструкцию: className.
        className="w-full"
        // Продолжаем выражение.
      />
      {/* Выводим текстовое содержимое в JSX. */}
      <div className="border-glass-border/70 flex items-center gap-2 border-t pt-3 text-xs">
        {/* Выводим текстовое содержимое в JSX. */}
        <svg
          // Обрабатываем конструкцию: width.
          width="16"
          // Обрабатываем конструкцию: height.
          height="16"
          // Обрабатываем конструкцию: viewBox.
          viewBox="0 0 24 24"
          // Обрабатываем конструкцию: fill.
          fill={getPingColor(latency)}
          // Обрабатываем конструкцию: aria-hidden.
          aria-hidden="true"
          // Продолжаем выражение.
        >
          {/* Выводим текстовое содержимое в JSX. */}
          <rect x="3" y="15" width="3.4" height="6" rx="1" />
          {/* Выводим текстовое содержимое в JSX. */}
          <rect x="9" y="11" width="3.4" height="10" rx="1" />
          {/* Выводим текстовое содержимое в JSX. */}
          <rect x="15" y="7" width="3.4" height="14" rx="1" />
          {/* Выводим текстовое содержимое в JSX. */}
        </svg>
        {/* Выводим текстовое содержимое в JSX. */}
        <span className="text-text-secondary">
          {t("dashboard.connection.ping")}:
        </span>
        {/* Выводим текстовое содержимое в JSX. */}
        <span
          // Обрабатываем конструкцию: className.
          className="font-semibold tabular-nums"
          // Обрабатываем конструкцию: style.
          style={{ color: getPingColor(latency) }}
          // Продолжаем выражение.
        >
          {/* Выводим текстовое содержимое в JSX. */}
          {formatPing(latency)}
          {/* Выводим текстовое содержимое в JSX. */}
        </span>
        {/* Выводим текстовое содержимое в JSX. */}
      </div>
      {/* Выводим текстовое содержимое в JSX. */}
    </div>
    // Закрываем выражение или список аргументов.
  );
  // Закрываем текущий блок.
}
// — разделитель логических блоков —

// Обрабатываем конструкцию: export default memo(ConnectionMapCard);.
export default memo(ConnectionMapCard);
// — разделитель логических блоков —
