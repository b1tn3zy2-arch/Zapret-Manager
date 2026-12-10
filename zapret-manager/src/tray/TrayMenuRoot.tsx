// Импортируем зависимости из модуля @/lib/secureInvoke.
import { secureInvoke } from "@/lib/secureInvoke";
// Импортируем зависимости из модуля @tauri-apps/api/event.
import { listen } from "@tauri-apps/api/event";
// Импортируем зависимости из модуля react.
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
// Импортируем зависимости из модуля @tauri-apps/api/window.
import { getCurrentWindow } from "@tauri-apps/api/window";
// Импортируем зависимости из модуля lucide-react.
import {
  // Подключаем именованный импорт Info.
  Info,
  // Подключаем именованный импорт Layers.
  Layers,
  // Подключаем именованный импорт LayoutDashboard.
  LayoutDashboard,
  // Подключаем именованный импорт Lock.
  Lock,
  // Подключаем именованный импорт LogOut.
  LogOut,
  // Подключаем именованный импорт Play.
  Play,
  // Подключаем именованный импорт RefreshCw.
  RefreshCw,
  // Подключаем именованный импорт ScrollText.
  ScrollText,
  // Обрабатываем конструкцию: Settings.
  Settings as SettingsIcon,
  // Подключаем именованный импорт Square.
  Square,
  // Подключаем именованный импорт Unlock.
  Unlock,
  // Закрываем текущий блок.
} from "lucide-react";
// — разделитель логических блоков —

// Импортируем зависимости из модуля @/components/ui.
import { Badge } from "@/components/ui";
// Импортируем зависимости из модуля @/i18n.
import { useI18n } from "@/i18n";
// Импортируем зависимости из модуля @/lib/utils.
import { cn } from "@/lib/utils";
// Импортируем зависимости из модуля @/styles/tray-menu.css.
import "@/styles/tray-menu.css";
// — разделитель логических блоков —

// Объявляем псевдоним типа MenuAction.
type MenuAction =
  // Обрабатываем конструкцию: | run | stop | vpn-connect | vpn-disconnect | dashboard….
  | "run"
  // Продолжаем выражение.
  | "stop"
  // Продолжаем выражение.
  | "vpn-connect"
  // Продолжаем выражение.
  | "vpn-disconnect"
  // Продолжаем выражение.
  | "dashboard"
  // Продолжаем выражение.
  | "strategies"
  // Продолжаем выражение.
  | "logs"
  // Продолжаем выражение.
  | "settings"
  // Продолжаем выражение.
  | "about"
  // Продолжаем выражение.
  | "updates"
  // Продолжаем выражение.
  | "quit";
// — разделитель логических блоков —

// Объявляем интерфейс TraySnapshot с контрактом данных.
interface TraySnapshot {
  // Обрабатываем конструкцию: state.
  state: string;
  // Обрабатываем конструкцию: activeStrategy.
  activeStrategy: string | null;
  // Обрабатываем конструкцию: vpnName.
  vpnName: string | null;
  // Закрываем текущий блок.
}
// — разделитель логических блоков —

// Объявляем интерфейс MenuRowProps с контрактом данных.
interface MenuRowProps {
  // Обрабатываем конструкцию: label.
  label: string;
  // Обрабатываем конструкцию: icon.
  icon: typeof Play;
  // Обрабатываем конструкцию: action.
  action: MenuAction;
  // Обрабатываем конструкцию: onSelect.
  onSelect?: (action: MenuAction) => void;
  // Закрываем текущий блок.
}
// — разделитель логических блоков —

// Объявляем функцию MenuRow.
function MenuRow({ label, icon: Icon, action, onSelect }: MenuRowProps) {
  // Возвращаем результат: ( <button type=button onClick={() => { void secureInvok….
  return (
    // Обрабатываем конструкцию: <button type=button onClick={() => { void secureInvoke(….
    <button
      // Обрабатываем конструкцию: type.
      type="button"
      // Обрабатываем конструкцию: onClick.
      onClick={() => {
        // Обрабатываем конструкцию: onSelect ? onSelect(action) : void secureInvoke(….
        if (onSelect !== undefined) {
          // Обрабатываем конструкцию: onSelect.
          onSelect(action);
          // Закрываем текущий блок.
        } else {
          // Обрабатываем конструкцию: void secureInvoke(tray_menu_action, { action }).
          void secureInvoke("tray_menu_action", { action });
          // Закрываем блок.
        }
        // Закрываем текущий блок.
      }}
      // Обрабатываем конструкцию: className.
      className={cn(
        // Обрабатываем конструкцию: group flex w-full items-center gap-2 rounded-md px-2 py….
        "group flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left",
        // Обрабатываем конструкцию: text-text-secondary hover:text-text-primary text-[13px].
        "text-text-secondary hover:text-text-primary text-[13px]",
        // Обрабатываем конструкцию: hover:bg-glass-hover transition-colors duration-100.
        "hover:bg-glass-hover transition-colors duration-100"
        // Закрываем выражение или список аргументов.
      )}
      // Продолжаем выражение.
    >
      {/* Выводим текстовое содержимое в JSX. */}
      <Icon
        // Обрабатываем конструкцию: aria-hidden.
        aria-hidden="true"
        // Обрабатываем конструкцию: className.
        className="text-text-tertiary group-hover:text-text-primary size-3.5 shrink-0"
        // Обрабатываем конструкцию: strokeWidth.
        strokeWidth={2}
        // Продолжаем выражение.
      />
      {/* Выводим текстовое содержимое в JSX. */}
      <span className="truncate">{label}</span>
      {/* Выводим текстовое содержимое в JSX. */}
    </button>
    // Закрываем выражение или список аргументов.
  );
  // Закрываем текущий блок.
}
// — разделитель логических блоков —

// Объявляем функцию Separator.
function Separator() {
  // Возвращаем результат: <div className=bg-glass-border my-1 h-px />.
  return <div className="bg-glass-border my-1 h-px" />;
  // Закрываем текущий блок.
}
// — разделитель логических блоков —

// Обрабатываем конструкцию: export.
export default function TrayMenuRoot() {
  // Обрабатываем конструкцию: const { t } = useI18n().
  const { t } = useI18n();
  // Обрабатываем конструкцию: const [snapshot, setSnapshot] = useState<TraySnapshot |….
  const [snapshot, setSnapshot] = useState<TraySnapshot | null>(null);
  // Обрабатываем конструкцию: const [corner, setCorner] = useState(top-right).
  const [corner, setCorner] = useState("top-right");
  // Обрабатываем конструкцию: const blurTimer = useRef<number | undefined>(undefined).
  const blurTimer = useRef<number | undefined>(undefined);
  // Открыта ли панель: всегда в DOM, появление — круговая маска
  // clip-path: circle() от точки клика, без масштабирования и сдвигов.
  // Обрабатываем конструкцию: const [menuOpen, setMenuOpen] = useState(false).
  const [menuOpen, setMenuOpen] = useState(false);
  // Центр и радиус круговой маски относительно самой панели:
  // точка клика может лежать вне панели у краёв экрана.
  // Обрабатываем конструкцию: const [reveal, setReveal] = useState({ x: 0, y: 0, r: 0 }).
  const [reveal, setReveal] = useState({ x: 0, y: 0, r: 0 });
  // Точка клика в оконных CSS-координатах из события показа бэкенда.
  // Обрабатываем конструкцию: const clickOrigin = useRef<{ x: number; y: number } | null>(null).
  const clickOrigin = useRef<{ x: number; y: number } | null>(null);
  // Рамка окна и панель: панель нужна в beginOpen для замера геометрии
  // маски, поэтому ссылки объявлены здесь, а не у разметки.
  // Обрабатываем конструкцию: const frameRef = useRef<HTMLDivElement | null>(null).
  const frameRef = useRef<HTMLDivElement | null>(null);
  // Обрабатываем конструкцию: const shellRef = useRef<HTMLDivElement | null>(null).
  const shellRef = useRef<HTMLDivElement | null>(null);
  // Обрабатываем конструкцию: const hideTimer = useRef<number | undefined>(undefined).
  const hideTimer = useRef<number | undefined>(undefined);
  // Ждём ли мы показа окна после события открытия: после прогрева и после
  // закрытия мимо фронта (вотчер/второй клик по трею) панель может остаться
  // в уже открытом состоянии, и без сброса анимация не перезапускается.
  // Обрабатываем конструкцию: const expectingOpen = useRef(false).
  const expectingOpen = useRef(false);
  // Страховка открытия: если события показа и фокуса потеряны, меню всё
  // равно обязано появиться, а не остаться невидимым.
  // Обрабатываем конструкцию: const openTimer = useRef<number | undefined>(undefined).
  const openTimer = useRef<number | undefined>(undefined);
  // — разделитель логических блоков —

  // Запуск раскрытия круговой маской из точки клика, как в Telegram:
  // центр и радиус считаются от панели, закрытое состояние с новой
  // геометрией отрисовывается два кадра, затем радиус уходит в полный —
  // вся поверхность меню прорисовывается из точки клика наружу.
  // Обрабатываем конструкцию: const beginOpen = useCallback((): void => {.
  const beginOpen = useCallback((): void => {
    // Проверяем бизнес-условие: !expectingOpen.current.
    if (!expectingOpen.current) {
      // Завершаем функцию без возвращаемого значения.
      return;
      // Закрываем текущий блок.
    }

    // Обрабатываем конструкцию: expectingOpen.current = false.
    expectingOpen.current = false;
    // Проверяем бизнес-условие: openTimer.current !== undefined.
    if (openTimer.current !== undefined) {
      // Обрабатываем конструкцию: window.clearTimeout(openTimer.current).
      window.clearTimeout(openTimer.current);
      // Обрабатываем конструкцию: openTimer.
      openTimer.current = undefined;
      // Закрываем блок.
    }

    // Геометрия панели в момент открытия: от неё точка клика
    // переводится в панельные координаты маски.
    // Обрабатываем конструкцию: const rect = shellRef.current?.getBoundingClientRect().
    const rect = shellRef.current?.getBoundingClientRect();
    // Запасная точка без события показа: нижний центр панели у иконки трея.
    // Обрабатываем конструкцию: const originX = clickOrigin.current?.x ?? (rect ? rect.left + rect.width / 2 : 0).
    const originX =
      clickOrigin.current?.x ?? (rect ? rect.left + rect.width / 2 : 0);
    // Обрабатываем конструкцию: const originY = clickOrigin.current?.y ?? (rect ? rect.bottom : 0).
    const originY = clickOrigin.current?.y ?? (rect ? rect.bottom : 0);
    // Обрабатываем конструкцию: const x = rect ? originX - rect.left : originX.
    const x = rect ? originX - rect.left : originX;
    // Обрабатываем конструкцию: const y = rect ? originY - rect.top : originY.
    const y = rect ? originY - rect.top : originY;
    // Радиус — до самого дальнего угла панели плюс запас: круг обязан
    // полностью покрыть меню при любом положении точки у краёв экрана.
    // Обрабатываем конструкцию: const width = rect?.width ?? 0.
    const width = rect?.width ?? 0;
    // Обрабатываем конструкцию: const height = rect?.height ?? 0.
    const height = rect?.height ?? 0;
    // Обрабатываем конструкцию: const farthest = Math.max(Math.hypot(x, y), Math.hypot(width - x, y), Math.hypot(x, height - y), Math.hypot(width - x, height - y)).
    const farthest = Math.max(
      // Обрабатываем конструкцию: Math.hypot(x, y).
      Math.hypot(x, y),
      // Обрабатываем конструкцию: Math.hypot(width - x, y).
      Math.hypot(width - x, y),
      // Обрабатываем конструкцию: Math.hypot(x, height - y).
      Math.hypot(x, height - y),
      // Обрабатываем конструкцию: Math.hypot(width - x, height - y).
      Math.hypot(width - x, height - y)
      // Закрываем выражение или список аргументов.
    );
    // Закрытое состояние с новой геометрией должно успеть отрисоваться,
    // иначе переход стартует от старой точки со скачком центра.
    // Обрабатываем конструкцию: setReveal({ x, y, r: farthest + 24 }).
    setReveal({ x, y, r: farthest + 24 });

    // Обрабатываем конструкцию: requestAnimationFrame(() => {.
    requestAnimationFrame(() => {
      // Обрабатываем конструкцию: requestAnimationFrame(() => {.
      requestAnimationFrame(() => {
        // Обрабатываем конструкцию: setMenuOpen.
        setMenuOpen(true);
        // Закрываем текущий блок.
      });
      // Закрываем текущий блок.
    });
    // Закрываем текущий блок.
  }, []);

  // Закрытие с анимацией: круговая маска схлопывается обратно в точку
  // клика, окно прячется после завершения; повторное открытие отменяет
  // таймер, и переход разворачивается с текущего радиуса.
  // Обрабатываем конструкцию: const closeMenu = useCallback((): void => {.
  const closeMenu = useCallback((): void => {
    // Обрабатываем конструкцию: setMenuOpen.
    setMenuOpen(false);
    // Проверяем бизнес-условие: hideTimer.current !== undefined.
    if (hideTimer.current !== undefined) {
      // Обрабатываем конструкцию: window.clearTimeout(hideTimer.current).
      window.clearTimeout(hideTimer.current);
      // Закрываем блок.
    }

    // Обрабатываем конструкцию: hideTimer.current = window.setTimeout(() => {.
    hideTimer.current = window.setTimeout(() => {
      // Обрабатываем конструкцию: void secureInvoke(tray_menu_hide).catch(() => undefine….
      void secureInvoke("tray_menu_hide").catch(() => undefined);
      // Закрываем текущий блок.
    }, 410);
    // Закрываем блок.
  }, []);
  // — разделитель логических блоков —

  // Выбор пункта: сначала маска схлопывается в точку клика,
  // действие — в самом конце анимации закрытия.
  // Обрабатываем конструкцию: const runAction = useCallback((action: MenuAction): voi….
  const runAction = useCallback((action: MenuAction): void => {
    // Обрабатываем конструкцию: setMenuOpen.
    setMenuOpen(false);
    // Проверяем бизнес-условие: hideTimer.current !== undefined.
    if (hideTimer.current !== undefined) {
      // Обрабатываем конструкцию: window.clearTimeout(hideTimer.current).
      window.clearTimeout(hideTimer.current);
      // Закрываем блок.
    }

    // Обрабатываем конструкцию: hideTimer.current = window.setTimeout(() => {.
    hideTimer.current = window.setTimeout(() => {
      // Обрабатываем конструкцию: void secureInvoke(tray_menu_action, { action }).
      void secureInvoke("tray_menu_action", { action });
      // Закрываем текущий блок.
    }, 400);
    // Закрываем блок.
  }, []);

  // Обрабатываем конструкцию: useEffect.
  useEffect(() => {
    // Обрабатываем конструкцию: void secureInvoke(tray_menu_ready).catch(() => undefine….
    void secureInvoke("tray_menu_ready").catch(() => undefined);
    // — разделитель логических блоков —

    // Обрабатываем конструкцию: const unlisteners: (() => void)[] = [].
    const unlisteners: (() => void)[] = [];
    // — разделитель логических блоков —

    // Обрабатываем конструкцию: void listen<TraySnapshot>(tray-menu-open, (event) => { ….
    void listen<TraySnapshot>("tray-menu-open", (event) => {
      // Обрабатываем конструкцию: setSnapshot.
      setSnapshot(event.payload);
      // Повторное открытие отменяет отложенное скрытие окна.
      // Проверяем бизнес-условие: hideTimer.current !== undefined.
      if (hideTimer.current !== undefined) {
        // Обрабатываем конструкцию: window.clearTimeout(hideTimer.current).
        window.clearTimeout(hideTimer.current);
        // Обрабатываем конструкцию: hideTimer.
        hideTimer.current = undefined;
        // Закрываем блок.
      }

      // Событие приходит до показа окна: возвращаем панель в закрытое
      // состояние, пока окно ещё скрыто, и ждём событие показа ниже.
      // Сброс обязателен: после закрытия мимо фронта (вотчер, второй
      // клик по трею) состояние могло остаться «открыто», и без сброса
      // анимация при повторном открытии не перезапускалась вовсе.
      // Обрабатываем конструкцию: setMenuOpen.
      setMenuOpen(false);
      // Обрабатываем конструкцию: expectingOpen.current = true.
      expectingOpen.current = true;
      // Страховка: событие показа потеряно — открываем по таймеру,
      // меню обязано появиться в любом случае.
      // Обрабатываем конструкцию: openTimer.
      openTimer.current = window.setTimeout(() => {
        // Обрабатываем конструкцию: openTimer.
        openTimer.current = undefined;
        // Обрабатываем конструкцию: beginOpen().
        beginOpen();
        // Закрываем текущий блок.
      }, 100);
      // Закрываем текущий блок.
    }).then((stop) => {
      // Обрабатываем конструкцию: unlisteners.
      unlisteners.push(stop);
      // Закрываем текущий блок.
    });
    // — разделитель логических блоков —

    // Обрабатываем конструкцию: void listen<string>(tray-menu-corner, (event) => { setC….
    void listen<string>("tray-menu-corner", (event) => {
      // Обрабатываем конструкцию: setCorner.
      setCorner(event.payload);
      // Закрываем текущий блок.
    }).then((stop) => {
      // Обрабатываем конструкцию: unlisteners.
      unlisteners.push(stop);
      // Закрываем текущий блок.
    });
    // — разделитель логических блоков —

    // Окно уже показано бэкендом: видимый старт анимации раскрытия.
    // Полезная нагрузка — точка клика в оконных координатах: центр маски.
    // Обрабатываем конструкцию: void listen<{ x: number; y: number }>(tray-menu-shown, ….
    void listen<{ x: number; y: number }>("tray-menu-shown", (event) => {
      // Обрабатываем конструкцию: clickOrigin.current = event.payload.
      clickOrigin.current = event.payload;
      // Обрабатываем конструкцию: beginOpen().
      beginOpen();
      // Закрываем текущий блок.
    }).then((stop) => {
      // Обрабатываем конструкцию: unlisteners.
      unlisteners.push(stop);
      // Закрываем текущий блок.
    });
    // — разделитель логических блоков —

    // Обрабатываем конструкцию: void secureInvoke<TraySnapshot>(tray_menu_snapshot) .th….
    void secureInvoke<TraySnapshot>("tray_menu_snapshot")
      // Продолжаем цепочку вызовов.
      .then((value) => {
        // Обрабатываем конструкцию: setSnapshot.
        setSnapshot(value);
        // Закрываем текущий блок.
      })
      // Продолжаем цепочку вызовов.
      .catch(() => undefined);
    // — разделитель логических блоков —

    // Обрабатываем конструкцию: const onKeyDown = (event: KeyboardEvent): void => { if ….
    const onKeyDown = (event: KeyboardEvent): void => {
      // Проверяем бизнес-условие: event.key === Escape.
      if (event.key === "Escape") {
        // Обрабатываем конструкцию: closeMenu().
        closeMenu();
        // Закрываем текущий блок.
      }
      // Закрываем текущий блок.
    };
    // — разделитель логических блоков —

    // Обрабатываем конструкцию: document.
    document.addEventListener("keydown", onKeyDown);
    // — разделитель логических блоков —

    // Возвращаем результат: () => { document.removeEventListener(keydown, onKeyDown….
    return () => {
      // Обрабатываем конструкцию: document.
      document.removeEventListener("keydown", onKeyDown);
      // Проверяем бизнес-условие: openTimer.current !== undefined.
      if (openTimer.current !== undefined) {
        // Обрабатываем конструкцию: window.clearTimeout(openTimer.current).
        window.clearTimeout(openTimer.current);
        // Закрываем блок.
      }
      // — разделитель логических блоков —

      // Перебираем элементы коллекции unlisteners.
      for (const stop of unlisteners) {
        // Обрабатываем конструкцию: stop.
        stop();
        // Закрываем текущий блок.
      }
      // Закрываем текущий блок.
    };
    // Закрываем текущий блок.
  }, [beginOpen, closeMenu]);
  // — разделитель логических блоков —

  // Обрабатываем конструкцию: useEffect.
  useEffect(() => {
    // Обрабатываем конструкцию: const appWindow = getCurrentWindow().
    const appWindow = getCurrentWindow();
    // Флаг размонтирования и отложенная функция отписки фокуса.
    // Обрабатываем конструкцию: let cancelled = false.
    let cancelled = false;
    // Обрабатываем конструкцию: let stopFocus: (() => void) | undefined.
    let stopFocus: (() => void) | undefined;
    // — разделитель логических блоков —

    // Обрабатываем конструкцию: void appWindow .onFocusChanged((event) => { if (event.p….
    void appWindow
      // Продолжаем цепочку вызовов.
      .onFocusChanged((event) => {
        // Проверяем бизнес-условие: event.payload.
        if (event.payload) {
          // Проверяем бизнес-условие: blurTimer.current !== undefined.
          if (blurTimer.current !== undefined) {
            // Обрабатываем конструкцию: window.
            window.clearTimeout(blurTimer.current);
            // Обрабатываем конструкцию: blurTimer.
            blurTimer.current = undefined;
            // Закрываем текущий блок.
          }
          // — разделитель логических блоков —

          // Окно теперь видимо и в фокусе: запасной запуск раскрытия
          // (основной — событие показа), со следующего кадра.
          // Обрабатываем конструкцию: beginOpen().
          beginOpen();

          // Завершаем функцию без возвращаемого значения.
          return;
          // Закрываем текущий блок.
        }
        // — разделитель логических блоков —

        // Проверяем бизнес-условие: blurTimer.current !== undefined.
        if (blurTimer.current !== undefined) {
          // Завершаем функцию без возвращаемого значения.
          return;
          // Закрываем текущий блок.
        }
        // — разделитель логических блоков —

        // Обрабатываем конструкцию: blurTimer.
        blurTimer.current = window.setTimeout(() => {
          // Обрабатываем конструкцию: blurTimer.
          blurTimer.current = undefined;
          // Обрабатываем конструкцию: closeMenu().
          closeMenu();
          // Закрываем текущий блок.
        }, 50);
        // Закрываем текущий блок.
      })
      // Продолжаем цепочку вызовов.
      .then((stop) => {
        // Подписку держим до размонтирования: немедленный вызов stop здесь
        // убивал обработчик фокуса, и открытие оставалось без запуска.
        // Проверяем бизнес-условие: cancelled.
        if (cancelled) {
          // Обрабатываем конструкцию: stop().
          stop();
          // Закрываем блок.
        } else {
          // Обрабатываем конструкцию: stopFocus.
          stopFocus = stop;
          // Закрываем блок.
        }
        // Закрываем текущий блок.
      });
    // — разделитель логических блоков —

    // Возвращаем результат: () => { stopFocus?.(); if (blurTimer.current !== undefined) {….
    return () => {
      // Обрабатываем конструкцию: cancelled.
      cancelled = true;
      // Обрабатываем конструкцию: stopFocus?.().
      stopFocus?.();
      // Проверяем бизнес-условие: blurTimer.current !== undefined.
      if (blurTimer.current !== undefined) {
        // Обрабатываем конструкцию: window.
        window.clearTimeout(blurTimer.current);
        // Закрываем текущий блок.
      }
      // Закрываем текущий блок.
    };
    // Закрываем текущий блок.
  }, [beginOpen, closeMenu]);
  // — разделитель логических блоков —

  // Обрабатываем конструкцию: const isActive = snapshot?.state === connected || snaps….
  const isActive = snapshot?.state === "connected" || snapshot?.state === "vpn";
  // Обрабатываем конструкцию: const isVpn = snapshot?.state === vpn.
  const isVpn = snapshot?.state === "vpn";
  // Обрабатываем конструкцию: const subject = snapshot?.vpnName ?? snapshot?.activeSt….
  const subject = snapshot?.vpnName ?? snapshot?.activeStrategy ?? null;
  // Обрабатываем конструкцию: const vpnAction = useCallback((): void => { void secure….
  const vpnAction = useCallback((): void => {
    // Обрабатываем конструкцию: runAction(isVpn ? vpn-disconnect : vpn-connect).
    runAction(isVpn ? "vpn-disconnect" : "vpn-connect");
    // Закрываем текущий блок.
  }, [isVpn, runAction]);
  // — разделитель логических блоков —

  // — разделитель логических блоков —

  // Сохраняем пояснение разработчика: // Окно трея фиксированного размера, а пункт «Выход» находит…
  // Окно трея фиксированного размера, а пункт «Выход» находится в самом низу
  // Сохраняем пояснение разработчика: // списка. Без передачи реальной высоты контента он просто о…
  // списка. Без передачи реальной высоты контента он просто обрезался и не
  // Сохраняем пояснение разработчика: // нажимался.
  // нажимался.
  // Сохраняем пояснение разработчика: //
  //
  // Сохраняем пояснение разработчика: // Замер идёт через ResizeObserver, а не по rAF или useEffec…
  // Замер идёт через ResizeObserver, а не по rAF или useEffect: список меняется
  // Сохраняем пояснение разработчика: // асинхронно (статус стратегии, VPN-строка приходит событие…
  // асинхронно (статус стратегии, VPN-строка приходит событием трея), и замер
  // Сохраняем пояснение разработчика: // по кадрам успевал отставать на кадр — окно оставалось на …
  // по кадрам успевал отставать на кадр — окно оставалось на 8-23 px ниже
  // Сохраняем пояснение разработчика: // нужного, то есть «Выход» снова уходил под край.
  // нужного, то есть «Выход» снова уходил под край.
  // Обрабатываем конструкцию: useEffect.
  useEffect(() => {
    // Обрабатываем конструкцию: const frame = frameRef.current.
    const frame = frameRef.current;
    // Обрабатываем конструкцию: const shell = shellRef.current.
    const shell = shellRef.current;
    // — разделитель логических блоков —

    // Проверяем бизнес-условие: frame === null || shell === null.
    if (frame === null || shell === null) {
      // Завершаем функцию без возвращаемого значения.
      return;
      // Закрываем текущий блок.
    }
    // — разделитель логических блоков —

    // Обрабатываем конструкцию: const report = () => { const paddingBottom = Number.par….
    const report = () => {
      // Обрабатываем конструкцию: const paddingBottom = Number.parseFloat(getComputedStyl….
      const paddingBottom =
        // Обрабатываем конструкцию: Number.
        Number.parseFloat(getComputedStyle(frame).paddingBottom) || 0;
      // Замер без transform: закрытая панель уменьшена масштабом анимации,
      // и getBoundingClientRect занижал высоту окна (пункт «Выход» уходил
      // под край). offsetTop/offsetHeight от трансформации не зависят.
      // Обрабатываем конструкцию: const height = Math.ceil( shell.offsetTop + shell.offsetHeight + paddingBottom).
      const height = Math.ceil(
        // Обрабатываем конструкцию: shell.offsetTop.
        shell.offsetTop +
          // Обрабатываем конструкцию: shell.offsetHeight.
          shell.offsetHeight +
          // Обрабатываем конструкцию: paddingBottom.
          paddingBottom
        // Закрываем выражение или список аргументов.
      );
      // — разделитель логических блоков —

      // Проверяем бизнес-условие: height > 0.
      if (height > 0) {
        // Обрабатываем конструкцию: void secureInvoke(tray_menu_set_height, { height }).cat….
        void secureInvoke("tray_menu_set_height", { height }).catch(
          // Объявляем функцию-обработчик или стрелочную функцию.
          () => undefined
          // Закрываем выражение или список аргументов.
        );
        // Закрываем текущий блок.
      }
      // Закрываем текущий блок.
    };
    // — разделитель логических блоков —

    // Обрабатываем конструкцию: const observer = new ResizeObserver(report).
    const observer = new ResizeObserver(report);
    // — разделитель логических блоков —

    // Обрабатываем конструкцию: observer.
    observer.observe(shell);
    // Обрабатываем конструкцию: report.
    report();
    // — разделитель логических блоков —

    // Возвращаем результат: () => { observer.disconnect(); }.
    return () => {
      // Обрабатываем конструкцию: observer.
      observer.disconnect();
      // Закрываем текущий блок.
    };
    // Закрываем текущий блок.
  }, [snapshot, isActive, isVpn]);
  // — разделитель логических блоков —

  // Возвращаем результат: ( <> <div ref={frameRef} className=flex h-full w-full i….
  return (
    // Обрабатываем конструкцию: <>.
    <>
      {/* Выводим текстовое содержимое в JSX. */}
      <div
        ref={frameRef}
        className="relative flex h-full w-full items-start p-2"
      >
        {/* Выводим текстовое содержимое в JSX. */}
        <div
          // Обрабатываем конструкцию: ref.
          ref={shellRef}
          // Обрабатываем конструкцию: data-corner.
          data-corner={corner}
          // Панель всегда в DOM: прорисовывается круговой маской
          // clip-path: circle() из точки клика, как меню в Telegram.
          // Маска открывает всю поверхность целиком — фон, границы,
          // скругления и содержимое; радиус полного покрытия посчитан
          // в beginOpen от дальнего угла панели. При закрытии круг
          // схлопывается обратно в ту же точку. Никакого масштаба:
          // анимируется только радиус clip-path.
          // Обрабатываем конструкцию: style.
          style={
            {
              // Обрабатываем конструкцию: --origin-x.
              "--origin-x": `${reveal.x}px`,
              // Обрабатываем конструкцию: --origin-y.
              "--origin-y": `${reveal.y}px`,
              // Обрабатываем конструкцию: --reveal-radius.
              "--reveal-radius": `${reveal.r}px`,
              // Обрабатываем конструкцию: clipPath.
              clipPath: menuOpen
                ? "circle(var(--reveal-radius) at var(--origin-x) var(--origin-y))"
                : "circle(0px at var(--origin-x) var(--origin-y))",
              // Обрабатываем конструкцию: transition.
              transition: "clip-path 400ms cubic-bezier(0.16, 1, 0.3, 1)",
              // Закрываем текущий блок.
            } as CSSProperties
          }
          // Обрабатываем конструкцию: className.
          className={cn(
            // Обрабатываем конструкцию: tray-menu-shell border-glass-border bg-bg-secondary/98 ….
            "tray-menu-shell border-glass-border bg-bg-secondary/98 flex w-full flex-col will-change-[clip-path]",
            // Обрабатываем конструкцию: rounded-lg border p-1.5 shadow-2xl.
            "rounded-lg border p-1.5 shadow-2xl",
            // Закрытая маска не должна перехватывать клики прозрачной зоны.
            // Обрабатываем конструкцию: menuOpen.
            menuOpen ? "pointer-events-auto" : "pointer-events-none"
            // Закрываем выражение или список аргументов.
          )}
          // Продолжаем выражение.
        >
          {/* Выводим текстовое содержимое в JSX. */}
          <header className="flex items-center gap-2 px-2 py-1.5">
            {/* Выводим текстовое содержимое в JSX. */}
            {/* — разделитель логических блоков — */}

            {/* Выводим текстовое содержимое в JSX. */}
            <span className="text-text-primary min-w-0 flex-1 truncate text-xs font-semibold">
              {/* Выводим текстовое содержимое в JSX. */}
              Zapret
              {/* Обрабатываем конструкцию: </span>. */}
            </span>
            {/* — разделитель логических блоков — */}

            {/* Выводим текстовое содержимое в JSX. */}
            <Badge variant={isActive ? "success" : "neutral"} size="sm">
              {/* Выводим текстовое содержимое в JSX. */}
              {isActive
                ? // Обрабатываем конструкцию: ?.
                  // Продолжаем предыдущую конструкцию.
                  (subject ?? t("dashboard.tray.active"))
                : // Обрабатываем конструкцию: :.
                  // Продолжаем предыдущую конструкцию.
                  t("dashboard.tray.disconnected")}
              {/* Выводим текстовое содержимое в JSX. */}
            </Badge>
            {/* Выводим текстовое содержимое в JSX. */}
          </header>
          {/* — разделитель логических блоков — */}

          {/* Выводим текстовое содержимое в JSX. */}
          <Separator />
          {/* — разделитель логических блоков — */}

          {/* Выводим текстовое содержимое в JSX. */}
          <MenuRow
            label={t("dashboard.tray.run")}
            icon={Play}
            action="run"
            // Обрабатываем конструкцию: onSelect.
            onSelect={runAction}
          />
          {/* Выводим текстовое содержимое в JSX. */}
          <MenuRow
            // Обрабатываем конструкцию: label.
            label={t("dashboard.tray.stop")}
            // Обрабатываем конструкцию: icon.
            icon={Square}
            // Обрабатываем конструкцию: action.
            action="stop"
            // Обрабатываем конструкцию: onSelect.
            onSelect={runAction}
            // Продолжаем выражение.
          />
          {/* Выводим текстовое содержимое в JSX. */}
          <button
            // Обрабатываем конструкцию: type.
            type="button"
            // Обрабатываем конструкцию: onClick.
            onClick={vpnAction}
            // Обрабатываем конструкцию: className.
            className={cn(
              // Обрабатываем конструкцию: group flex w-full items-center gap-2 rounded-md px-2 py….
              "group flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left",
              // Обрабатываем конструкцию: text-text-secondary hover:text-text-primary text-[13px].
              "text-text-secondary hover:text-text-primary text-[13px]",
              // Обрабатываем конструкцию: hover:bg-glass-hover transition-colors duration-100.
              "hover:bg-glass-hover transition-colors duration-100"
              // Закрываем выражение или список аргументов.
            )}
            // Продолжаем выражение.
          >
            {/* Выводим текстовое содержимое в JSX. */}
            {isVpn ? (
              // Рендерим самозакрывающийся элемент Unlock.
              <Unlock
                // Обрабатываем конструкцию: aria-hidden.
                aria-hidden="true"
                // Обрабатываем конструкцию: className.
                className="text-text-tertiary group-hover:text-text-primary size-3.5 shrink-0"
                // Обрабатываем конструкцию: strokeWidth.
                strokeWidth={2}
                // Продолжаем выражение.
              />
            ) : (
              // Закрываем выражение или список аргументов.
              // Закрываем выражение или список аргументов.
              // Закрываем выражение или список аргументов.
              // Закрываем выражение или список аргументов.
              // Продолжаем предыдущую конструкцию.
              // Закрываем выражение или список аргументов.
              // Рендерим самозакрывающийся элемент Lock.
              <Lock
                // Обрабатываем конструкцию: aria-hidden.
                aria-hidden="true"
                // Обрабатываем конструкцию: className.
                className="text-text-tertiary group-hover:text-text-primary size-3.5 shrink-0"
                // Обрабатываем конструкцию: strokeWidth.
                strokeWidth={2}
                // Продолжаем выражение.
              />
              // Закрываем выражение или список аргументов.
            )}
            {/* Выводим текстовое содержимое в JSX. */}
            <span className="truncate">
              {/* Выводим текстовое содержимое в JSX. */}
              {isVpn
                ? // Обрабатываем конструкцию: ?.
                  // Продолжаем предыдущую конструкцию.
                  t("dashboard.tray.vpnDisconnect")
                : // Обрабатываем конструкцию: :.
                  // Продолжаем предыдущую конструкцию.
                  t("dashboard.tray.vpnConnect")}
              {/* Выводим текстовое содержимое в JSX. */}
            </span>
            {/* Выводим текстовое содержимое в JSX. */}
          </button>
          {/* — разделитель логических блоков — */}

          {/* Выводим текстовое содержимое в JSX. */}
          <Separator />
          {/* — разделитель логических блоков — */}

          {/* Выводим текстовое содержимое в JSX. */}
          <MenuRow
            // Обрабатываем конструкцию: label.
            label={t("dashboard.tray.dashboard")}
            // Обрабатываем конструкцию: icon.
            icon={LayoutDashboard}
            // Обрабатываем конструкцию: action.
            action="dashboard"
            // Обрабатываем конструкцию: onSelect.
            onSelect={runAction}
            // Продолжаем выражение.
          />
          {/* Выводим текстовое содержимое в JSX. */}
          <MenuRow
            // Обрабатываем конструкцию: label.
            label={t("dashboard.tray.strategies")}
            // Обрабатываем конструкцию: icon.
            icon={Layers}
            // Обрабатываем конструкцию: action.
            action="strategies"
            // Обрабатываем конструкцию: onSelect.
            onSelect={runAction}
            // Продолжаем выражение.
          />
          {/* Выводим текстовое содержимое в JSX. */}
          <MenuRow
            // Обрабатываем конструкцию: label.
            label={t("dashboard.tray.logs")}
            // Обрабатываем конструкцию: icon.
            icon={ScrollText}
            // Обрабатываем конструкцию: action.
            action="logs"
            // Обрабатываем конструкцию: onSelect.
            onSelect={runAction}
            // Продолжаем выражение.
          />
          {/* Выводим текстовое содержимое в JSX. */}
          <MenuRow
            // Обрабатываем конструкцию: label.
            label={t("dashboard.tray.settings")}
            // Обрабатываем конструкцию: icon.
            icon={SettingsIcon}
            // Обрабатываем конструкцию: action.
            action="settings"
            // Обрабатываем конструкцию: onSelect.
            onSelect={runAction}
            // Продолжаем выражение.
          />
          {/* Выводим текстовое содержимое в JSX. */}
          <MenuRow
            // Обрабатываем конструкцию: label.
            label={t("dashboard.tray.about")}
            // Обрабатываем конструкцию: icon.
            icon={Info}
            // Обрабатываем конструкцию: action.
            action="about"
            // Обрабатываем конструкцию: onSelect.
            onSelect={runAction}
            // Продолжаем выражение.
          />
          {/* — разделитель логических блоков — */}

          {/* Выводим текстовое содержимое в JSX. */}
          <Separator />
          {/* — разделитель логических блоков — */}

          {/* Выводим текстовое содержимое в JSX. */}
          <MenuRow
            // Обрабатываем конструкцию: label.
            label={t("dashboard.tray.checkUpdates")}
            // Обрабатываем конструкцию: icon.
            icon={RefreshCw}
            // Обрабатываем конструкцию: action.
            action="updates"
            // Обрабатываем конструкцию: onSelect.
            onSelect={runAction}
            // Продолжаем выражение.
          />
          {/* — разделитель логических блоков — */}

          {/* Выводим текстовое содержимое в JSX. */}
          <Separator />
          {/* — разделитель логических блоков — */}

          {/* Выводим текстовое содержимое в JSX. */}
          <MenuRow
            // Обрабатываем конструкцию: label.
            label={t("dashboard.tray.quit")}
            // Обрабатываем конструкцию: icon.
            icon={LogOut}
            // Обрабатываем конструкцию: action.
            action="quit"
            // Обрабатываем конструкцию: onSelect.
            onSelect={runAction}
            // Продолжаем выражение.
          />
          {/* Выводим текстовое содержимое в JSX. */}
        </div>
        {/* Выводим текстовое содержимое в JSX. */}
      </div>
      {/* Выводим текстовое содержимое в JSX. */}
    </>
    // Закрываем выражение или список аргументов.
  );
  // Закрываем текущий блок.
}
// — разделитель логических блоков —
