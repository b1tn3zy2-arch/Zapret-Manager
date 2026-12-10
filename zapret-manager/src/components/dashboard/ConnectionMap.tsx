// Импортируем зависимости из модуля @/lib/utils.
import { cn } from "@/lib/utils";
// Импортируем зависимости из модуля @/assets/world-map.svg.
import worldMapUrl from "@/assets/world-map.svg";
// — разделитель логических блоков —

// Объявляем интерфейс ConnectionMapProps с контрактом данных.
interface ConnectionMapProps {
  // Обрабатываем конструкцию: lat.
  lat?: number | null | undefined;
  // Обрабатываем конструкцию: lon.
  lon?: number | null | undefined;
  // Обрабатываем конструкцию: countryCode.
  countryCode?: string | undefined;
  // Обрабатываем конструкцию: className.
  className?: string;
  // Закрываем текущий блок.
}
// — разделитель логических блоков —

// Центроиды стран для случаев, когда провайдер не отдал координаты:
// точка встаёт в центр страны, а не в город.
const COUNTRY_CENTROIDS: Record<string, readonly [number, number]> = {
  // Обрабатываем конструкцию: RU.
  RU: [60.0, 90.0],
  // Обрабатываем конструкцию: US.
  US: [39.8, -98.6],
  // Обрабатываем конструкцию: DE.
  DE: [51.1, 10.4],
  // Обрабатываем конструкцию: NL.
  NL: [52.2, 5.3],
  // Обрабатываем конструкцию: FR.
  FR: [46.6, 2.5],
  // Обрабатываем конструкцию: GB.
  GB: [54.0, -2.5],
  // Обрабатываем конструкцию: FI.
  FI: [64.0, 26.0],
  // Обрабатываем конструкцию: PL.
  PL: [51.9, 19.4],
  // Обрабатываем конструкцию: TR.
  TR: [39.0, 35.2],
  // Обрабатываем конструкцию: CN.
  CN: [35.0, 104.0],
  // Обрабатываем конструкцию: JP.
  JP: [37.5, 138.0],
  // Обрабатываем конструкцию: IN.
  IN: [21.1, 78.4],
  // Обрабатываем конструкцию: BR.
  BR: [-14.2, -51.9],
  // Обрабатываем конструкцию: AU.
  AU: [-25.3, 133.8],
  // Обрабатываем конструкцию: CA.
  CA: [56.1, -106.3],
  // Обрабатываем конструкцию: ES.
  ES: [40.2, -3.6],
  // Обрабатываем конструкцию: IT.
  IT: [42.8, 12.8],
  // Обрабатываем конструкцию: SE.
  SE: [62.0, 15.0],
  // Обрабатываем конструкцию: UA.
  UA: [49.0, 31.5],
  // Обрабатываем конструкцию: KZ.
  KZ: [48.2, 66.9],
  // Закрываем текущий блок.
};
// — разделитель логических блоков —

// Географические координаты в проценты equirectangular-проекции карты.
// Обрабатываем конструкцию: const toPercent = (lat: number, lon: number) => ({.
const toPercent = (lat: number, lon: number) => ({
  // Сдвиг −3.5%: проекция BlankMap уже equirectangular, без поправки
  // точка уезжает на восток от реального места.
  // Обрабатываем конструкцию: x.
  x: Math.min(98.5, Math.max(1.5, ((lon + 180) / 360) * 100 - 3.5)),
  // Обрабатываем конструкцию: y.
  y: Math.min(97, Math.max(3, ((90 - lat) / 180) * 100)),
  // Закрываем текущий блок.
});
// — разделитель логических блоков —

// Карта мира с точкой текущего местоположения: точка плавно переезжает
// при смене IP, а не телепортируется.
// Обрабатываем конструкцию: export.
export default function ConnectionMap({
  // Обрабатываем конструкцию: lat.
  lat,
  // Обрабатываем конструкцию: lon.
  lon,
  // Обрабатываем конструкцию: countryCode.
  countryCode,
  // Обрабатываем конструкцию: className.
  className,
}: ConnectionMapProps) {
  // Реальные координаты провайдера в приоритете, центроид страны — запасной.
  // Обрабатываем конструкцию: const fallback = countryCode === undefined ? undefined : COUNTRY_CENTROIDS[countryCode.toUpperCase()].
  const fallback =
    countryCode === undefined
      ? undefined
      : COUNTRY_CENTROIDS[countryCode.toUpperCase()];
  // Обрабатываем конструкцию: const pointLat = lat ?? fallback?.[0] ?? null.
  const pointLat = lat ?? fallback?.[0] ?? null;
  // Обрабатываем конструкцию: const pointLon = lon ?? fallback?.[1] ?? null.
  const pointLon = lon ?? fallback?.[1] ?? null;
  // Обрабатываем конструкцию: const point = pointLat === null || pointLon === null ? null : toPercent(pointLat, pointLon).
  const point =
    pointLat === null || pointLon === null
      ? null
      : toPercent(pointLat, pointLon);
  // — разделитель логических блоков —

  // Возвращаем результат: ( <div aria-hidden=true className={cn( relative ….
  return (
    // Обрабатываем конструкцию: <div.
    <div
      // Обрабатываем конструкцию: aria-hidden.
      aria-hidden="true"
      // Обрабатываем конструкцию: className.
      className={cn("relative w-[300px] max-w-full flex-none", className)}
      // Обрабатываем конструкцию: style.
      style={{ aspectRatio: "913.90601 / 402.89001" }}
      // Продолжаем выражение.
    >
      {/* Выводим текстовое содержимое в JSX. */}
      <img
        // Обрабатываем конструкцию: src.
        src={worldMapUrl}
        // Обрабатываем конструкцию: alt.
        alt=""
        // Обрабатываем конструкцию: draggable.
        draggable={false}
        // Обрабатываем конструкцию: className.
        className="absolute inset-0 h-full w-full opacity-75 [filter:brightness(0)_invert(18%)]"
        // Продолжаем выражение.
      />
      {/* Выводим текстовое содержимое в JSX. */}
      {point === null ? null : (
        // Рендерим самозакрывающийся элемент span.
        <span
          // Обрабатываем конструкцию: className.
          className="absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#a78bfa] shadow-[0_0_12px_4px_rgba(124,92,255,0.75)] transition-[left,top] duration-700 ease-out"
          // Обрабатываем конструкцию: style.
          style={{ left: `${point.x}%`, top: `${point.y}%` }}
          // Продолжаем выражение.
        />
      )}
      {/* Выводим текстовое содержимое в JSX. */}
    </div>
    // Закрываем выражение или список аргументов.
  );
  // Закрываем текущий блок.
}
