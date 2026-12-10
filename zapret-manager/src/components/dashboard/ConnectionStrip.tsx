// Импортируем зависимости из модуля react.
import { memo } from "react";
// — разделитель логических блоков —

// Импортируем зависимости из модуля @/components/dashboard/CountryFlag.
import CountryFlag from "@/components/dashboard/CountryFlag";
// Импортируем зависимости из модуля @/hooks/useNetworkInfo.
import { useNetworkInfo } from "@/hooks/useNetworkInfo";
// Импортируем зависимости из модуля @/hooks/usePing.
import { usePing } from "@/hooks/usePing";
// Импортируем зависимости из модуля @/lib/constants.
import { PING_HOSTS } from "@/lib/constants";
// Импортируем зависимости из модуля @/lib/pingUtils.
import { formatPing, getPingColor, lastLatency } from "@/lib/pingUtils";
// Импортируем зависимости из модуля @/i18n.
import { useI18n } from "@/i18n";
// — разделитель логических блоков —

// Обрабатываем конструкцию: const EMPTY = —.
const EMPTY = "—";
// — разделитель логических блоков —

// Объявляем функцию ConnectionStrip.
function ConnectionStrip() {
  // Обрабатываем конструкцию: const { t } = useI18n().
  const { t } = useI18n();
  // Данные обновляются автоматически хуком (таймер и события VPN/стратегий):
  // ручная кнопка обновления больше не нужна.
  // Обрабатываем конструкцию: const { info } = useNetworkInfo().
  const { info } = useNetworkInfo();
  // Пинг стоит прямо рядом с IP-адресом в той же строке.
  // Обрабатываем конструкцию: const { history } = usePing().
  const { history } = usePing();
  // Обрабатываем конструкцию: const pingHost = PING_HOSTS[0]?.host ?? "".
  const pingHost = PING_HOSTS[0]?.host ?? "";
  // Обрабатываем конструкцию: const latency = lastLatency(history[pingHost] ?? []).
  const latency = lastLatency(history[pingHost] ?? []);
  // — разделитель логических блоков —

  // Возвращаем результат: ( <span className=flex flex-wrap items-center gap-x-3 g….
  return (
    // Обрабатываем конструкцию: <span className=flex flex-wrap items-center gap-x-3 gap….
    <span className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
      {/* Выводим текстовое содержимое в JSX. */}
      {info === null ? (
        // Рендерим самозакрывающийся элемент span.
        <span className="border-glass-border bg-glass-bg size-4 shrink-0 rounded-full border" />
      ) : (
        // Рендерим самозакрывающийся элемент CountryFlag.
        <CountryFlag
          // Обрабатываем конструкцию: countryCode.
          countryCode={info.countryCode}
          // Обрабатываем конструкцию: countryName.
          countryName={info.country}
          // Обрабатываем конструкцию: size.
          size={16}
          // Продолжаем выражение.
        />
      )}
      {/* Выводим текстовое содержимое в JSX. */}
      <span className="text-text-secondary">
        {/* Выводим текстовое содержимое в JSX. */}
        {info?.country || EMPTY}
        {/* Выводим текстовое содержимое в JSX. */}
        {info?.city === undefined ? "" : ` · ${info.city}`}
        {/* Выводим текстовое содержимое в JSX. */}
      </span>
      {/* Выводим текстовое содержимое в JSX. */}
      <span className="text-text-primary font-mono">{info?.ip || EMPTY}</span>
      {/* Пинг сразу после IP, на той же строке. */}
      {/* Выводим текстовое содержимое в JSX. */}
      <span className="flex items-center gap-1.5">
        {/* Выводим текстовое содержимое в JSX. */}
        <svg
          // Обрабатываем конструкцию: width.
          width="14"
          // Обрабатываем конструкцию: height.
          height="14"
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
      </span>
      {/* Выводим текстовое содержимое в JSX. */}
      <span className="text-text-tertiary truncate">
        {/* Выводим текстовое содержимое в JSX. */}
        {t("dashboard.connection.isp")}: {info?.isp || EMPTY}
        {/* Выводим текстовое содержимое в JSX. */}
      </span>
      {/* Выводим текстовое содержимое в JSX. */}
    </span>
    // Закрываем выражение или список аргументов.
  );
  // Закрываем текущий блок.
}
// — разделитель логических блоков —

// Обрабатываем конструкцию: export default memo(ConnectionStrip);.
export default memo(ConnectionStrip);
// — разделитель логических блоков —
