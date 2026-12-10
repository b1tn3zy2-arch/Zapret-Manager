// Импортируем зависимости из модуля zustand.
import { create } from "zustand";
// — разделитель логических блоков —

// Импортируем зависимости из модуля @/types.
import type { AppUpdateInfo, AppUpdateStatus, DownloadProgress } from "@/types";
// — разделитель логических блоков —

// Обрабатываем конструкцию: export.
export interface AppUpdateStoreState {
  // Обрабатываем конструкцию: status.
  status: AppUpdateStatus;
  // Обрабатываем конструкцию: info.
  info: AppUpdateInfo | null;
  // Обрабатываем конструкцию: progress.
  progress: DownloadProgress | null;
  // Обрабатываем конструкцию: error.
  error: string | null;
  // Обрабатываем конструкцию: installerPath.
  installerPath: string | null;
  // Обрабатываем конструкцию: setStatus.
  setStatus: (status: AppUpdateStatus) => void;
  // Обрабатываем конструкцию: setInfo.
  setInfo: (info: AppUpdateInfo | null) => void;
  // Обрабатываем конструкцию: setProgress.
  setProgress: (progress: DownloadProgress | null) => void;
  // Обрабатываем конструкцию: setError.
  setError: (error: string | null) => void;
  // Обрабатываем конструкцию: setInstallerPath.
  setInstallerPath: (path: string | null) => void;
  // Закрываем текущий блок.
}
// — разделитель логических блоков —

// Обрабатываем конструкцию: export.
export const useAppUpdateStore = create<AppUpdateStoreState>()((set) => ({
  // Обрабатываем конструкцию: status.
  status: "idle",
  // Обрабатываем конструкцию: info.
  info: null,
  // Обрабатываем конструкцию: progress.
  progress: null,
  // Обрабатываем конструкцию: error.
  error: null,
  // Обрабатываем конструкцию: installerPath.
  installerPath: null,
  // Обрабатываем конструкцию: setStatus.
  setStatus: (status) => set({ status }),
  // Обрабатываем конструкцию: setInfo.
  setInfo: (info) => set({ info }),
  // Обрабатываем конструкцию: setProgress.
  setProgress: (progress) => set({ progress }),
  // Обрабатываем конструкцию: setError.
  setError: (error) => set({ error }),
  // Обрабатываем конструкцию: setInstallerPath.
  setInstallerPath: (path) => set({ installerPath: path }),
  // Закрываем текущий блок.
}));
// — разделитель логических блоков —
