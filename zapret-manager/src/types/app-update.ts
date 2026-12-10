// Обрабатываем конструкцию: export.
export type AppUpdateStatus =
  // Продолжаем выражение.
  | "idle"
  // Продолжаем выражение.
  | "checking"
  // Продолжаем выражение.
  | "available"
  // Продолжаем выражение.
  | "downloading"
  // Продолжаем выражение.
  | "downloaded"
  // Продолжаем выражение.
  | "installing"
  // Продолжаем выражение.
  | "up-to-date"
  // Продолжаем выражение.
  | "error";
// — разделитель логических блоков —

// Обрабатываем конструкцию: export.
export interface AppUpdateInfo {
  // Обрабатываем конструкцию: available.
  available: boolean;
  // Обрабатываем конструкцию: currentVersion.
  currentVersion: string;
  // Обрабатываем конструкцию: latestVersion.
  latestVersion: string;
  // Обрабатываем конструкцию: releaseName.
  releaseName: string;
  // Обрабатываем конструкцию: releaseNotes.
  releaseNotes: string;
  // Обрабатываем конструкцию: publishedAt.
  publishedAt: string;
  // Обрабатываем конструкцию: downloadUrl.
  downloadUrl: string;
  // Обрабатываем конструкцию: assetName.
  assetName: string;
  // Сохраняем пояснение разработчика: Хеш установщика sha256:... по данным GitHub.
  /** Хеш установщика `sha256:...` по данным GitHub. */
  // Обрабатываем конструкцию: digest.
  digest: string;
  // Обрабатываем конструкцию: size.
  size: number;
  // Обрабатываем конструкцию: isNewer.
  isNewer: boolean;
  // Обрабатываем конструкцию: releaseUrl.
  releaseUrl: string;
  // Закрываем текущий блок.
}
// — разделитель логических блоков —
