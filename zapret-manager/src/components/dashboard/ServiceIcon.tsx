// Импортируем зависимости из модуля @/lib/utils.
import { cn } from "@/lib/utils";
// — разделитель логических блоков —

// Объявляем интерфейс ServiceIconProps с контрактом данных.
interface ServiceIconProps {
  // Обрабатываем конструкцию: host.
  host: string;
  // Обрабатываем конструкцию: className.
  className?: string;
  // Закрываем текущий блок.
}
// — разделитель логических блоков —

// Цветная плитка сервиса: Discord синяя с белым логотипом, YouTube красная
// с белым треугольником, Google — фирменная буква G без плитки.
// Обрабатываем конструкцию: export.
export default function ServiceIcon({ host, className }: ServiceIconProps) {
  // Обрабатываем конструкцию: const normalized = host.toLowerCase().
  const normalized = host.toLowerCase();
  // — разделитель логических блоков —

  // Проверяем бизнес-условие: normalized.includes(discord).
  if (normalized.includes("discord")) {
    // Возвращаем результат: ( <div aria-hidden=true className={cn( flex size-11 ….
    return (
      // Обрабатываем конструкцию: <div.
      <div
        // Обрабатываем конструкцию: aria-hidden.
        aria-hidden="true"
        // Обрабатываем конструкцию: className.
        className={cn(
          // Обрабатываем конструкцию: flex size-11 flex-none items-center justify-center rounded-xl.
          "flex size-11 flex-none items-center justify-center rounded-xl",
          // Обрабатываем конструкцию: className.
          className
          // Закрываем выражение или список аргументов.
        )}
        // Обрабатываем конструкцию: style.
        style={{ background: "#5865F2" }}
        // Продолжаем выражение.
      >
        {/* Выводим текстовое содержимое в JSX. */}
        <svg width="27" height="27" viewBox="0 0 24 24" fill="#fff">
          {/* Выводим текстовое содержимое в JSX. */}
          <path d="M20.3 4.4A19.8 19.8 0 0 0 15.4 3l-.2.4a18 18 0 0 1 1.8.9 15.7 15.7 0 0 0-9.9 0A18 18 0 0 1 9 3.3L8.7 3a19.7 19.7 0 0 0-4.8 1.5A20.4 20.4 0 0 0 .1 18.1a19.9 19.9 0 0 0 6 3l.5-.7a12.9 12.9 0 0 1-1.9-.9l.4-.3a14.2 14.2 0 0 0 9.7 0l.4.3c-.6.4-1.2.7-1.9.9l.5.7a19.8 19.8 0 0 0 6-3 20.3 20.3 0 0 0-3.7-13.7ZM8.7 15.3c-1.2 0-2.1-1.1-2.1-2.4s.9-2.4 2.1-2.4 2.2 1.1 2.1 2.4c0 1.3-.9 2.4-2.1 2.4Zm6.6 0c-1.2 0-2.1-1.1-2.1-2.4s.9-2.4 2.1-2.4 2.2 1.1 2.1 2.4c0 1.3-.9 2.4-2.1 2.4Z" />
          {/* Выводим текстовое содержимое в JSX. */}
        </svg>
        {/* Выводим текстовое содержимое в JSX. */}
      </div>
      // Закрываем выражение или список аргументов.
    );
    // Закрываем текущий блок.
  }

  // Проверяем бизнес-условие: normalized.includes(youtube).
  if (normalized.includes("youtube")) {
    // Возвращаем результат: ( <div aria-hidden=true className={cn( flex h-10 w-[52px]….
    return (
      // Обрабатываем конструкцию: <div.
      <div
        // Обрабатываем конструкцию: aria-hidden.
        aria-hidden="true"
        // Обрабатываем конструкцию: className.
        className={cn(
          // Обрабатываем конструкцию: flex h-10 w-[52px] flex-none items-center justify-center rounded-[11px].
          "flex h-10 w-[52px] flex-none items-center justify-center rounded-[11px]",
          // Обрабатываем конструкцию: className.
          className
          // Закрываем выражение или список аргументов.
        )}
        // Обрабатываем конструкцию: style.
        style={{ background: "#f03" }}
        // Продолжаем выражение.
      >
        {/* Выводим текстовое содержимое в JSX. */}
        <svg width="20" height="20" viewBox="0 0 24 24" fill="#fff">
          {/* Выводим текстовое содержимое в JSX. */}
          <path d="M8 5.5v13l11-6.5-11-6.5Z" />
          {/* Выводим текстовое содержимое в JSX. */}
        </svg>
        {/* Выводим текстовое содержимое в JSX. */}
      </div>
      // Закрываем выражение или список аргументов.
    );
    // Закрываем текущий блок.
  }

  // Проверяем бизнес-условие: normalized.includes(google).
  if (normalized.includes("google")) {
    // Возвращаем результат: ( <div aria-hidden=true className={cn( flex size-11 ….
    return (
      // Обрабатываем конструкцию: <div.
      <div
        // Обрабатываем конструкцию: aria-hidden.
        aria-hidden="true"
        // Обрабатываем конструкцию: className.
        className={cn(
          // Обрабатываем конструкцию: flex size-11 flex-none items-center justify-center.
          "flex size-11 flex-none items-center justify-center",
          // Обрабатываем конструкцию: className.
          className
          // Закрываем выражение или список аргументов.
        )}
        // Продолжаем выражение.
      >
        {/* Выводим текстовое содержимое в JSX. */}
        <svg width="32" height="32" viewBox="0 0 48 48" aria-hidden="true">
          {/* Выводим текстовое содержимое в JSX. */}
          <path
            // Обрабатываем конструкцию: fill.
            fill="#EA4335"
            // Обрабатываем конструкцию: d.
            d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.9 0 6.9 5.1 2.9 12.6l7.9 6.1C12.7 13.3 17.9 9.5 24 9.5Z"
            // Продолжаем выражение.
          />
          {/* Выводим текстовое содержимое в JSX. */}
          <path
            // Обрабатываем конструкцию: fill.
            fill="#4285F4"
            // Обрабатываем конструкцию: d.
            d="M46.1 24.5c0-1.6-.1-3-.4-4.4H24v8.4h12.4c-.5 2.9-2.1 5.3-4.5 7l7.7 6c4.5-4.2 6.5-10.1 6.5-17Z"
            // Продолжаем выражение.
          />
          {/* Выводим текстовое содержимое в JSX. */}
          <path
            // Обрабатываем конструкцию: fill.
            fill="#FBBC05"
            // Обрабатываем конструкцию: d.
            d="M10.8 29.3a14.7 14.7 0 0 1 0-10.6l-7.9-6.1a24 24 0 0 0 0 22.8l7.9-6.1Z"
            // Продолжаем выражение.
          />
          {/* Выводим текстовое содержимое в JSX. */}
          <path
            // Обрабатываем конструкцию: fill.
            fill="#34A853"
            // Обрабатываем конструкцию: d.
            d="M24 48c6.5 0 11.9-2.1 15.9-5.9l-7.7-6c-2.1 1.4-4.9 2.3-8.2 2.3-6.1 0-11.3-3.8-13.2-9.1l-7.9 6.1C6.9 42.9 14.9 48 24 48Z"
            // Продолжаем выражение.
          />
          {/* Выводим текстовое содержимое в JSX. */}
        </svg>
        {/* Выводим текстовое содержимое в JSX. */}
      </div>
      // Закрываем выражение или список аргументов.
    );
    // Закрываем текущий блок.
  }

  // Возвращаем результат: ( <div aria-hidden=true className={cn( bg-glass-bg border-glass….
  return (
    // Обрабатываем конструкцию: <div.
    <div
      // Обрабатываем конструкцию: aria-hidden.
      aria-hidden="true"
      // Обрабатываем конструкцию: className.
      className={cn(
        // Обрабатываем конструкцию: bg-glass-bg border-glass-border text-text-tertiary flex size-11 flex-none items-center justify-center rounded-xl border.
        "bg-glass-bg border-glass-border text-text-tertiary flex size-11 flex-none items-center justify-center rounded-xl border",
        // Обрабатываем конструкцию: className.
        className
        // Закрываем выражение или список аргументов.
      )}
      // Продолжаем выражение.
    >
      {/* Выводим текстовое содержимое в JSX. */}
      <svg
        // Обрабатываем конструкцию: width.
        width="22"
        // Обрабатываем конструкцию: height.
        height="22"
        // Обрабатываем конструкцию: viewBox.
        viewBox="0 0 24 24"
        // Обрабатываем конструкцию: fill.
        fill="none"
        // Обрабатываем конструкцию: stroke.
        stroke="currentColor"
        // Обрабатываем конструкцию: strokeWidth.
        strokeWidth="1.9"
        // Продолжаем выражение.
      >
        {/* Выводим текстовое содержимое в JSX. */}
        <circle cx="12" cy="12" r="9" />
        {/* Выводим текстовое содержимое в JSX. */}
        <path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3Z" />
        {/* Выводим текстовое содержимое в JSX. */}
      </svg>
      {/* Выводим текстовое содержимое в JSX. */}
    </div>
    // Закрываем выражение или список аргументов.
  );
  // Закрываем текущий блок.
}
