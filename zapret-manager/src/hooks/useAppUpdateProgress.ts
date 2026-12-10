// Импортируем зависимости из модуля react.
import { useEffect } from "react";
// Импортируем зависимости из модуля @tauri-apps/api/event.
import { listen } from "@tauri-apps/api/event";
// — разделитель логических блоков —

// Импортируем зависимости из модуля @/stores/useAppUpdateStore.
import { useAppUpdateStore } from "@/stores/useAppUpdateStore";
// Импортируем зависимости из модуля @/types.
import type { DownloadProgress } from "@/types";
// — разделитель логических блоков —

// Обрабатываем конструкцию: const EVENT_PROGRESS = app-update-download-progress.
const EVENT_PROGRESS = "app-update-download-progress";
// — разделитель логических блоков —

// Обрабатываем конструкцию: export.
export function useAppUpdateProgressListener(): void {
  // Обрабатываем конструкцию: useEffect.
  useEffect(() => {
    // Объявляем переменную subscription .
    const subscription = listen<DownloadProgress>(EVENT_PROGRESS, (event) => {
      // Обрабатываем конструкцию: useAppUpdateStore.
      useAppUpdateStore.getState().setProgress(event.payload);
      // Закрываем текущий блок.
    });

    // Возвращаем результат: () => { void subscription.then((unlisten) => { unlisten….
    return () => {
      // Обрабатываем конструкцию: void subscription.then((unlisten) => { unlisten(); }).
      void subscription.then((unlisten) => {
        // Обрабатываем конструкцию: unlisten.
        unlisten();
        // Закрываем текущий блок.
      });
      // Закрываем текущий блок.
    };
    // Закрываем текущий блок.
  }, []);
  // Закрываем текущий блок.
}
// — разделитель логических блоков —
