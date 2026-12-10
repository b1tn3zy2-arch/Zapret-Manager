// Импортируем зависимости из модуля lucide-react.
import {
  // Подключаем именованный импорт Cable.
  Cable,
  // Подключаем именованный импорт Gamepad2.
  Gamepad2,
  // Подключаем именованный импорт RefreshCw.
  RefreshCw,
  // Подключаем именованный импорт ShieldCheck.
  ShieldCheck,
  // Подключаем именованный импорт Sparkles.
  Sparkles,
  // Подключаем именованный импорт SquareArrowOutUpRight.
  SquareArrowOutUpRight,
  // Подключаем именованный импорт LucideIcon.
  type LucideIcon,
  // Закрываем текущий блок.
} from "lucide-react";
// — разделитель логических блоков —

// Импортируем зависимости из модуля @/components/ui.
import { Card, Heading, Text } from "@/components/ui";
// Импортируем зависимости из модуля @/i18n.
import type { Translate, TranslationKey } from "@/i18n";
// — разделитель логических блоков —

// Обрабатываем конструкцию: const FEATURES ...
const FEATURES: { key: TranslationKey; icon: LucideIcon }[] = [
  // Выводим текстовое содержимое в JSX.
  { key: "about.featureDpi", icon: ShieldCheck },
  // Выводим текстовое содержимое в JSX.
  { key: "about.featureVpn", icon: Cable },
  // Выводим текстовое содержимое в JSX.
  { key: "about.featureGames", icon: Gamepad2 },
  // Выводим текстовое содержимое в JSX.
  { key: "about.featureStrategies", icon: RefreshCw },
  // Выводим текстовое содержимое в JSX.
  { key: "about.featureAutoUpdate", icon: Sparkles },
  // Выводим текстовое содержимое в JSX.
  { key: "about.featurePortable", icon: SquareArrowOutUpRight },
  // Закрываем массив или коллекцию.
];
// — разделитель логических блоков —

// Обрабатываем конструкцию: export.
export interface AboutDescriptionCardProps {
  // Обрабатываем конструкцию: t.
  t: Translate;
  // Закрываем текущий блок.
}
// — разделитель логических блоков —

// Обрабатываем конструкцию: export.
export default function AboutDescriptionCard({ t }: AboutDescriptionCardProps) {
  // Возвращаем результат.
  return (
    // Обрабатываем конструкцию: <Card className="flex flex-col gap-4" padding="lg">.
    <Card className="flex flex-col gap-4" padding="lg">
      {/* Обрабатываем конструкцию: <div className="flex flex-col gap-1">. */}
      <div className="flex flex-col gap-1">
        {/* Обрабатываем конструкцию: <Heading level={2}>{t("about.aboutTitle")}</Heading>. */}
        <Heading level={2}>{t("about.aboutTitle")}</Heading>
        {/* Обрабатываем конструкцию: <Text variant="body" size="sm" className="text-text-secondary">. */}
        <Text variant="body" size="sm" className="text-text-secondary">
          {/* Выводим текстовое содержимое в JSX. */}
          {t("about.appDescription")}
          {/* Обрабатываем конструкцию: </Text>. */}
        </Text>
        {/* Обрабатываем конструкцию: </div>. */}
      </div>

      {/* Обрабатываем конструкцию: <Text variant="label" className="text-text-primary">. */}
      <Text variant="label" className="text-text-primary">
        {/* Выводим текстовое содержимое в JSX. */}
        {t("about.features")}
        {/* Обрабатываем конструкцию: </Text>. */}
      </Text>

      {/* Обрабатываем конструкцию: <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">. */}
      <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {/* Выводим текстовое содержимое в JSX. */}
        {FEATURES.map((feature) => {
          // Объявляем переменную Icon .
          const Icon = feature.icon;
          // Возвращаем результат: (.
          return (
            // Обрабатываем конструкцию: <li.
            <li
              // Обрабатываем конструкцию: key={feature.key}.
              key={feature.key}
              // Обрабатываем конструкцию: className="border-glass-border bg-glass-bg flex items-start ga.
              className="border-glass-border bg-glass-bg flex items-center gap-3 rounded-xl border p-3"
              // Продолжаем выражение.
            >
              {/* Обрабатываем конструкцию: <span. */}
              <span
                // Обрабатываем конструкцию: className="text-accent-primary bg-accent-primary/10 flex size-.
                className="text-accent-primary bg-accent-primary/10 flex size-9 shrink-0 items-center justify-center rounded-lg"
                // Выполняем операцию: aria-hidden="true".
                aria-hidden="true"
                // Продолжаем выражение.
              >
                {/* Обрабатываем конструкцию: <Icon className="size-4" strokeWidth={2} />. */}
                <Icon className="size-4" strokeWidth={2} />
                {/* Обрабатываем конструкцию: </span>. */}
              </span>
              {/* Обрабатываем конструкцию: <Text variant="body" size="sm" className="text-text-primary">. */}
              <Text variant="body" size="sm" className="text-text-primary">
                {/* Выводим текстовое содержимое в JSX. */}
                {t(feature.key)}
                {/* Обрабатываем конструкцию: </Text>. */}
              </Text>
              {/* Обрабатываем конструкцию: </li>. */}
            </li>
            // Закрываем выражение или список аргументов.
          );
          // Закрываем текущий блок.
        })}
        {/* Обрабатываем конструкцию: </ul>. */}
      </ul>
      {/* Обрабатываем конструкцию: </Card>. */}
    </Card>
    // Закрываем выражение или список аргументов.
  );
  // Закрываем текущий блок.
}
// — разделитель логических блоков —
