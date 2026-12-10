// Импортируем зависимости из модуля react.
import { useCallback, useEffect, useState } from "react";
// Импортируем зависимости из модуля @/i18n.
import { useI18n } from "@/i18n";
// Импортируем зависимости из модуля lucide-react.
import { History, RotateCcw } from "lucide-react";
// — разделитель логических блоков —

// Импортируем зависимости из модуля @/components/ui.
import { Button, Modal, Text } from "@/components/ui";
// Импортируем зависимости из модуля @/lib/utils.
import { toErrorMessage } from "@/lib/utils";
// Импортируем зависимости из модуля @/hooks/useUpdater.
import { useUpdater } from "@/hooks/useUpdater";
// Импортируем зависимости из модуля @/lib/trafficUtils.
import { formatBytes } from "@/lib/trafficUtils";
// Импортируем зависимости из модуля @/lib/updateUtils.
import { formatVersion } from "@/lib/updateUtils";
// Импортируем зависимости из модуля @/types.
import type { UpdateBackupInfo } from "@/types";
// — разделитель логических блоков —

// Объявляем функцию BackupHistory.
function BackupHistory() {
  // Обрабатываем конструкцию: const { t, language } = useI18n().
  const { t, language } = useI18n();
  // Обрабатываем конструкцию: const { loadBackups, rollback } = useUpdater().
  const { loadBackups, rollback } = useUpdater();
  // Обрабатываем конструкцию: const [backups, setBackups] = useState<UpdateBackupInfo….
  const [backups, setBackups] = useState<UpdateBackupInfo[]>([]);
  // Обрабатываем конструкцию: const [isBusy, setIsBusy] = useState(false).
  const [isBusy, setIsBusy] = useState(false);
  // Загружен ли список хотя бы раз: до этого пустой список — не «нет бэкапов».
  // Обрабатываем конструкцию: const [loaded, setLoaded] = useState(false).
  const [loaded, setLoaded] = useState(false);
  // Ошибка загрузки списка: показывается отдельно от пустого состояния.
  // Обрабатываем конструкцию: const [loadError, setLoadError] = useState<string | null>(null).
  const [loadError, setLoadError] = useState<string | null>(null);
  // Бэкап, ожидающий подтверждения отката в модалке.
  // Обрабатываем конструкцию: const [pending, setPending] = useState<UpdateBackupInfo | null>(null).
  const [pending, setPending] = useState<UpdateBackupInfo | null>(null);
  // — разделитель логических блоков —

  // Обрабатываем конструкцию: const refresh = useCallback((): void => {.
  const refresh = useCallback((): void => {
    // Цепочка промисов, а не async/await: setState только в колбэках,
    // иначе react-hooks/set-state-in-effect ругается на вызов из эффекта.
    // Обрабатываем конструкцию: void loadBackups().
    void loadBackups()
      // Продолжаем цепочку вызовов.
      .then((list) => {
        // Обрабатываем конструкцию: setBackups.
        setBackups(list);
        // Обрабатываем конструкцию: setLoadError.
        setLoadError(null);
        // Закрываем текущий блок.
      })
      // Продолжаем цепочку вызовов.
      .catch((caught: unknown) => {
        // Обрабатываем конструкцию: setLoadError.
        setLoadError(toErrorMessage(caught));
        // Закрываем текущий блок.
      })
      // Продолжаем цепочку вызовов.
      .finally(() => {
        // Обрабатываем конструкцию: setLoaded.
        setLoaded(true);
        // Закрываем текущий блок.
      });
    // Закрываем текущий блок.
  }, [loadBackups]);
  // — разделитель логических блоков —

  // Обрабатываем конструкцию: useEffect.
  useEffect(() => {
    // Обрабатываем конструкцию: refresh.
    refresh();
    // Закрываем текущий блок.
  }, [refresh]);
  // — разделитель логических блоков —

  // До первой загрузки и при её сбое пустое состояние не показываем:
  // загрузка, ошибка и реальное отсутствие бэкапов — три разных текста.
  // Проверяем бизнес-условие: backups.length === 0.
  if (backups.length === 0) {
    // Проверяем бизнес-условие: loadError !== null.
    if (loadError !== null) {
      // Возвращаем результат: ( <div className=flex flex-col items-start gap-2>….
      return (
        // Обрабатываем конструкцию: <div className=flex flex-col items-start gap-2>.
        <div className="flex flex-col items-start gap-2">
          {/* Выводим текстовое содержимое в JSX. */}
          <Text variant="caption" size="sm" className="text-accent-danger">
            {/* Выводим текстовое содержимое в JSX. */}
            {t("updates.backupLoadFailed")} {loadError}
            {/* Выводим текстовое содержимое в JSX. */}
          </Text>
          {/* Выводим текстовое содержимое в JSX. */}
          <Button
            // Обрабатываем конструкцию: size.
            size="sm"
            // Обрабатываем конструкцию: variant.
            variant="secondary"
            // Обрабатываем конструкцию: onClick.
            onClick={() => {
              // Обрабатываем конструкцию: void refresh().
              void refresh();
              // Закрываем текущий блок.
            }}
            // Продолжаем выражение.
          >
            {/* Выводим текстовое содержимое в JSX. */}
            {t("common.retry")}
            {/* Выводим текстовое содержимое в JSX. */}
          </Button>
          {/* Выводим текстовое содержимое в JSX. */}
        </div>
        // Закрываем выражение или список аргументов.
      );
      // Закрываем текущий блок.
    }

    // Возвращаем результат: ( <p className=text-text-tertiary text-xs>{loaded ? t(updates….
    return (
      // Обрабатываем конструкцию: <p className=text-text-tertiary text-xs>.
      <p className="text-text-tertiary text-xs">
        {/* Выводим текстовое содержимое в JSX. */}
        {loaded ? t("updates.backupEmpty") : t("updates.backupLoading")}
        {/* Выводим текстовое содержимое в JSX. */}
      </p>
      // Закрываем выражение или список аргументов.
    );
    // Закрываем текущий блок.
  }
  // — разделитель логических блоков —

  // Возвращаем результат: ( <div className=flex flex-col gap-2> {backups.map((bac….
  return (
    // Обрабатываем конструкцию: <div className=flex flex-col gap-2>.
    <div className="flex flex-col gap-2">
      {/* Выводим текстовое содержимое в JSX. */}
      {backups.map((backup) => (
        // Обрабатываем конструкцию: <div key={backup.path} className=border-glass-border bg….
        <div
          // Обрабатываем конструкцию: key.
          key={backup.path}
          // Обрабатываем конструкцию: className.
          className="border-glass-border bg-bg-secondary/40 flex items-center justify-between gap-3 rounded-lg border px-3 py-2"
          // Продолжаем выражение.
        >
          {/* Выводим текстовое содержимое в JSX. */}
          <span className="flex items-center gap-2 text-xs">
            {/* Выводим текстовое содержимое в JSX. */}
            <History
              // Обрабатываем конструкцию: aria-hidden.
              aria-hidden="true"
              // Обрабатываем конструкцию: className.
              className="text-text-tertiary size-3.5"
              // Продолжаем выражение.
            />
            {/* Выводим текстовое содержимое в JSX. */}
            <span className="text-text-primary font-mono">
              {/* Выводим текстовое содержимое в JSX. */}
              {new Date(backup.timestamp).toLocaleString(
                language === "en" ? "en-US" : "ru-RU"
              )}
              {/* Выводим текстовое содержимое в JSX. */}
            </span>
            {/* Выводим текстовое содержимое в JSX. */}
            <span className="text-text-tertiary">
              {/* Выводим текстовое содержимое в JSX. */}
              {formatVersion(backup.version)} · {formatBytes(backup.size)}
              {/* Выводим текстовое содержимое в JSX. */}
            </span>
            {/* Выводим текстовое содержимое в JSX. */}
          </span>
          {/* — разделитель логических блоков — */}

          {/* Выводим текстовое содержимое в JSX. */}
          <Button
            // Обрабатываем конструкцию: size.
            size="sm"
            // Обрабатываем конструкцию: variant.
            variant="secondary"
            // Обрабатываем конструкцию: disabled.
            disabled={isBusy}
            // Обрабатываем конструкцию: onClick.
            onClick={() => {
              // Откат открывает подтверждение: восстановление необратимо
              // для текущей версии ресурсов.
              // Обрабатываем конструкцию: setPending.
              setPending(backup);
              // Закрываем текущий блок.
            }}
            // Обрабатываем конструкцию: icon.
            icon={<RotateCcw aria-hidden="true" className="size-3.5" />}
            // Продолжаем выражение.
          >
            {/* Выводим текстовое содержимое в JSX. */}
            {t("updates.revert")}
            {/* Выводим текстовое содержимое в JSX. */}
          </Button>
          {/* Выводим текстовое содержимое в JSX. */}
        </div>
        // Закрываем выражение или список аргументов.
      ))}
      {/* Выводим текстовое содержимое в JSX. */}
      <Modal
        // Обрабатываем конструкцию: open.
        open={pending !== null}
        // Обрабатываем конструкцию: onClose.
        onClose={() => {
          // Обрабатываем конструкцию: setPending.
          setPending(null);
          // Закрываем текущий блок.
        }}
        // Обрабатываем конструкцию: title.
        title={t("updates.revert")}
        // Обрабатываем конструкцию: size.
        size="sm"
        // Обрабатываем конструкцию: footer.
        footer={
          // Обрабатываем конструкцию: <>.
          <>
            {/* Выводим текстовое содержимое в JSX. */}
            <Button
              // Обрабатываем конструкцию: size.
              size="sm"
              // Обрабатываем конструкцию: variant.
              variant="secondary"
              // Обрабатываем конструкцию: disabled.
              disabled={isBusy}
              // Обрабатываем конструкцию: onClick.
              onClick={() => {
                // Обрабатываем конструкцию: setPending.
                setPending(null);
                // Закрываем текущий блок.
              }}
              // Продолжаем выражение.
            >
              {/* Выводим текстовое содержимое в JSX. */}
              {t("common.cancel")}
              {/* Выводим текстовое содержимое в JSX. */}
            </Button>
            {/* Выводим текстовое содержимое в JSX. */}
            <Button
              // Обрабатываем конструкцию: size.
              size="sm"
              // Обрабатываем конструкцию: variant.
              variant="danger"
              // Обрабатываем конструкцию: disabled.
              disabled={isBusy}
              // Обрабатываем конструкцию: onClick.
              onClick={() => {
                // Проверяем бизнес-условие: pending === null.
                if (pending === null) {
                  // Завершаем функцию без возвращаемого значения.
                  return;
                  // Закрываем текущий блок.
                }

                // Обрабатываем конструкцию: setIsBusy.
                setIsBusy(true);
                // Обрабатываем конструкцию: void rollback(pending.path).finally(() => {.
                void rollback(pending.path)
                  // Продолжаем цепочку вызовов.
                  .catch(() => undefined)
                  // Продолжаем цепочку вызовов.
                  .finally(() => {
                    // Обрабатываем конструкцию: setIsBusy.
                    setIsBusy(false);
                    // Обрабатываем конструкцию: setPending.
                    setPending(null);
                    // Обрабатываем конструкцию: void refresh().
                    void refresh();
                    // Закрываем текущий блок.
                  });
                // Закрываем текущий блок.
              }}
              // Продолжаем выражение.
            >
              {/* Выводим текстовое содержимое в JSX. */}
              {t("updates.revert")}
              {/* Выводим текстовое содержимое в JSX. */}
            </Button>
            {/* Выводим текстовое содержимое в JSX. */}
          </>
          // Закрываем выражение или список аргументов.
        }
        // Продолжаем выражение.
      >
        {/* Выводим текстовое содержимое в JSX. */}
        <Text variant="body" size="sm" className="text-text-secondary">
          {/* Выводим текстовое содержимое в JSX. */}
          {t("updates.backupRollbackConfirm")}
          {/* Выводим текстовое содержимое в JSX. */}
        </Text>
        {/* Выводим текстовое содержимое в JSX. */}
      </Modal>
      {/* Выводим текстовое содержимое в JSX. */}
    </div>
    // Закрываем выражение или список аргументов.
  );
  // Закрываем текущий блок.
}
// — разделитель логических блоков —

// Обрабатываем конструкцию: export default BackupHistory;.
export default BackupHistory;
// — разделитель логических блоков —
