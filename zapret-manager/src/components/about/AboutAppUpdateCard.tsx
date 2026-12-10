// Импортируем зависимости из модуля lucide-react.
import {
  // Подключаем именованный импорт ChevronDown.
  ChevronDown,
  // Подключаем именованный импорт Download.
  Download,
  // Подключаем именованный импорт ExternalLink.
  ExternalLink,
  // Подключаем именованный импорт RefreshCw.
  RefreshCw,
  // Подключаем именованный импорт Sparkles.
  Sparkles,
  // Закрываем текущий блок.
} from "lucide-react";
// — разделитель логических блоков —

// Импортируем зависимости из модуля react.
import { useCallback, useState } from "react";
// — разделитель логических блоков —

// Импортируем зависимости из модуля @/components/ui.
import {
  // Подключаем именованный импорт Badge.
  Badge,
  // Подключаем именованный импорт Button.
  Button,
  // Подключаем именованный импорт Card.
  Card,
  // Подключаем именованный импорт Collapsible.
  Collapsible,
  // Подключаем именованный импорт Heading.
  Heading,
  // Подключаем именованный импорт Text.
  Text,
  // Закрываем текущий блок.
} from "@/components/ui";
// Импортируем зависимости из модуля @/lib/utils.
import { cn } from "@/lib/utils";
// Импортируем зависимости из модуля @/components/updates/UpdateProgress.
import UpdateProgressBar from "@/components/updates/UpdateProgress";
// Импортируем зависимости из модуля @/hooks/useAppUpdateActions.
import { useAppUpdateActions } from "@/hooks/useAppUpdateActions";
// Импортируем зависимости из модуля @/hooks/useAppUpdateProgress.
import { useAppUpdateProgressListener } from "@/hooks/useAppUpdateProgress";
// Импортируем зависимости из модуля @/i18n.
import { useI18n } from "@/i18n";
// Импортируем зависимости из модуля @/lib/updateUtils.
import { formatReleaseDate, formatVersion } from "@/lib/updateUtils";
// Импортируем зависимости из модуля @/lib/userCommands.
import { openExternalUrl } from "@/lib/userCommands";
// Импортируем зависимости из модуля @/stores/useAppUpdateStore.
import { useAppUpdateStore } from "@/stores/useAppUpdateStore";
// — разделитель логических блоков —

// Обрабатываем конструкцию: export.
export default function AboutAppUpdateCard() {
  // Обрабатываем конструкцию: const { t } = useI18n().
  const { t } = useI18n();
  // Обрабатываем конструкцию: const { check, download, install } = useAppUpdateActions().
  const { check, download, install } = useAppUpdateActions();
  // Обрабатываем конструкцию: const status = useAppUpdateStore((state) => state.status).
  const status = useAppUpdateStore((state) => state.status);
  // Обрабатываем конструкцию: const info = useAppUpdateStore((state) => state.info).
  const info = useAppUpdateStore((state) => state.info);
  // Обрабатываем конструкцию: const progress = useAppUpdateStore((state) => state.progress).
  const progress = useAppUpdateStore((state) => state.progress);
  // Обрабатываем конструкцию: const error = useAppUpdateStore((state) => state.error).
  const error = useAppUpdateStore((state) => state.error);
  // Обрабатываем конструкцию: const installerPath = useAppUpdateStore((state) => state.installerPath).
  const installerPath = useAppUpdateStore((state) => state.installerPath);
  // Список изменений раскрывается плавно, как остальные панели.
  const [notesOpen, setNotesOpen] = useState(false);
  // Локальный индикатор проверки: глобальный статус при быстрой ошибке
  // пролетает за один кадр, и спиннер не успевает показаться.
  // Обрабатываем конструкцию: const [isCheckingLocal, setIsCheckingLocal] = useState(….
  const [isCheckingLocal, setIsCheckingLocal] = useState(false);
  // Обрабатываем конструкцию: const handleCheck = useCallback(async (): Promise<voi….
  const handleCheck = useCallback(async (): Promise<void> => {
    // Обрабатываем конструкцию: setIsCheckingLocal.
    setIsCheckingLocal(true);
    // Обрабатываем конструкцию: const startedAt = Date.now().
    const startedAt = Date.now();

    // Пробуем выполнить блок с обработкой ошибок.
    try {
      // Ожидаем завершение асинхронной операции await check().
      await check();
      // Закрываем текущий блок.
    } finally {
      // Обрабатываем конструкцию: const elapsed = Date.now() - startedAt.
      const elapsed = Date.now() - startedAt;

      // Проверяем бизнес-условие: elapsed < 600.
      if (elapsed < 600) {
        // Ожидаем завершение асинхронной операции await new Promise(.
        await new Promise((resolve) => {
          // Обрабатываем конструкцию: window.setTimeout(resolve, 600 - elapsed).
          window.setTimeout(resolve, 600 - elapsed);
          // Закрываем текущий блок.
        });
        // Закрываем блок.
      }

      // Обрабатываем конструкцию: setIsCheckingLocal.
      setIsCheckingLocal(false);
      // Закрываем блок.
    }
    // Закрываем блок.
  }, [check]);

  // Обрабатываем конструкцию: useAppUpdateProgressListener.
  useAppUpdateProgressListener();

  // Объявляем переменную isBusy .
  const isBusy =
    // Обрабатываем конструкцию: status === "checking" ||.
    status === "checking" ||
    // Обрабатываем конструкцию: status === "downloading" ||.
    status === "downloading" ||
    // Обрабатываем конструкцию: status === "installing".
    status === "installing";
  // Объявляем переменную available .
  const available = info?.available === true && status !== "up-to-date";
  // Текст приходит из backend как есть; сравниваем через Unicode-escape,
  // чтобы проверка i18n не принимала служебную строку за текст интерфейса.
  const NO_RELEASES =
    // Выполняем операцию: "\u043d\u0435\u0442 \u043e\u043f\u0443\u0431\u043b\u0438\u043a.
    "\u043d\u0435\u0442 \u043e\u043f\u0443\u0431\u043b\u0438\u043a\u043e\u0432\u0430\u043d\u043d\u044b\u0445 \u0440\u0435\u043b\u0438\u0437\u043e\u0432";
  // Объявляем переменную noRelease .
  const noRelease =
    // Обрабатываем конструкцию: status === "error" && (error?.includes(NO_RELEASES) ?? false).
    status === "error" && (error?.includes(NO_RELEASES) ?? false);

  // Возвращаем результат: (.
  return (
    // Обрабатываем конструкцию: <Card className="flex flex-col gap-4" padding="lg">.
    <Card className="flex flex-col gap-4" padding="lg">
      {/* Обрабатываем конструкцию: <div className="flex flex-wrap items-start justify-between gap-3">. */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        {/* Обрабатываем конструкцию: <div className="flex items-start gap-3">. */}
        <div className="flex items-start gap-3">
          {/* Обрабатываем конструкцию: <span. */}
          <span
            // Обрабатываем конструкцию: className="text-accent-primary bg-accent-primary/10 flex size-.
            className="text-accent-primary bg-accent-primary/10 flex size-10 shrink-0 items-center justify-center rounded-xl"
            // Выполняем операцию: aria-hidden="true".
            aria-hidden="true"
            // Продолжаем выражение.
          >
            {/* Обрабатываем конструкцию: <Sparkles className="size-5" />. */}
            <Sparkles className="size-5" />
            {/* Обрабатываем конструкцию: </span>. */}
          </span>
          {/* Обрабатываем конструкцию: <div className="flex flex-col gap-1">. */}
          <div className="flex flex-col gap-1">
            {/* Обрабатываем конструкцию: <Heading level={2}>{t("about.appUpdate")}</Heading>. */}
            <Heading level={2}>{t("about.appUpdate")}</Heading>
            {/* Обрабатываем конструкцию: <Text variant="body" size="sm" className="text-text-secondary">. */}
            <Text variant="body" size="sm" className="text-text-secondary">
              {/* Выводим текстовое содержимое в JSX. */}
              {t("about.appUpdateHint")}
              {/* Обрабатываем конструкцию: </Text>. */}
            </Text>
            {/* Обрабатываем конструкцию: </div>. */}
          </div>
          {/* Обрабатываем конструкцию: </div>. */}
        </div>
        {/* Обрабатываем конструкцию: <Button. */}
        <Button
          // Обрабатываем конструкцию: size="sm".
          size="sm"
          // Обрабатываем конструкцию: variant="secondary".
          variant="secondary"
          // Обрабатываем конструкцию: loading={status === "checking"}.
          loading={isCheckingLocal || status === "checking"}
          // Обрабатываем конструкцию: disabled={isBusy}.
          disabled={isBusy}
          // Обрабатываем конструкцию: onClick={() => {.
          onClick={() => {
            // Выполняем операцию: void handleCheck().
            void handleCheck();
            // Закрываем текущий блок.
          }}
          // Обрабатываем конструкцию: icon={<RefreshCw aria-hidden="true" className="size-4" />}.
          icon={<RefreshCw aria-hidden="true" className="size-4" />}
          // Продолжаем выражение.
        >
          {/* Выводим текстовое содержимое в JSX. */}
          {t("about.checkAppUpdate")}
          {/* Обрабатываем конструкцию: </Button>. */}
        </Button>
        {/* Обрабатываем конструкцию: </div>. */}
      </div>

      {/* Обрабатываем конструкцию: <div className="flex flex-wrap items-center gap-3 text-sm">. */}
      <div className="flex flex-wrap items-center gap-3 text-sm">
        {/* Обрабатываем конструкцию: <span className="text-text-secondary">. */}
        <span className="text-text-secondary">
          {/* Выводим текстовое содержимое в JSX. */}
          {t("about.appUpdateCurrent")}:{" "}
          {/* Обрабатываем конструкцию: <span className="text-text-primary font-mono">. */}
          <span className="text-text-primary font-mono">
            {/* Выводим текстовое содержимое в JSX. */}
            {formatVersion(info?.currentVersion ?? "0.0.0")}
            {/* Обрабатываем конструкцию: </span>. */}
          </span>
          {/* Обрабатываем конструкцию: </span>. */}
        </span>
        {/* Выводим текстовое содержимое в JSX. */}
        {info !== null && info.latestVersion !== "" ? (
          // Обрабатываем конструкцию: <span className="text-text-secondary">.
          <span className="text-text-secondary">
            {/* Выводим текстовое содержимое в JSX. */}
            {t("about.appUpdateLatest")}:{" "}
            {/* Обрабатываем конструкцию: <span className="text-text-primary font-mono">. */}
            <span className="text-text-primary font-mono">
              {/* Выводим текстовое содержимое в JSX. */}
              {formatVersion(info.latestVersion)}
              {/* Обрабатываем конструкцию: </span>. */}
            </span>
            {/* Обрабатываем конструкцию: </span>. */}
          </span>
        ) : // Закрываем выражение или список аргументов.
        // Выполняем операцию: null}.
        null}
        {/* Выводим текстовое содержимое в JSX. */}
        {status === "available" ? (
          // Обрабатываем конструкцию: <Badge variant="accent">.
          <Badge variant="accent">
            {/* Выводим текстовое содержимое в JSX. */}
            {t("about.appUpdateAvailable", {
              // Обрабатываем конструкцию: version: info?.latestVersion ?? "".
              version: info?.latestVersion ?? "",
              // Закрываем текущий блок.
            })}
            {/* Обрабатываем конструкцию: </Badge>. */}
          </Badge>
        ) : // Закрываем выражение или список аргументов.
        // Обрабатываем конструкцию: status === "up-to-date" ? (.
        status === "up-to-date" ? (
          // Обрабатываем конструкцию: <Badge variant="success">{t("about.appUpdateUpToDate")}</Badge>.
          <Badge variant="success">{t("about.appUpdateUpToDate")}</Badge>
        ) : // Закрываем выражение или список аргументов.
        // Выполняем операцию: null}.
        null}
        {/* Обрабатываем конструкцию: </div>. */}
      </div>

      {/* Выводим текстовое содержимое в JSX. */}
      {info !== null && info.publishedAt !== "" ? (
        // Обрабатываем конструкцию: <Text variant="caption" className="text-text-tertiary">.
        <Text variant="caption" className="text-text-tertiary">
          {/* Выводим текстовое содержимое в JSX. */}
          {t("about.releaseDate")}: {formatReleaseDate(info.publishedAt)}
          {/* Обрабатываем конструкцию: </Text>. */}
        </Text>
      ) : // Закрываем выражение или список аргументов.
      // Выполняем операцию: null}.
      null}

      {/* Выводим текстовое содержимое в JSX. */}
      {noRelease ? (
        // Обрабатываем конструкцию: <Text variant="body" size="sm" className="text-text-tertiary">.
        <Text variant="body" size="sm" className="text-text-tertiary">
          {/* Выводим текстовое содержимое в JSX. */}
          {t("about.appUpdateNoReleases")}
          {/* Обрабатываем конструкцию: </Text>. */}
        </Text>
      ) : // Закрываем выражение или список аргументов.
      // Обрабатываем конструкцию: status === "error" && error !== null ? (.
      status === "error" && error !== null ? (
        // Обрабатываем конструкцию: <Text variant="body" size="sm" className="text-accent-danger">.
        <Text variant="body" size="sm" className="text-accent-danger">
          {/* Выводим текстовое содержимое в JSX. */}
          {error}
          {/* Обрабатываем конструкцию: </Text>. */}
        </Text>
      ) : // Закрываем выражение или список аргументов.
      // Выполняем операцию: null}.
      null}

      {/* Выводим текстовое содержимое в JSX. */}
      {available && info !== null ? (
        // Обрабатываем конструкцию: <>.
        <>
          {/* Выводим текстовое содержимое в JSX. */}
          {info.digest === "" ? (
            // Обрабатываем конструкцию: <Text variant="body" size="sm" className="text-accent-danger">.
            <Text variant="body" size="sm" className="text-accent-danger">
              {/* Выводим текстовое содержимое в JSX. */}
              {t("about.appUpdateNoDigest")}
              {/* Обрабатываем конструкцию: </Text>. */}
            </Text>
          ) : // Закрываем выражение или список аргументов.
          // Выполняем операцию: null}.
          null}
          {/* Выводим текстовое содержимое в JSX. */}
          {info.downloadUrl === "" ? (
            // Обрабатываем конструкцию: <Text variant="body" size="sm" className="text-accent-danger">.
            <Text variant="body" size="sm" className="text-accent-danger">
              {/* Выводим текстовое содержимое в JSX. */}
              {t("about.appUpdateNoAsset")}
              {/* Обрабатываем конструкцию: </Text>. */}
            </Text>
          ) : // Закрываем выражение или список аргументов.
          // Выполняем операцию: null}.
          null}

          {/* Выводим текстовое содержимое в JSX. */}
          {info.releaseNotes.trim() !== "" ? (
            // Обрабатываем конструкцию: <div className="border-glass-border bg-glass-bg overflow-hidden rounded-.
            <div className="border-glass-border bg-glass-bg overflow-hidden rounded-xl border">
              {/* Обрабатываем конструкцию: <button. */}
              <button
                // Обрабатываем конструкцию: type="button".
                type="button"
                // Выполняем операцию: aria-expanded={notesOpen}.
                aria-expanded={notesOpen}
                // Обрабатываем конструкцию: onClick={() => setNotesOpen((value) => !value)}.
                onClick={() => setNotesOpen((value) => !value)}
                // Обрабатываем конструкцию: className="text-text-primary flex w-full items-center justify-.
                className="text-text-primary flex w-full items-center justify-between gap-2 p-3 text-left text-sm"
                // Продолжаем выражение.
              >
                {/* Выводим текстовое содержимое в JSX. */}
                {t("about.releaseNotes")}
                {/* Обрабатываем конструкцию: <ChevronDown. */}
                <ChevronDown
                  // Выполняем операцию: aria-hidden="true".
                  aria-hidden="true"
                  // Обрабатываем конструкцию: className={cn(.
                  className={cn(
                    // Выполняем операцию: "text-text-tertiary size-4 shrink-0 transition-transform durat.
                    "text-text-tertiary size-4 shrink-0 transition-transform duration-200",
                    // Выполняем операцию: notesOpen && "rotate-180".
                    notesOpen && "rotate-180"
                    // Закрываем выражение или список аргументов.
                  )}
                  // Продолжаем выражение.
                />
                {/* Обрабатываем конструкцию: </button>. */}
              </button>
              {/* Обрабатываем конструкцию: <Collapsible open={notesOpen}>. */}
              <Collapsible open={notesOpen}>
                {/* Обрабатываем конструкцию: <p className="text-text-secondary max-h-48 overflow-y-auto px-3 pb-3 tex. */}
                <p className="text-text-secondary max-h-48 overflow-y-auto px-3 pb-3 text-sm whitespace-pre-wrap">
                  {/* Выводим текстовое содержимое в JSX. */}
                  {info.releaseNotes}
                  {/* Обрабатываем конструкцию: </p>. */}
                </p>
                {/* Обрабатываем конструкцию: </Collapsible>. */}
              </Collapsible>
              {/* Обрабатываем конструкцию: </div>. */}
            </div>
          ) : // Закрываем выражение или список аргументов.
          // Выполняем операцию: null}.
          null}

          {/* Обрабатываем конструкцию: <div className="flex flex-wrap gap-2">. */}
          <div className="flex flex-wrap gap-2">
            {/* Выводим текстовое содержимое в JSX. */}
            {status !== "downloaded" ? (
              // Обрабатываем конструкцию: <Button.
              <Button
                // Обрабатываем конструкцию: size="sm".
                size="sm"
                // Обрабатываем конструкцию: variant="primary".
                variant="primary"
                // Обрабатываем конструкцию: loading={status === "downloading"}.
                loading={status === "downloading"}
                // Обрабатываем конструкцию: disabled={.
                disabled={
                  // Выполняем операцию: isBusy || info.downloadUrl === "" || info.digest === "".
                  isBusy || info.downloadUrl === "" || info.digest === ""
                  // Закрываем текущий блок.
                }
                // Обрабатываем конструкцию: onClick={() => {.
                onClick={() => {
                  // Выполняем операцию: void download().
                  void download();
                  // Закрываем текущий блок.
                }}
                // Обрабатываем конструкцию: icon={<Download aria-hidden="true" className="size-4" />}.
                icon={<Download aria-hidden="true" className="size-4" />}
                // Продолжаем выражение.
              >
                {/* Выводим текстовое содержимое в JSX. */}
                {t("about.downloadUpdate")}
                {/* Обрабатываем конструкцию: </Button>. */}
              </Button>
            ) : (
              // Закрываем выражение или список аргументов.
              // Закрываем выражение или список аргументов.
              // Закрываем выражение или список аргументов.
              // Закрываем выражение или список аргументов.
              // Обрабатываем конструкцию: <Button.
              <Button
                // Обрабатываем конструкцию: size="sm".
                size="sm"
                // Обрабатываем конструкцию: variant="primary".
                variant="primary"
                // Обрабатываем конструкцию: loading={isBusy}.
                loading={isBusy}
                // Обрабатываем конструкцию: disabled={isBusy || installerPath === null}.
                disabled={isBusy || installerPath === null}
                // Обрабатываем конструкцию: onClick={() => {.
                onClick={() => {
                  // Выполняем операцию: void install().
                  void install();
                  // Закрываем текущий блок.
                }}
                // Продолжаем выражение.
              >
                {/* Выводим текстовое содержимое в JSX. */}
                {t("about.installUpdate")}
                {/* Обрабатываем конструкцию: </Button>. */}
              </Button>
              // Закрываем выражение или список аргументов.
            )}
            {/* Обрабатываем конструкцию: <Button. */}
            <Button
              // Обрабатываем конструкцию: size="sm".
              size="sm"
              // Обрабатываем конструкцию: variant="ghost".
              variant="ghost"
              // Обрабатываем конструкцию: disabled={isBusy}.
              disabled={isBusy}
              // Обрабатываем конструкцию: onClick={() => {.
              onClick={() => {
                // Выполняем операцию: void openExternalUrl(info.releaseUrl).catch(() => undefined).
                void openExternalUrl(info.releaseUrl).catch(() => undefined);
                // Закрываем текущий блок.
              }}
              // Обрабатываем конструкцию: icon={<ExternalLink aria-hidden="true" className="size-4" />}.
              icon={<ExternalLink aria-hidden="true" className="size-4" />}
              // Продолжаем выражение.
            >
              {/* Выводим текстовое содержимое в JSX. */}
              {t("about.releasePage")}
              {/* Обрабатываем конструкцию: </Button>. */}
            </Button>
            {/* Обрабатываем конструкцию: </div>. */}
          </div>

          {/* Выводим текстовое содержимое в JSX. */}
          {status === "downloaded" ? (
            // Обрабатываем конструкцию: <Text variant="caption" className="text-accent-primary">.
            <Text variant="caption" className="text-accent-primary">
              {/* Выводим текстовое содержимое в JSX. */}
              {t("about.appUpdateDownloaded")}
              {/* Обрабатываем конструкцию: </Text>. */}
            </Text>
          ) : // Закрываем выражение или список аргументов.
          // Выполняем операцию: null}.
          null}
          {/* Обрабатываем конструкцию: </>. */}
        </>
      ) : // Закрываем выражение или список аргументов.
      // Выполняем операцию: null}.
      null}

      {/* Выводим текстовое содержимое в JSX. */}
      {status === "downloading" && progress !== null ? (
        // Обрабатываем конструкцию: <UpdateProgressBar progress={progress} />.
        <UpdateProgressBar progress={progress} />
      ) : // Закрываем выражение или список аргументов.
      // Выполняем операцию: null}.
      null}

      {/* Выводим текстовое содержимое в JSX. */}
      {status === "installing" ? (
        // Обрабатываем конструкцию: <Text variant="body" size="sm" className="text-text-secondary">.
        <Text variant="body" size="sm" className="text-text-secondary">
          {/* Выводим текстовое содержимое в JSX. */}
          {t("about.appUpdateInstalling")}
          {/* Обрабатываем конструкцию: </Text>. */}
        </Text>
      ) : // Закрываем выражение или список аргументов.
      // Выполняем операцию: null}.
      null}
      {/* Обрабатываем конструкцию: </Card>. */}
    </Card>
    // Закрываем выражение или список аргументов.
  );
  // Закрываем текущий блок.
}
// — разделитель логических блоков —
