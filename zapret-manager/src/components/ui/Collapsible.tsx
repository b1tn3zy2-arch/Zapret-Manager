// Импортируем зависимости из модуля react.
import type { ReactNode } from "react";
// — разделитель логических блоков —

// Импортируем зависимости из модуля @/lib/utils.
import { cn } from "@/lib/utils";
// — разделитель логических блоков —

// Обрабатываем конструкцию: export.
export interface CollapsibleProps {
  // Обрабатываем конструкцию: open.
  open: boolean;
  // Обрабатываем конструкцию: children.
  children: ReactNode;
  // Обрабатываем конструкцию: className.
  className?: string;
  // Обрабатываем конструкцию: contentClassName.
  contentClassName?: string;
  // Обрабатываем конструкцию: id.
  id?: string;
  // Закрываем текущий блок.
}
// — разделитель логических блоков —

/// Плавно раскрывает содержимое по высоте.
///
/// CSS-grid с `0fr`/`1fr` не требует знать точную высоту: браузер сам
/// интерполирует строку, поэтому соседние блоки не прыгают ни в начале,
/// ни в конце анимации. Содержимое остаётся смонтированным — внутренние
/// таймеры и поля не сбрасываются при сворачивании.
// Объявляем функцию Collapsible.
export function Collapsible({
  // Обрабатываем конструкцию: open.
  open,
  // Обрабатываем конструкцию: children.
  children,
  // Обрабатываем конструкцию: className.
  className,
  // Обрабатываем конструкцию: contentClassName.
  contentClassName,
  // Обрабатываем конструкцию: id.
  id,
  // Закрываем текущий блок.
}: CollapsibleProps) {
  // Возвращаем результат: ( <div id={id} className={cn(grid, open ? …, class….
  return (
    // Обрабатываем конструкцию: <div id={id} className={cn(grid, open ? ….
    <div
      // Обрабатываем конструкцию: id.
      id={id}
      // Обрабатываем конструкцию: className.
      className={cn(
        // Высота строки сетки анимируется от нуля до содержимого.
        "grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]",
        // Открытое состояние: полная высота и непрозрачность.
        open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        // Внешние классы.
        className
        // Закрываем выражение или список аргументов.
      )}
      // Обрабатываем конструкцию: aria-hidden.
      aria-hidden={!open}
      // Скрытое содержимое не должно получать фокус.
      inert={!open}
      // Продолжаем выражение.
    >
      {/* Внутренний слой обрезает содержимое во время анимации. */}
      <div className={cn("overflow-hidden", contentClassName)}>{children}</div>
      {/* Закрываем выражение или список аргументов. */}
    </div>
    // Закрываем выражение или список аргументов.
  );
  // Закрываем блок.
}
