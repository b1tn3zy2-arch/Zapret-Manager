// Импортируем зависимости из модуля lucide-react.
import { ChevronDown, Download, RefreshCw, Wrench } from "lucide-react";
// Импортируем зависимости из модуля react.
import { useState } from "react";
// — разделитель логических блоков —

// Импортируем зависимости из модуля @/components/ui.
import {
  // Подключаем именованный импорт Badge.
  Badge,
  // Подключаем именованный импорт Button.
  Button,
  // Подключаем именованный импорт Collapsible.
  Collapsible,
  // Подключаем именованный импорт Dropdown.
  Dropdown,
  // Подключаем именованный импорт Input.
  Input,
  // Подключаем именованный импорт Spinner.
  Spinner,
  // Подключаем именованный импорт Text.
  Text,
  // Подключаем именованный импорт Toggle.
  Toggle,
  // Закрываем текущий блок.
} from "@/components/ui";
// Импортируем зависимости из модуля @/hooks/useServiceConfig.
import { useServiceConfig } from "@/hooks/useServiceConfig";
// Импортируем зависимости из модуля @/i18n.
import { useI18n } from "@/i18n";
// Импортируем зависимости из модуля @/lib/serviceCommands.
import {
  // Подключаем именованный импорт saveCheckUpdates.
  saveCheckUpdates,
  // Подключаем именованный импорт saveGameFilter.
  saveGameFilter,
  // Подключаем именованный импорт saveIpsetState.
  saveIpsetState,
  // Подключаем именованный импорт saveYoutubeWsMode.
  saveYoutubeWsMode,
  // Подключаем именованный импорт updateIpsetList.
  updateIpsetList,
  // Закрываем текущий блок.
} from "@/lib/serviceCommands";
// — разделитель логических блоков —

// Варианты игрового фильтра, как в service.bat.
const GAME_MODES = ["disabled", "all", "tcp", "udp"] as const;
// Варианты YouTube WS.
const WS_MODES = [
  // Выполняем операцию: "disabled".
  "disabled",
  // Выполняем операцию: "ws-fake".
  "ws-fake",
  // Выполняем операцию: "ws-disorder".
  "ws-disorder",
  // Выполняем операцию: "ws-disorder2".
  "ws-disorder2",
  // Закрываем массив или коллекцию.
] as const;
// Варианты IPSet.
const IPSET_STATES = ["loaded", "none", "any"] as const;
// — разделитель логических блоков —

// Короткая подпись состояния службы.
function stateLabel(value: string, t: ReturnType<typeof useI18n>["t"]): string {
  // sc.exe печатает STATE с словом состояния.
  if (value.toLowerCase().includes("running")) {
    // Возвращаем результат: t(strategies.page.service.running).
    return t("strategies.page.service.running");
    // Закрываем текущий блок.
  }

  // Проверяем бизнес-условие: value.toLowerCase().includes(stopped).
  if (value.toLowerCase().includes("stopped")) {
    // Возвращаем результат: t(strategies.page.service.stopped).
    return t("strategies.page.service.stopped");
    // Закрываем текущий блок.
  }

  // Возвращаем результат: t(strategies.page.service.notInstalled).
  return t("strategies.page.service.notInstalled");
  // Закрываем текущий блок.
}
// — разделитель логических блоков —

// Применяем атрибут к следующему объявлению.
export default function ServiceSettingsPanel() {
  // Обрабатываем конструкцию: const { t }.
  const { t } = useI18n();
  // Обрабатываем конструкцию: const { config, busy, error, reload, apply }.
  const { config, busy, error, reload, apply } = useServiceConfig();
  // Обрабатываем конструкцию: const [open, setOpen].
  const [open, setOpen] = useState(false);
  // Черновики диапазонов: null означает «как в конфигурации».
  const [draftTcp, setDraftTcp] = useState<string | null>(null);
  // Обрабатываем конструкцию: const [draftUdp, setDraftUdp].
  const [draftUdp, setDraftUdp] = useState<string | null>(null);
  // Обрабатываем конструкцию: const [notice, setNotice].
  const [notice, setNotice] = useState<string | null>(null);
  // Обрабатываем конструкцию: const tcp.
  const tcp = draftTcp ?? config?.gameFilterTcp ?? "";
  // Обрабатываем конструкцию: const udp.
  const udp = draftUdp ?? config?.gameFilterUdp ?? "";
  // — разделитель логических блоков —

  // Обрабатываем конструкцию: const gameOptions.
  const gameOptions = GAME_MODES.map((mode) => ({
    // Обрабатываем конструкцию: value.
    value: mode,
    // Обрабатываем конструкцию: label.
    label: t(`strategies.page.service.game_${mode}`),
    // Закрываем текущий блок.
  }));
  // Обрабатываем конструкцию: const wsOptions.
  const wsOptions = WS_MODES.map((mode) => ({
    // Обрабатываем конструкцию: value.
    value: mode,
    // Обрабатываем конструкцию: label.
    label: t(`strategies.page.service.ws_${mode}`),
    // Закрываем текущий блок.
  }));
  // Обрабатываем конструкцию: const ipsetOptions.
  const ipsetOptions = IPSET_STATES.map((state) => ({
    // Обрабатываем конструкцию: value.
    value: state,
    // Обрабатываем конструкцию: label.
    label: t(`strategies.page.service.ipset_${state}`),
    // Закрываем текущий блок.
  }));
  // — разделитель логических блоков —

  // Обрабатываем конструкцию: return.
  return (
    // Обрабатываем конструкцию: <div className=border-border bg-bg-secondary rounded-xl border>.
    <div className="border-border bg-bg-secondary rounded-xl border">
      {/* Кнопка-заголовок раскрывает панель. */}
      <button
        // Обрабатываем конструкцию: type.
        type="button"
        // Обрабатываем конструкцию: onClick.
        onClick={() => {
          // Обрабатываем конструкцию: setOpen.
          setOpen((value) => !value);
          // При открытии подтягиваем свежее состояние движка.
          if (!open) {
            // Обрабатываем конструкцию: void reload().
            void reload();
            // Закрываем текущий блок.
          }
          // Закрываем текущий блок.
        }}
        // Обрабатываем конструкцию: aria-expanded.
        aria-expanded={open}
        // Обрабатываем конструкцию: className.
        className="flex w-full items-center gap-3 px-4 py-3 text-left"
        // Продолжаем выражение.
      >
        {/* Выводим текстовое содержимое в JSX. */}
        <Wrench
          // Выполняем операцию: aria-hidden="true".
          aria-hidden="true"
          // Обрабатываем конструкцию: className="text-accent-primary size-4 shrink-0".
          className="text-accent-primary size-4 shrink-0"
          // Продолжаем выражение.
        />
        {/* Выводим текстовое содержимое в JSX. */}
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          {/* Выводим текстовое содержимое в JSX. */}
          <Text size="sm" className="text-text-primary">
            {/* Выводим текстовое содержимое в JSX. */}
            {t("strategies.page.service.title")}
            {/* Выводим текстовое содержимое в JSX. */}
          </Text>
          {/* Выводим текстовое содержимое в JSX. */}
          <Text variant="caption" size="sm" className="text-text-tertiary">
            {/* Выводим текстовое содержимое в JSX. */}
            {t("strategies.page.service.subtitle")}
            {/* Выводим текстовое содержимое в JSX. */}
          </Text>
          {/* Выводим текстовое содержимое в JSX. */}
        </div>
        {/* Выводим текстовое содержимое в JSX. */}
        <ChevronDown
          // Обрабатываем конструкцию: aria-hidden.
          aria-hidden="true"
          // Обрабатываем конструкцию: className.
          className={`text-text-tertiary size-4 shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
          // Продолжаем выражение.
        />
        {/* Выводим текстовое содержимое в JSX. */}
      </button>
      {/* Тело панели: плавно разворачивается по высоте.
          CSS-grid не пересчитывает высоту вручную, поэтому соседний
          список двигается без рывка на старте и в конце анимации. */}
      {/* Обрабатываем конструкцию: <Collapsible open={open}>. */}
      <Collapsible open={open}>
        {/* Обрабатываем конструкцию: <div className=border-border flex flex-col gap-4 border-t px-4 py-4>. */}
        <div className="border-border flex flex-col gap-4 border-t px-4 py-4">
          {/* Состояние движка. */}
          {config === null ? (
            // Обрабатываем конструкцию: <Spinner size=sm />.
            <Spinner size="sm" />
          ) : (
            // Закрываем выражение или список аргументов.
            // Закрываем выражение или список аргументов.
            // Закрываем выражение или список аргументов.
            // Закрываем выражение или список аргументов.
            // Обрабатываем конструкцию: <div className=flex flex-wrap gap-2>.
            <div className="flex flex-wrap gap-2">
              {/* Версия пакета. */}
              <Badge variant="neutral">
                {/* Выводим текстовое содержимое в JSX. */}
                {t("strategies.page.service.version")} {config.version}
                {/* Обрабатываем конструкцию: </Badge>. */}
              </Badge>
              {/* Служба zapret. */}
              <Badge variant="neutral">
                {/* Выполняем операцию: zapret: {stateLabel(config.zapretService, t)}. */}
                zapret: {stateLabel(config.zapretService, t)}
                {/* Обрабатываем конструкцию: </Badge>. */}
              </Badge>
              {/* Драйвер WinDivert. */}
              <Badge variant="neutral">
                {/* Выполняем операцию: WinDivert: {stateLabel(config.windivertService, t)}. */}
                WinDivert: {stateLabel(config.windivertService, t)}
                {/* Обрабатываем конструкцию: </Badge>. */}
              </Badge>
              {/* Запущен ли winws. */}
              <Badge variant={config.winwsRunning ? "success" : "neutral"}>
                {/* Обрабатываем конструкцию: winws2:{" "}. */}
                winws2: {/* Выводим текстовое содержимое в JSX. */}
                {/* Выводим текстовое содержимое в JSX. */}
                {config.winwsRunning
                  ? // Продолжаем предыдущую конструкцию.
                    // Выполняем операцию: t("strategies.page.service.running").
                    t("strategies.page.service.running")
                  : // Продолжаем предыдущую конструкцию.
                    // Выполняем операцию: t("strategies.page.service.stopped")}.
                    t("strategies.page.service.stopped")}
                {/* Обрабатываем конструкцию: </Badge>. */}
              </Badge>
              {/* Кнопка перечитать состояние. */}
              <Button
                // Обрабатываем конструкцию: variant.
                variant="ghost"
                // Обрабатываем конструкцию: size.
                size="sm"
                // Обрабатываем конструкцию: icon.
                icon={<RefreshCw className="size-3.5" />}
                // Обрабатываем конструкцию: onClick.
                onClick={() => void apply(async () => undefined)}
                // Обрабатываем конструкцию: disabled.
                disabled={busy}
                // Продолжаем выражение.
              >
                {/* Выводим текстовое содержимое в JSX. */}
                {t("strategies.page.service.reload")}
                {/* Выводим текстовое содержимое в JSX. */}
              </Button>
              {/* Закрываем выражение или список аргументов. */}
            </div>
            // Закрываем выражение или список аргументов.
          )}
          {/* Игровой фильтр. */}
          <div className="flex flex-col gap-2">
            {/* Выводим текстовое содержимое в JSX. */}
            <Text size="sm" className="text-text-primary">
              {/* Выводим текстовое содержимое в JSX. */}
              {t("strategies.page.service.gameFilter")}
              {/* Выводим текстовое содержимое в JSX. */}
            </Text>
            {/* Выбор режима. */}
            <Dropdown
              // Обрабатываем конструкцию: value.
              value={
                // Выполняем операцию: (config?.gameFilterMode ??.
                (config?.gameFilterMode ??
                  // Выполняем операцию: "disabled") as (typeof GAME_MODES)[number].
                  "disabled") as (typeof GAME_MODES)[number]
                // Закрываем текущий блок.
              }
              // Обрабатываем конструкцию: options.
              options={gameOptions}
              // Обрабатываем конструкцию: disabled.
              disabled={busy}
              // Обрабатываем конструкцию: onChange.
              onChange={
                // Выполняем операцию: (mode) =>.
                (mode) =>
                  // Выполняем операцию: void apply(() => saveGameFilter(mode, tcp, udp)).
                  void apply(() => saveGameFilter(mode, tcp, udp))
                // Закрываем текущий блок.
              }
              // Продолжаем выражение.
            />
            {/* Диапазоны портов. */}
            <div className="flex flex-wrap items-end gap-2">
              {/* TCP. */}
              <Input
                // Обрабатываем конструкцию: variant.
                variant="filled"
                // Обрабатываем конструкцию: size.
                size="sm"
                // Обрабатываем конструкцию: aria-label.
                aria-label={t("strategies.page.service.tcpRange")}
                // Обрабатываем конструкцию: placeholder.
                placeholder={t("strategies.page.service.tcpRange")}
                // Обрабатываем конструкцию: value.
                value={tcp}
                // Обрабатываем конструкцию: onChange.
                onChange={(event) => setDraftTcp(event.target.value)}
                // Продолжаем выражение.
              />
              {/* UDP. */}
              <Input
                // Обрабатываем конструкцию: variant.
                variant="filled"
                // Обрабатываем конструкцию: size.
                size="sm"
                // Обрабатываем конструкцию: aria-label.
                aria-label={t("strategies.page.service.udpRange")}
                // Обрабатываем конструкцию: placeholder.
                placeholder={t("strategies.page.service.udpRange")}
                // Обрабатываем конструкцию: value.
                value={udp}
                // Обрабатываем конструкцию: onChange.
                onChange={(event) => setDraftUdp(event.target.value)}
                // Продолжаем выражение.
              />
              {/* Сохранить диапазоны. */}
              <Button
                // Обрабатываем конструкцию: variant.
                variant="secondary"
                // Обрабатываем конструкцию: size.
                size="sm"
                // Обрабатываем конструкцию: disabled.
                disabled={busy}
                // Обрабатываем конструкцию: onClick.
                onClick={
                  // Выполняем операцию: () =>.
                  () =>
                    // Выполняем операцию: void apply(async () => {.
                    void apply(async () => {
                      // Обрабатываем конструкцию: await saveGameFilter(…).
                      await saveGameFilter(
                        // Выполняем операцию: config?.gameFilterMode ?? "disabled".
                        config?.gameFilterMode ?? "disabled",
                        // Выполняем операцию: tcp.
                        tcp,
                        // Выполняем операцию: udp.
                        udp
                        // Закрываем выражение или список аргументов.
                      );
                      // После сохранения показываем значения из конфигурации.
                      setDraftTcp(null);
                      // Обрабатываем конструкцию: setDraftUdp.
                      setDraftUdp(null);
                      // Закрываем текущий блок.
                    })
                  // Закрываем текущий блок.
                }
                // Продолжаем выражение.
              >
                {/* Выводим текстовое содержимое в JSX. */}
                {t("strategies.page.service.save")}
                {/* Выводим текстовое содержимое в JSX. */}
              </Button>
              {/* Закрываем выражение или список аргументов. */}
            </div>
            {/* Обрабатываем конструкцию: </div>. */}
          </div>
          {/* YouTube WS. */}
          <div className="flex flex-col gap-2">
            {/* Выводим текстовое содержимое в JSX. */}
            <Text size="sm" className="text-text-primary">
              {/* Выводим текстовое содержимое в JSX. */}
              {t("strategies.page.service.youtubeWs")}
              {/* Выводим текстовое содержимое в JSX. */}
            </Text>
            {/* Выбор режима WS. */}
            <Dropdown
              // Обрабатываем конструкцию: value.
              value={
                // Выполняем операцию: (config?.youtubeWsMode ??.
                (config?.youtubeWsMode ??
                  // Выполняем операцию: "ws-disorder") as (typeof WS_MODES)[number].
                  "ws-disorder") as (typeof WS_MODES)[number]
                // Закрываем текущий блок.
              }
              // Обрабатываем конструкцию: options.
              options={wsOptions}
              // Обрабатываем конструкцию: disabled.
              disabled={busy}
              // Обрабатываем конструкцию: onChange.
              onChange={(mode) => void apply(() => saveYoutubeWsMode(mode))}
              // Продолжаем выражение.
            />
            {/* Обрабатываем конструкцию: </div>. */}
          </div>
          {/* IPSet. */}
          <div className="flex flex-col gap-2">
            {/* Выводим текстовое содержимое в JSX. */}
            <Text size="sm" className="text-text-primary">
              {/* Выводим текстовое содержимое в JSX. */}
              {t("strategies.page.service.ipset")}
              {/* Выводим текстовое содержимое в JSX. */}
            </Text>
            {/* Выбор состояния списка. */}
            <div className="flex flex-wrap items-center gap-2">
              {/* Выбор состояния. */}
              <Dropdown
                // Обрабатываем конструкцию: value.
                value={
                  // Выполняем операцию: (config?.ipsetState ?? "any") as (typeof IPSET_STATES)[number].
                  (config?.ipsetState ?? "any") as (typeof IPSET_STATES)[number]
                  // Закрываем текущий блок.
                }
                // Обрабатываем конструкцию: options.
                options={ipsetOptions}
                // Обрабатываем конструкцию: disabled.
                disabled={busy}
                // Обрабатываем конструкцию: onChange.
                onChange={(state) => void apply(() => saveIpsetState(state))}
                // Продолжаем выражение.
              />
              {/* Скачать свежий список. */}
              <Button
                // Обрабатываем конструкцию: variant.
                variant="secondary"
                // Обрабатываем конструкцию: size.
                size="sm"
                // Обрабатываем конструкцию: icon.
                icon={<Download className="size-3.5" />}
                // Обрабатываем конструкцию: disabled.
                disabled={busy}
                // Обрабатываем конструкцию: onClick.
                onClick={
                  // Выполняем операцию: () =>.
                  () =>
                    // Выполняем операцию: void apply(async () => {.
                    void apply(async () => {
                      // Обрабатываем конструкцию: const count.
                      const count = await updateIpsetList();
                      // Обрабатываем конструкцию: setNotice.
                      setNotice(
                        // Выполняем операцию: t("strategies.page.service.ipsetUpdated", { count }).
                        t("strategies.page.service.ipsetUpdated", { count })
                        // Закрываем выражение или список аргументов.
                      );
                      // Закрываем текущий блок.
                    })
                  // Закрываем текущий блок.
                }
                // Продолжаем выражение.
              >
                {/* Выводим текстовое содержимое в JSX. */}
                {t("strategies.page.service.ipsetUpdate")}
                {/* Выводим текстовое содержимое в JSX. */}
              </Button>
              {/* Закрываем выражение или список аргументов. */}
            </div>
            {/* Обрабатываем конструкцию: </div>. */}
          </div>
          {/* Автопроверка обновлений zapret. */}
          <label className="flex items-center justify-between gap-3">
            {/* Выводим текстовое содержимое в JSX. */}
            <span className="flex flex-col">
              {/* Выводим текстовое содержимое в JSX. */}
              <Text size="sm" className="text-text-primary">
                {/* Выводим текстовое содержимое в JSX. */}
                {t("strategies.page.service.checkUpdates")}
                {/* Выводим текстовое содержимое в JSX. */}
              </Text>
              {/* Выводим текстовое содержимое в JSX. */}
              <Text variant="caption" size="sm" className="text-text-tertiary">
                {/* Выводим текстовое содержимое в JSX. */}
                {t("strategies.page.service.checkUpdatesHint")}
                {/* Выводим текстовое содержимое в JSX. */}
              </Text>
              {/* Выводим текстовое содержимое в JSX. */}
            </span>
            {/* Переключатель. */}
            <Toggle
              // Обрабатываем конструкцию: checked.
              checked={config?.checkUpdates ?? false}
              // Обрабатываем конструкцию: onChange.
              onChange={
                // Выполняем операцию: (enabled) =>.
                (enabled) =>
                  // Выполняем операцию: void apply(() => saveCheckUpdates(enabled)).
                  void apply(() => saveCheckUpdates(enabled))
                // Закрываем текущий блок.
              }
              // Продолжаем выражение.
            />
            {/* Обрабатываем конструкцию: </label>. */}
          </label>
          {/* Ошибки и подтверждения. */}
          {error !== null ? (
            // Обрабатываем конструкцию: <Text variant=caption size=sm className=text-accent-danger>.
            <Text variant="caption" size="sm" className="text-accent-danger">
              {/* Выводим текстовое содержимое в JSX. */}
              {error}
              {/* Выводим текстовое содержимое в JSX. */}
            </Text>
          ) : // Закрываем выражение или список аргументов.
          // Выполняем операцию: null}.
          null}
          {/* Выводим текстовое содержимое в JSX. */}
          {notice !== null ? (
            // Обрабатываем конструкцию: <Text variant=caption size=sm className=text-accent-success>.
            <Text variant="caption" size="sm" className="text-accent-success">
              {/* Выводим текстовое содержимое в JSX. */}
              {notice}
              {/* Выводим текстовое содержимое в JSX. */}
            </Text>
          ) : // Закрываем выражение или список аргументов.
          // Выполняем операцию: null}.
          null}
          {/* Закрываем выражение или список аргументов. */}
        </div>
        {/* Обрабатываем конструкцию: </Collapsible>. */}
      </Collapsible>
      {/* Закрываем выражение или список аргументов. */}
    </div>
    // Закрываем выражение или список аргументов.
  );
  // Закрываем текущий блок.
}
