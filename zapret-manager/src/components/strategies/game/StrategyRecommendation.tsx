// Импортируем зависимости из модуля lucide-react.
import { Sparkles } from "lucide-react";
// Импортируем зависимости из модуля react.
import { useEffect, useMemo, useState } from "react";
// Импортируем зависимости из модуля @tauri-apps/api/event.
import { listen } from "@tauri-apps/api/event";
// — разделитель логических блоков —

// Импортируем зависимости из модуля @/components/ui.
import { Badge, Button, Text } from "@/components/ui";
// Импортируем зависимости из модуля @/hooks/useNetworkInfo.
import { useNetworkInfo } from "@/hooks/useNetworkInfo";
// Импортируем зависимости из модуля @/i18n.
import { useI18n } from "@/i18n";
// Импортируем зависимости из модуля @/lib/serviceCommands.
import { autoProbeStrategies, cancelAutoProbe } from "@/lib/serviceCommands";
// Импортируем зависимости из модуля @/lib/utils.
import { toErrorMessage } from "@/lib/utils";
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
// Импортируем зависимости из модуля @/types.
import type { AutoProbeEvent, ProbeOutcome } from "@/types";
// — разделитель логических блоков —

// Обрабатываем конструкцию: interface Recommendation.
interface Recommendation {
  // Обрабатываем конструкцию: name.
  name: string;
  // Обрабатываем конструкцию: score.
  score: number;
  // Закрываем текущий блок.
}
// — разделитель логических блоков —

// Объявляем функцию bestStrategy.
function bestStrategy(
  // Обрабатываем конструкцию: strategies.
  strategies: { id: string; name: string }[],
  // Обрабатываем конструкцию: ratings.
  ratings: Record<string, { samples: number; ratingScore: number | null }>
  // Закрываем выражение или список аргументов.
): Recommendation | null {
  // Обрабатываем конструкцию: let winner.
  let winner: Recommendation | null = null;

  // Перебираем элементы коллекции strategies.
  for (const strategy of strategies) {
    // Обрабатываем конструкцию: const record.
    const record = ratings[strategy.id];

    // Без замеров или оценки рекомендации нет.
    if (!record || record.samples === 0 || record.ratingScore === null) {
      // Переходим к следующей итерации цикла.
      continue;
      // Закрываем текущий блок.
    }

    // Берём стратегию с максимальным рейтингом.
    if (winner === null || record.ratingScore > winner.score) {
      // Обрабатываем конструкцию: winner.
      winner = { name: strategy.name, score: record.ratingScore };
      // Закрываем текущий блок.
    }
    // Закрываем текущий блок.
  }

  // Возвращаем результат: winner.
  return winner;
  // Закрываем текущий блок.
}
// — разделитель логических блоков —

// Сортируем результаты автоподбора: сначала YouTube, потом Discord.
function rankOutcomes(outcomes: ProbeOutcome[]): ProbeOutcome[] {
  // Возвращаем результат: [...outcomes].sort(…).
  return [...outcomes].sort((left, right) => {
    // Сравниваем YouTube.
    if (left.youtube !== right.youtube) {
      // Возвращаем результат: left.youtube ? -1 : 1.
      return left.youtube ? -1 : 1;
      // Закрываем текущий блок.
    }

    // Сравниваем Discord.
    if (left.discord !== right.discord) {
      // Возвращаем результат: left.discord ? -1 : 1.
      return left.discord ? -1 : 1;
      // Закрываем текущий блок.
    }

    // Остальное решает число доступных сервисов.
    return right.reachable - left.reachable;
    // Закрываем текущий блок.
  });
  // Закрываем текущий блок.
}
// — разделитель логических блоков —

// Обрабатываем конструкцию: export.
export default function StrategyRecommendation() {
  // Обрабатываем конструкцию: const { t }.
  const { t } = useI18n();
  // Обрабатываем конструкцию: const { info }.
  const { info } = useNetworkInfo();
  // Обрабатываем конструкцию: const strategies.
  const strategies = useStrategiesStore((state) => state.strategies);
  // Обрабатываем конструкцию: const ratings.
  const ratings = useStrategyRatingStore((state) => state.records);
  // Обрабатываем конструкцию: const setAutoProbing.
  const setAutoProbing = useAppStore((state) => state.setAutoProbing);
  // Обрабатываем конструкцию: const [running, setRunning].
  const [running, setRunning] = useState(false);
  // Обрабатываем конструкцию: const [progress, setProgress].
  const [progress, setProgress] = useState<{
    // Обрабатываем конструкцию: index: number.
    index: number;
    // Обрабатываем конструкцию: total: number.
    total: number;
    // Обрабатываем конструкцию: name: string.
    name: string;
    // Закрываем текущий блок.
  } | null>(null);
  // Обрабатываем конструкцию: const [outcomes, setOutcomes].
  const [outcomes, setOutcomes] = useState<ProbeOutcome[] | null>(null);
  // Обрабатываем конструкцию: const [probeError, setProbeError].
  const [probeError, setProbeError] = useState<string | null>(null);
  // — разделитель логических блоков —

  // Сопоставление id и имени для событий прогресса.
  const names = useMemo(() => {
    // Обрабатываем конструкцию: const map.
    const map = new Map<string, string>();
    // Перебираем элементы коллекции strategies.
    for (const strategy of strategies) {
      // Обрабатываем конструкцию: map.set.
      map.set(strategy.id, strategy.name);
      // Закрываем текущий блок.
    }

    // Возвращаем результат: map.
    return map;
    // Закрываем текущий блок.
  }, [strategies]);
  // — разделитель логических блоков —

  // Подписка на прогресс автоподбора.
  useEffect(() => {
    // Без активного подбора слушатель не нужен.
    if (!running) {
      // Завершаем функцию без возвращаемого значения.
      return;
      // Закрываем текущий блок.
    }

    // Обрабатываем конструкцию: const subscription.
    const subscription = listen<AutoProbeEvent>("auto-probe", (event) => {
      // Обрабатываем конструкцию: const payload.
      const payload = event.payload;
      // Показываем только начало проверки очередной стратегии.
      if (payload.stage !== "start" || payload.strategyId === undefined) {
        // Завершаем функцию без возвращаемого значения.
        return;
        // Закрываем текущий блок.
      }

      // Обрабатываем конструкцию: setProgress.
      setProgress({
        // Обрабатываем конструкцию: index.
        index: (payload.index ?? 0) + 1,
        // Обрабатываем конструкцию: total.
        total: payload.total ?? 0,
        // Обрабатываем конструкцию: name.
        name: names.get(payload.strategyId) ?? payload.strategyId,
        // Закрываем текущий блок.
      });
      // Закрываем текущий блок.
    });

    // Возвращаем результат: () => { void subscription.then((unlisten) => unlisten()); }.
    return () => {
      // Отписываемся от события.
      void subscription.then((unlisten) => unlisten());
      // Закрываем текущий блок.
    };
    // Закрываем текущий блок.
  }, [names, running]);
  // — разделитель логических блоков —

  // Обрабатываем конструкцию: const best.
  const best = useMemo(
    // Объявляем функцию-обработчик или стрелочную функцию.
    () => bestStrategy(strategies, ratings),
    // Открываем массив.
    [ratings, strategies]
    // Закрываем выражение или список аргументов.
  );
  // Обрабатываем конструкцию: const ranked.
  const ranked = useMemo(
    // Выполняем операцию: () => (outcomes === null ? null : rankOutcomes(outcomes)).
    () => (outcomes === null ? null : rankOutcomes(outcomes)),
    // Выполняем операцию: [outcomes].
    [outcomes]
    // Закрываем выражение или список аргументов.
  );
  // Обрабатываем конструкцию: const top.
  const top = ranked?.[0] ?? null;
  // Обрабатываем конструкцию: const isp.
  const isp = (info?.isp ?? "").trim();
  // Обрабатываем конструкцию: const percent.
  const percent =
    // Обрабатываем конструкцию: progress === null || progress.total === 0.
    progress === null || progress.total === 0
      ? // Продолжаем предыдущую конструкцию.
        // Выполняем операцию: 0.
        0
      : // Продолжаем предыдущую конструкцию.
        // Выполняем операцию: Math.round((progress.index / progress.total) * 100).
        Math.round((progress.index / progress.total) * 100);
  // — разделитель логических блоков —

  // Запуск подбора.
  const startProbe = async (): Promise<void> => {
    // Пустой список проверять нечего.
    if (running || strategies.length === 0) {
      // Завершаем функцию без возвращаемого значения.
      return;
      // Закрываем текущий блок.
    }

    // Обрабатываем конструкцию: setRunning.
    setRunning(true);
    // Обрабатываем конструкцию: setOutcomes.
    setOutcomes(null);
    // Обрабатываем конструкцию: setProbeError.
    setProbeError(null);
    // События стратегий не должны переключать карточки во время проверки.
    setAutoProbing(true);

    // Пробуем выполнить блок с обработкой ошибок.
    try {
      // Запускаем перебор всех стратегий.
      setOutcomes(
        // Обрабатываем конструкцию: await autoProbeStrategies(…).
        await autoProbeStrategies(
          // Передаём стратегии с путями и сервисами.
          strategies.map((strategy) => ({
            // Обрабатываем конструкцию: strategyId.
            strategyId: strategy.id,
            // Обрабатываем конструкцию: path.
            path: strategy.path,
            // Обрабатываем конструкцию: services.
            services: strategy.services,
            // Закрываем текущий блок.
          }))
          // Закрываем выражение или список аргументов.
        )
        // Закрываем выражение или список аргументов.
      );
      // После подбора перечитываем замеры, чтобы карточки показали данные.
      await loadStrategyRatings(
        // Обрабатываем конструкцию: strategies.map(…).
        strategies.map((strategy) => ({
          // Обрабатываем конструкцию: id.
          id: strategy.id,
          // Обрабатываем конструкцию: path.
          path: strategy.path,
          // Закрываем текущий блок.
        }))
        // Закрываем выражение или список аргументов.
      );
      // Закрываем текущий блок.
    } catch (caught) {
      // Обрабатываем конструкцию: setProbeError.
      setProbeError(toErrorMessage(caught));
      // Закрываем текущий блок.
    } finally {
      // Обрабатываем конструкцию: setRunning.
      setRunning(false);
      // Обрабатываем конструкцию: setProgress.
      setProgress(null);
      // Обрабатываем конструкцию: setAutoProbing.
      setAutoProbing(false);
      // Закрываем текущий блок.
    }
    // Закрываем текущий блок.
  };
  // — разделитель логических блоков —

  // Обрабатываем конструкцию: return.
  return (
    // Обрабатываем конструкцию: <div className=border-border bg-bg-secondary flex flex-col gap-3 rounded-xl border p-4>.
    <div className="border-border bg-bg-secondary flex flex-col gap-3 rounded-xl border p-4">
      {/* Рекомендация по замерам. */}
      <div className="flex items-start gap-3">
        {/* Выводим текстовое содержимое в JSX. */}
        <Sparkles
          // Выполняем операцию: aria-hidden="true".
          aria-hidden="true"
          // Обрабатываем конструкцию: className="text-accent-primary mt-0.5 size-4 shrink-0".
          className="text-accent-primary mt-0.5 size-4 shrink-0"
          // Продолжаем выражение.
        />
        {/* Выводим текстовое содержимое в JSX. */}
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          {/* Выводим текстовое содержимое в JSX. */}
          <Text size="sm" className="text-text-primary">
            {/* Выводим текстовое содержимое в JSX. */}
            {best === null
              ? // Продолжаем предыдущую конструкцию.
                // Выполняем операцию: t("strategies.page.recommendEmpty").
                t("strategies.page.recommendEmpty")
              : // Продолжаем предыдущую конструкцию.
                // Обрабатываем конструкцию: isp === "".
                isp === ""
                ? // Продолжаем предыдущую конструкцию.
                  // Выполняем операцию: t("strategies.page.recommendNoIsp", { name: best.name }).
                  t("strategies.page.recommendNoIsp", { name: best.name })
                : // Продолжаем предыдущую конструкцию.
                  // Выполняем операцию: t("strategies.page.recommend", { isp, name: best.name })}.
                  t("strategies.page.recommend", { isp, name: best.name })}
            {/* Выводим текстовое содержимое в JSX. */}
          </Text>
          {/* Выводим текстовое содержимое в JSX. */}
          {best !== null ? (
            // Обрабатываем конструкцию: <Text variant=caption size=sm className=text-text-tertiary>.
            <Text variant="caption" size="sm" className="text-text-tertiary">
              {/* Выводим текстовое содержимое в JSX. */}
              {t("strategies.page.recommendHint", { score: best.score })}
              {/* Выводим текстовое содержимое в JSX. */}
            </Text>
          ) : // Закрываем выражение или список аргументов.
          // Выполняем операцию: null}.
          null}
          {/* Закрываем выражение или список аргументов. */}
        </div>
        {/* Кнопка автоподбора. */}
        {running ? (
          // Обрабатываем конструкцию: <Button variant=secondary size=sm onClick={() => void cancelAutoProbe()}>.
          <Button
            // Обрабатываем конструкцию: variant="secondary".
            variant="secondary"
            // Обрабатываем конструкцию: size="sm".
            size="sm"
            // Обрабатываем конструкцию: onClick={() => void cancelAutoProbe()}.
            onClick={() => void cancelAutoProbe()}
            // Продолжаем выражение.
          >
            {/* Выводим текстовое содержимое в JSX. */}
            {t("strategies.page.probeCancel")}
            {/* Выводим текстовое содержимое в JSX. */}
          </Button>
        ) : (
          // Закрываем выражение или список аргументов.
          // Закрываем выражение или список аргументов.
          // Закрываем выражение или список аргументов.
          // Закрываем выражение или список аргументов.
          // Обрабатываем конструкцию: <Button variant=secondary size=sm onClick={() => void startProbe()} disabled={strategies.length === 0}>.
          <Button
            // Обрабатываем конструкцию: variant="secondary".
            variant="secondary"
            // Обрабатываем конструкцию: size="sm".
            size="sm"
            // Обрабатываем конструкцию: onClick={() => void startProbe()}.
            onClick={() => void startProbe()}
            // Обрабатываем конструкцию: disabled={strategies.length === 0}.
            disabled={strategies.length === 0}
            // Продолжаем выражение.
          >
            {/* Выводим текстовое содержимое в JSX. */}
            {t("strategies.page.probe")}
            {/* Выводим текстовое содержимое в JSX. */}
          </Button>
          // Закрываем выражение или список аргументов.
        )}
        {/* Закрываем выражение или список аргументов. */}
      </div>
      {/* Прогресс подбора. */}
      {running ? (
        // Обрабатываем конструкцию: <div className=flex flex-col gap-1.5>.
        <div className="flex flex-col gap-1.5">
          {/* Текущая стратегия. */}
          <Text variant="caption" size="sm" className="text-text-secondary">
            {/* Выводим текстовое содержимое в JSX. */}
            {progress === null
              ? // Продолжаем предыдущую конструкцию.
                // Выполняем операцию: t("strategies.page.probePreparing").
                t("strategies.page.probePreparing")
              : // Продолжаем предыдущую конструкцию.
                // Выполняем операцию: t("strategies.page.probeProgress", {.
                t("strategies.page.probeProgress", {
                  // Обрабатываем конструкцию: name: progress.name.
                  name: progress.name,
                  // Обрабатываем конструкцию: index: progress.index.
                  index: progress.index,
                  // Обрабатываем конструкцию: total: progress.total.
                  total: progress.total,
                  // Закрываем текущий блок.
                })}
            {/* Выводим текстовое содержимое в JSX. */}
          </Text>
          {/* Полоса прогресса. */}
          <div className="bg-glass-hover h-1.5 w-full overflow-hidden rounded-full">
            {/* Заполнение. */}
            <div
              // Обрабатываем конструкцию: className.
              className="bg-accent-primary h-full rounded-full transition-[width] duration-300"
              // Обрабатываем конструкцию: style.
              style={{ width: `${percent}%` }}
              // Продолжаем выражение.
            />
            {/* Закрываем выражение или список аргументов. */}
          </div>
          {/* Обрабатываем конструкцию: </div>. */}
        </div>
      ) : // Закрываем выражение или список аргументов.
      // Выполняем операцию: null}.
      null}
      {/* Результаты подбора. */}
      {top !== null ? (
        // Обрабатываем конструкцию: <div className=flex flex-col gap-1>.
        <div className="flex flex-col gap-1">
          {/* Победитель. */}
          <Text size="sm" className="text-text-primary">
            {/* Выводим текстовое содержимое в JSX. */}
            {t("strategies.page.probeBest", {
              // Выполняем операцию: name: names.get(top.strategyId) ?? top.strategyId.
              name: names.get(top.strategyId) ?? top.strategyId,
              // Закрываем текущий блок.
            })}
            {/* Выводим текстовое содержимое в JSX. */}
          </Text>
          {/* Чипы сервисов. */}
          <div className="flex flex-wrap gap-2">
            {/* YouTube. */}
            <Badge variant={top.youtube ? "success" : "neutral"}>
              {/* Выполняем операцию: YouTube {top.youtube ? "✓" : "✗"}. */}
              YouTube {top.youtube ? "✓" : "✗"}
              {/* Обрабатываем конструкцию: </Badge>. */}
            </Badge>
            {/* Discord. */}
            <Badge variant={top.discord ? "success" : "neutral"}>
              {/* Выполняем операцию: Discord {top.discord ? "✓" : "✗"}. */}
              Discord {top.discord ? "✓" : "✗"}
              {/* Обрабатываем конструкцию: </Badge>. */}
            </Badge>
            {/* Закрываем выражение или список аргументов. */}
          </div>
          {/* Следующие кандидаты: видно, что проверка действительно прошла. */}
          {ranked !== null && ranked.length > 1 ? (
            // Обрабатываем конструкцию: <div className=flex flex-wrap gap-2>.
            <div className="flex flex-wrap gap-2">
              {/* Выводим ещё три результата. */}
              {ranked.slice(1, 4).map((item) => (
                // Показываем имя и доступность сервисов.
                <Badge key={item.strategyId} variant="neutral">
                  {/* Выводим текстовое содержимое в JSX. */}
                  {names.get(item.strategyId) ?? item.strategyId}: YT{" "}
                  {/* Выводим текстовое содержимое в JSX. */}
                  {item.youtube ? "✓" : "✗"} DS {item.discord ? "✓" : "✗"}
                  {/* Выводим текстовое содержимое в JSX. */}
                </Badge>
                // Закрываем выражение или список аргументов.
              ))}
              {/* Закрываем выражение или список аргументов. */}
            </div>
          ) : // Закрываем выражение или список аргументов.
          // Выполняем операцию: null}.
          null}
          {/* Обрабатываем конструкцию: </div>. */}
        </div>
      ) : // Закрываем выражение или список аргументов.
      // Выполняем операцию: null}.
      null}
      {/* Ошибка подбора. */}
      {probeError !== null ? (
        // Обрабатываем конструкцию: <Text variant=caption size=sm className=text-accent-danger>.
        <Text variant="caption" size="sm" className="text-accent-danger">
          {/* Выводим текстовое содержимое в JSX. */}
          {t("strategies.page.probeFailed", { error: probeError })}
          {/* Выводим текстовое содержимое в JSX. */}
        </Text>
      ) : // Закрываем выражение или список аргументов.
      // Выполняем операцию: null}.
      null}
      {/* Закрываем выражение или список аргументов. */}
    </div>
    // Закрываем выражение или список аргументов.
  );
  // Закрываем текущий блок.
}
