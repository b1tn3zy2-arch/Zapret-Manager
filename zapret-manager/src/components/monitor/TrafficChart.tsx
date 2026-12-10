// Импортируем зависимости из модуля @/i18n.
import { useI18n } from "@/i18n";
// Импортируем зависимости из модуля @/components/shared/GlassPanel.
import { GlassPanel } from "@/components/shared/GlassPanel";
// Импортируем зависимости из модуля @/hooks/useTrafficCanvas.
import { useTrafficCanvas } from "@/hooks/useTrafficCanvas";
// Импортируем зависимости из модуля @/lib/constants.
import {
  // Подключаем именованный импорт MONITOR_BUFFER_SIZE.
  MONITOR_BUFFER_SIZE,
  // Подключаем именованный импорт MONITOR_INTERVAL_MS.
  MONITOR_INTERVAL_MS,
  // Подключаем именованный импорт TRAFFIC_CHART_HEIGHT.
  TRAFFIC_CHART_HEIGHT,
  // Закрываем текущий блок.
} from "@/lib/constants";
// Импортируем зависимости из модуля @/lib/trafficUtils.
import { formatSpeed } from "@/lib/trafficUtils";
// Импортируем зависимости из модуля react.
import { useRef } from "react";
// Импортируем зависимости из модуля react.
import type { RefObject } from "react";
// Импортируем зависимости из модуля @/types.
import type { TrafficKey, TrafficPoint } from "@/types";
// — разделитель логических блоков —

// Обрабатываем конструкцию: export.
export interface TrafficChartProps {
  // Обрабатываем конструкцию: buffer.
  buffer: RefObject<TrafficPoint[]>;
  // Обрабатываем конструкцию: dataKey.
  dataKey: TrafficKey;
  // Обрабатываем конструкцию: label.
  label: string;
  // Обрабатываем конструкцию: color.
  color: string;
  // Обрабатываем конструкцию: isPaused.
  isPaused: boolean;
  // Обрабатываем конструкцию: height.
  height?: number;
  // Обрабатываем конструкцию: canvasRef.
  canvasRef?: RefObject<HTMLCanvasElement | null>;
  // Закрываем текущий блок.
}
// — разделитель логических блоков —

// Объявляем функцию TrafficChart.
function TrafficChart({
  // Обрабатываем конструкцию: buffer.
  buffer,
  // Обрабатываем конструкцию: dataKey.
  dataKey,
  // Обрабатываем конструкцию: label.
  label,
  // Обрабатываем конструкцию: color.
  color,
  // Обрабатываем конструкцию: isPaused.
  isPaused,
  // Обрабатываем конструкцию: height.
  height = TRAFFIC_CHART_HEIGHT,
  // Обрабатываем конструкцию: canvasRef.
  canvasRef,
  // Закрываем текущий блок.
}: TrafficChartProps) {
  // Обрабатываем конструкцию: const { t } = useI18n().
  const { t } = useI18n();
  // Обрабатываем конструкцию: const localRef = useRef<HTMLCanvasElement | null>(null).
  const localRef = useRef<HTMLCanvasElement | null>(null);
  // Обрабатываем конструкцию: const targetRef = canvasRef ?? localRef.
  const targetRef = canvasRef ?? localRef;
  // — разделитель логических блоков —

  // Обрабатываем конструкцию: const { currentValue, averageValue, peakValue } = useTrafficCanvas({ buffer, can….
  const { currentValue, averageValue, peakValue } = useTrafficCanvas({
    // Передаём поле buffer в объект.
    buffer,
    // Обрабатываем конструкцию: canvasRef.
    canvasRef: targetRef,
    // Передаём поле dataKey в объект.
    dataKey,
    // Передаём поле color в объект.
    color,
    // Передаём поле height в объект.
    height,
    // Обрабатываем конструкцию: paused.
    paused: isPaused,
    // Закрываем текущий блок.
  });
  // — разделитель логических блоков —

  // Длина окна графика в секундах.
  const windowSeconds = Math.round(
    // Выполняем операцию: (MONITOR_INTERVAL_MS * MONITOR_BUFFER_SIZE) / 1000.
    (MONITOR_INTERVAL_MS * MONITOR_BUFFER_SIZE) / 1000
    // Закрываем выражение или список аргументов.
  );
  // Возвращаем результат: ( <GlassPanel padding=md className=flex flex-col gap-2>….
  return (
    // Обрабатываем конструкцию: <GlassPanel padding=md className=flex flex-col gap-2>.
    <GlassPanel padding="md" className="flex flex-col gap-2.5">
      {/* Выводим текстовое содержимое в JSX. */}
      <div className="flex items-start justify-between gap-3">
        {/* Выводим текстовое содержимое в JSX. */}
        <div className="flex min-w-0 flex-col gap-1">
          {/* Выводим текстовое содержимое в JSX. */}
          <span className="text-text-secondary flex items-center gap-2 text-xs font-medium">
            {/* Живой индикатор: цвет совпадает с линией графика. */}
            <span
              // Обрабатываем конструкцию: aria-hidden.
              aria-hidden="true"
              // Обрабатываем конструкцию: className.
              className={
                // Выполняем операцию: isPaused.
                isPaused
                  ? // Продолжаем предыдущую конструкцию.
                    // Выполняем операцию: "size-1.5 rounded-full opacity-40".
                    "size-1.5 rounded-full opacity-40"
                  : // Продолжаем предыдущую конструкцию.
                    // Выполняем операцию: "size-1.5 animate-pulse rounded-full".
                    "size-1.5 animate-pulse rounded-full"
                // Закрываем текущий блок.
              }
              // Обрабатываем конструкцию: style.
              style={{ backgroundColor: color }}
              // Продолжаем выражение.
            />
            {/* Выводим текстовое содержимое в JSX. */}
            {label}
            {/* Выводим текстовое содержимое в JSX. */}
          </span>
          {/* — разделитель логических блоков — */}

          {/* Выводим текстовое содержимое в JSX. */}
          <span className="text-text-tertiary text-[10px]">
            {/* Выводим текстовое содержимое в JSX. */}
            {t("monitor.chart.window", { seconds: windowSeconds })}
            {/* Выводим текстовое содержимое в JSX. */}
          </span>
          {/* Выводим текстовое содержимое в JSX. */}
        </div>
        {/* — разделитель логических блоков — */}

        {/* Текущая скорость — главная цифра карточки. */}
        <div className="flex shrink-0 flex-col items-end gap-0.5">
          {/* Выводим текстовое содержимое в JSX. */}
          <span
            // Обрабатываем конструкцию: className="text-xl leading-none font-bold tabular-nums".
            className="text-xl leading-none font-bold tabular-nums"
            // Обрабатываем конструкцию: style={{ color }}.
            style={{ color }}
            // Продолжаем выражение.
          >
            {/* Выводим текстовое содержимое в JSX. */}
            {formatSpeed(currentValue)}
            {/* Выводим текстовое содержимое в JSX. */}
          </span>
          {/* Выводим текстовое содержимое в JSX. */}
          <span className="text-text-tertiary text-[10px] tracking-wide uppercase">
            {/* Выводим текстовое содержимое в JSX. */}
            {t("monitor.live")}
            {/* Выводим текстовое содержимое в JSX. */}
          </span>
          {/* Выводим текстовое содержимое в JSX. */}
        </div>
        {/* Выводим текстовое содержимое в JSX. */}
      </div>
      {/* — разделитель логических блоков — */}

      {/* Выводим текстовое содержимое в JSX. */}
      <canvas
        // Обрабатываем конструкцию: ref.
        ref={targetRef}
        // Обрабатываем конструкцию: role.
        role="img"
        // Обрабатываем конструкцию: aria-label.
        aria-label={t("monitor.chart.aria", {
          // Передаём поле label в объект.
          label,
          // Обрабатываем конструкцию: value.
          value: formatSpeed(currentValue),
          // Закрываем текущий блок.
        })}
        // Обрабатываем конструкцию: className.
        className="block w-full rounded-lg"
        // Обрабатываем конструкцию: style.
        style={{ height: `${height}px` }}
        // Продолжаем выражение.
      />
      {/* — разделитель логических блоков — */}

      {/* Среднее и пик за окно: цифры не перекрывают график. */}
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-[10px]">
        {/* Выводим текстовое содержимое в JSX. */}
        <span className="text-text-tertiary">
          {/* Выводим текстовое содержимое в JSX. */}
          {t("monitor.chart.average")}{" "}
          {/* Обрабатываем конструкцию: <span className="text-text-secondary font-medium tabular-nums">. */}
          <span className="text-text-secondary font-medium tabular-nums">
            {/* Выводим текстовое содержимое в JSX. */}
            {formatSpeed(averageValue)}
            {/* Выводим текстовое содержимое в JSX. */}
          </span>
          {/* Выводим текстовое содержимое в JSX. */}
        </span>
        {/* — разделитель логических блоков — */}

        {/* Выводим текстовое содержимое в JSX. */}
        <span className="text-text-tertiary">
          {/* Выводим текстовое содержимое в JSX. */}
          {t("monitor.chart.peak")}{" "}
          {/* Обрабатываем конструкцию: <span className="font-medium tabular-nums" style={{ color }}>. */}
          <span className="font-medium tabular-nums" style={{ color }}>
            {/* Выводим текстовое содержимое в JSX. */}
            {formatSpeed(peakValue)}
            {/* Выводим текстовое содержимое в JSX. */}
          </span>
          {/* Выводим текстовое содержимое в JSX. */}
        </span>
        {/* — разделитель логических блоков — */}

        {/* Выводим текстовое содержимое в JSX. */}
        {isPaused ? (
          // Обрабатываем конструкцию: <span className=text-text-tertiary text-[10px] uppercas….
          <span className="text-accent-warning text-[10px] uppercase">
            {/* Выводим текстовое содержимое в JSX. */}
            {t("monitor.chart.frozen")}
            {/* Выводим текстовое содержимое в JSX. */}
          </span>
        ) : // Закрываем выражение или список аргументов.
        // Продолжаем предыдущую конструкцию.
        null}
        {/* Выводим текстовое содержимое в JSX. */}
      </div>
      {/* Выводим текстовое содержимое в JSX. */}
    </GlassPanel>
    // Закрываем выражение или список аргументов.
  );
  // Закрываем текущий блок.
}
// — разделитель логических блоков —

// Обрабатываем конструкцию: export default TrafficChart;.
export default TrafficChart;
// — разделитель логических блоков —
