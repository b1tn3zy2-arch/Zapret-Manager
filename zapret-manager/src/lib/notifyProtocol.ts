// Импортируем зависимости из модуля @/types.
import type { NotificationKind } from "@/types";
// — разделитель логических блоков —

// Обрабатываем конструкцию: export.
export const NOTIFY_PREFIX = "notify:";
// — разделитель логических блоков —

// Обрабатываем конструкцию: export.
export interface ParsedNotify {
  // Обрабатываем конструкцию: kind.
  kind: NotificationKind;
  // Обрабатываем конструкцию: title.
  title: string;
  // Обрабатываем конструкцию: body.
  body: string;
  // Закрываем текущий блок.
}
// — разделитель логических блоков —

// Обрабатываем конструкцию: const KINDS: NotificationKind[] = [success, error, warn….
const KINDS: NotificationKind[] = ["success", "error", "warning", "info"];
// — разделитель логических блоков —

// Обрабатываем конструкцию: export.
export function parseNotify(raw: unknown): ParsedNotify | null {
  // Сохраняем пояснение разработчика: // payload может оказаться чем угодно: раньше нестроковое зн…
  // payload может оказаться чем угодно: раньше нестроковое значение роняло
  // Сохраняем пояснение разработчика: // слушателя события, а вместе с ним весь запуск стратегии
  // слушателя события, а вместе с ним весь запуск стратегии
  // Проверяем бизнес-условие: typeof raw !== string || !raw.startsWith(NOTIFY_PREFIX).
  if (typeof raw !== "string" || !raw.startsWith(NOTIFY_PREFIX)) {
    // Возвращаем результат: null.
    return null;
    // Закрываем текущий блок.
  }
  // — разделитель логических блоков —

  // Обрабатываем конструкцию: const rest = raw.slice(NOTIFY_PREFIX.length).
  const rest = raw.slice(NOTIFY_PREFIX.length);
  // Обрабатываем конструкцию: const colon = rest.indexOf(:).
  const colon = rest.indexOf(":");
  // — разделитель логических блоков —

  // Проверяем бизнес-условие: colon === -1.
  if (colon === -1) {
    // Возвращаем результат: null.
    return null;
    // Закрываем текущий блок.
  }
  // — разделитель логических блоков —

  // Обрабатываем конструкцию: const kind = rest.slice(0, colon).
  const kind = rest.slice(0, colon);
  // Исправление: backend экранирует `\`→`\\`, `:`→`\:`, `|`→`\|`.
  // Делим `title|body` только по НЕэкранированному `|` и снимаем экранирование.
  // Обрабатываем конструкцию: const parts = splitUnescapedPipe(rest.slice(colon + 1)).
  const parts = splitUnescapedPipe(rest.slice(colon + 1));
  // — разделитель логических блоков —

  // Проверяем бизнес-условие: parts.length < 2.
  if (parts.length < 2) {
    // Возвращаем результат: null.
    return null;
    // Закрываем текущий блок.
  }
  // — разделитель логических блоков —

  // Обрабатываем конструкцию: const titleRaw = parts[0].
  const titleRaw = parts[0];
  // Обрабатываем конструкцию: const bodyRaw = parts[1].
  const bodyRaw = parts[1];
  // Проверяем бизнес-условие: titleRaw === undefined || bodyRaw === undefined.
  if (titleRaw === undefined || bodyRaw === undefined) {
    // Возвращаем результат: null.
    return null;
    // Закрываем текущий блок.
  }
  // Обрабатываем конструкцию: const title = unescapeNotify(titleRaw).
  const title = unescapeNotify(titleRaw);
  // Обрабатываем конструкцию: const body = unescapeNotify(bodyRaw).
  const body = unescapeNotify(bodyRaw);
  // — разделитель логических блоков —

  // Проверяем бизнес-условие: !KINDS.includes(kind as NotificationKind).
  if (!KINDS.includes(kind as NotificationKind)) {
    // Возвращаем результат: null.
    return null;
    // Закрываем текущий блок.
  }
  // — разделитель логических блоков —

  // Возвращаем результат: { kind: kind as NotificationKind, title, body }.
  return { kind: kind as NotificationKind, title, body };
  // Закрываем текущий блок.
}

// Исправление: делить `title|body` только по `|`, не предшествованному `\`.
// Объявляем функцию splitUnescapedPipe.
function splitUnescapedPipe(value: string): string[] {
  // Обрабатываем конструкцию: const parts: string[] = [].
  const parts: string[] = [];
  // Обрабатываем конструкцию: let current = .
  let current = "";
  // Обрабатываем конструкцию: let escaped = false.
  let escaped = false;
  // Перебираем элементы коллекции value.
  for (const character of value) {
    // Проверяем бизнес-условие: escaped.
    if (escaped) {
      // Выполняем операцию: current += character.
      current += character;
      // Обрабатываем конструкцию: escaped = false.
      escaped = false;
      // Прерываем текущий цикл или переключатель.
      continue;
      // Закрываем текущий блок.
    }
    // Проверяем бизнес-условие: character === \.
    if (character === "\\") {
      // Исправление: сохраняем `\` и помечаем, что следующий символ экранирован.
      current += character;
      // Обрабатываем конструкцию: escaped = true.
      escaped = true;
      // Прерываем текущий цикл или переключатель.
      continue;
      // Закрываем текущий блок.
    }
    // Проверяем бизнес-условие: character === |.
    if (character === "|") {
      // Выполняем операцию: parts.push(current).
      parts.push(current);
      // Обрабатываем конструкцию: current = "".
      current = "";
      // Прерываем текущий цикл или переключатель.
      continue;
      // Закрываем текущий блок.
    }
    // Выполняем операцию: current += character.
    current += character;
    // Закрываем текущий блок.
  }
  // Выполняем операцию: parts.push(current).
  parts.push(current);
  // Возвращаем результат: parts.
  return parts;
  // Закрываем текущий блок.
}

// Исправление: снимаем `\`→`\\`, `\:`→`:`, `\|`→`|`.
// Объявляем функцию unescapeNotify.
function unescapeNotify(value: string): string {
  // Возвращаем результат: value.replace(...).
  return (
    // Выполняем операцию: value.
    value
      // Выполняем операцию: .replace(/\\\|/g, "|").
      .replace(/\\\|/g, "|")
      // Выполняем операцию: .replace(/\\:/g, ":").
      .replace(/\\:/g, ":")
      // Выполняем операцию: .replace(/\\\\/g, "\\").
      .replace(/\\\\/g, "\\")
    // Закрываем выражение или список аргументов.
  );
  // Закрываем текущий блок.
}
// — разделитель логических блоков —
