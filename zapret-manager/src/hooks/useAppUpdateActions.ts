// Импортируем зависимости из модуля @/i18n/core.
import { translateKey } from "@/i18n/core";
// Импортируем зависимости из модуля react.
import { useCallback } from "react";
// — разделитель логических блоков —

// Импортируем зависимости из модуля @/lib/appUpdateCommands.
import * as commands from "@/lib/appUpdateCommands";
// Импортируем зависимости из модуля @/lib/utils.
import { toErrorMessage } from "@/lib/utils";
// Импортируем зависимости из модуля @/stores/useAppUpdateStore.
import { useAppUpdateStore } from "@/stores/useAppUpdateStore";
// Импортируем зависимости из модуля @/stores/useLogsStore.
import { useLogsStore } from "@/stores/useLogsStore";
// — разделитель логических блоков —

// Обрабатываем конструкцию: export.
export interface AppUpdateActions {
  // Обрабатываем конструкцию: check.
  check: () => Promise<void>;
  // Обрабатываем конструкцию: download.
  download: () => Promise<void>;
  // Обрабатываем конструкцию: install.
  install: () => Promise<void>;
  // Закрываем текущий блок.
}
// — разделитель логических блоков —

// Обрабатываем конструкцию: export.
export function useAppUpdateActions(): AppUpdateActions {
  // Обрабатываем конструкцию: const addLog = useLogsStore((state) => state.addLog).
  const addLog = useLogsStore((state) => state.addLog);

  // Обрабатываем конструкцию: const check = useCallback(async () => { ...
  const check = useCallback(async () => {
    // Объявляем переменную state .
    const state = useAppUpdateStore.getState();
    // Обрабатываем конструкцию: state.
    state.setStatus("checking");
    // Обрабатываем конструкцию: state.
    state.setError(null);

    // Пробуем выполнить блок с обработкой ошибок.
    try {
      // Обрабатываем конструкцию: const info = await commands.requestAppUpdateCheck().
      const info = await commands.requestAppUpdateCheck();
      // Обрабатываем конструкцию: state.
      state.setInfo(info);
      // Обрабатываем конструкцию: state.
      state.setStatus(info.available ? "available" : "up-to-date");

      // Обрабатываем конструкцию: addLog.
      addLog({
        // Обрабатываем конструкцию: level.
        level: info.available ? "info" : "success",
        // Обрабатываем конструкцию: source.
        source: "system",
        // Обрабатываем конструкцию: message.
        message: info.available
          ? // Обрабатываем конструкцию: ?.
            // Продолжаем предыдущую конструкцию.
            translateKey("log.appUpdateAvailable", {
              // Обрабатываем конструкцию: from.
              from: info.currentVersion,
              // Обрабатываем конструкцию: to.
              to: info.latestVersion,
              // Закрываем текущий блок.
            })
          : // Обрабатываем конструкцию: :.
            // Продолжаем предыдущую конструкцию.
            translateKey("log.appUpdateUpToDate", {
              // Обрабатываем конструкцию: version: info.currentVersion.
              version: info.currentVersion,
              // Закрываем текущий блок.
            }),
        // Закрываем текущий блок.
      });
      // Закрываем текущий блок.
    } catch (caught) {
      // Объявляем переменную message .
      const message = toErrorMessage(caught);
      // Обрабатываем конструкцию: state.
      state.setError(message);
      // Обрабатываем конструкцию: state.
      state.setStatus("error");

      // Обрабатываем конструкцию: addLog.
      addLog({
        // Обрабатываем конструкцию: level.
        level: "error",
        // Обрабатываем конструкцию: source.
        source: "system",
        // Обрабатываем конструкцию: message.
        message: translateKey("log.appUpdateCheckFailed", { error: message }),
        // Закрываем текущий блок.
      });
      // Закрываем текущий блок.
    }
    // Закрываем текущий блок.
  }, [addLog]);

  // Обрабатываем конструкцию: const download = useCallback(async () => { ...
  const download = useCallback(async () => {
    // Объявляем переменную state .
    const state = useAppUpdateStore.getState();
    // Объявляем переменную info .
    const info = state.info;

    // Проверяем бизнес-условие: info === null || info.downloadUrl === "" || info.digest === "".
    if (info === null || info.downloadUrl === "" || info.digest === "") {
      // Завершаем функцию без возвращаемого значения.
      return;
      // Закрываем текущий блок.
    }

    // Обрабатываем конструкцию: state.
    state.setStatus("downloading");
    // Обрабатываем конструкцию: state.
    state.setProgress(null);
    // Обрабатываем конструкцию: state.
    state.setError(null);
    // Обрабатываем конструкцию: state.
    state.setInstallerPath(null);

    // Пробуем выполнить блок с обработкой ошибок.
    try {
      // Обрабатываем конструкцию: const path = await commands.downloadAppUpdate( info.downloadUrl, info.latestVersion, info.digest, info.assetName).
      const path = await commands.downloadAppUpdate(
        // Обрабатываем конструкцию: info.
        info.downloadUrl,
        // Обрабатываем конструкцию: info.
        info.latestVersion,
        // Обрабатываем конструкцию: info.
        info.digest,
        // Обрабатываем конструкцию: info.
        info.assetName
        // Закрываем выражение или список аргументов.
      );

      // Обрабатываем конструкцию: state.
      state.setInstallerPath(path);
      // Обрабатываем конструкцию: state.
      state.setStatus("downloaded");

      // Обрабатываем конструкцию: addLog.
      addLog({
        // Обрабатываем конструкцию: level.
        level: "success",
        // Обрабатываем конструкцию: source.
        source: "system",
        // Обрабатываем конструкцию: message.
        message: translateKey("log.appUpdateDownloaded", {
          // Обрабатываем конструкцию: name: info.assetName.
          name: info.assetName,
          // Закрываем текущий блок.
        }),
        // Закрываем текущий блок.
      });
      // Закрываем текущий блок.
    } catch (caught) {
      // Объявляем переменную message .
      const message = toErrorMessage(caught);
      // Обрабатываем конструкцию: state.
      state.setError(message);
      // Обрабатываем конструкцию: state.
      state.setStatus("error");

      // Обрабатываем конструкцию: addLog.
      addLog({
        // Обрабатываем конструкцию: level.
        level: "error",
        // Обрабатываем конструкцию: source.
        source: "system",
        // Обрабатываем конструкцию: message.
        message: translateKey("log.appUpdateDownloadFailed", {
          // Обрабатываем конструкцию: error: message.
          error: message,
          // Закрываем текущий блок.
        }),
        // Закрываем текущий блок.
      });
      // Закрываем текущий блок.
    }
    // Закрываем текущий блок.
  }, [addLog]);

  // Обрабатываем конструкцию: const install = useCallback(async () => { ...
  const install = useCallback(async () => {
    // Объявляем переменную state .
    const state = useAppUpdateStore.getState();
    // Объявляем переменную info .
    const info = state.info;
    // Объявляем переменную installerPath .
    const installerPath = state.installerPath;

    // Проверяем бизнес-условие: installerPath === null || info === null.
    if (installerPath === null || info === null) {
      // Завершаем функцию без возвращаемого значения.
      return;
      // Закрываем текущий блок.
    }

    // Обрабатываем конструкцию: state.
    state.setStatus("installing");
    // Обрабатываем конструкцию: state.
    state.setError(null);

    // Пробуем выполнить блок с обработкой ошибок.
    try {
      // Ожидаем завершение асинхронной операции await commands.installAppUpdate(installerPath, info.digest).
      await commands.installAppUpdate(installerPath, info.digest);

      // Обрабатываем конструкцию: addLog.
      addLog({
        // Обрабатываем конструкцию: level.
        level: "info",
        // Обрабатываем конструкцию: source.
        source: "system",
        // Обрабатываем конструкцию: message.
        message: translateKey("log.appUpdateInstalling", {
          // Обрабатываем конструкцию: version: info.latestVersion.
          version: info.latestVersion,
          // Закрываем текущий блок.
        }),
        // Закрываем текущий блок.
      });
      // Закрываем текущий блок.
    } catch (caught) {
      // Объявляем переменную message .
      const message = toErrorMessage(caught);
      // Обрабатываем конструкцию: state.
      state.setError(message);
      // Обрабатываем конструкцию: state.
      state.setStatus("error");

      // Обрабатываем конструкцию: addLog.
      addLog({
        // Обрабатываем конструкцию: level.
        level: "error",
        // Обрабатываем конструкцию: source.
        source: "system",
        // Обрабатываем конструкцию: message.
        message: translateKey("log.appUpdateInstallFailed", { error: message }),
        // Закрываем текущий блок.
      });
      // Закрываем текущий блок.
    }
    // Закрываем текущий блок.
  }, [addLog]);

  // Возвращаем результат: { check, download, install }.
  return { check, download, install };
  // Закрываем текущий блок.
}
// — разделитель логических блоков —
