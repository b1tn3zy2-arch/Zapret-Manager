// Импортируем зависимости из модуля @/i18n/core.
import { translateKey } from "@/i18n/core";
// Импортируем зависимости из модуля @/lib/sanitize.
import { validateVersion } from "@/lib/sanitize";
// Импортируем зависимости из модуля @/lib/secureInvoke.
import { secureInvoke, secureInvokeValidated } from "@/lib/secureInvoke";
// Импортируем зависимости из модуля @/types.
import type { AppUpdateInfo } from "@/types";
// Импортируем зависимости из модуля @/types/ipcSchemas.
import { AppUpdateInfoSchema } from "@/types/ipcSchemas";
// — разделитель логических блоков —

// Обрабатываем конструкцию: export.
export async function requestAppUpdateCheck(): Promise<AppUpdateInfo> {
  // Возвращаем результат: secureInvokeValidated(check_app_update, AppUpdateInfoS….
  return secureInvokeValidated("check_app_update", AppUpdateInfoSchema, {});
  // Закрываем текущий блок.
}
// — разделитель логических блоков —

// Обрабатываем конструкцию: export.
export async function downloadAppUpdate(
  // Обрабатываем конструкцию: url.
  url: string,
  // Обрабатываем конструкцию: version.
  version: string,
  // Обрабатываем конструкцию: digest.
  digest: string,
  // Обрабатываем конструкцию: assetName.
  assetName: string
  // Закрываем выражение или список аргументов.
): Promise<string> {
  // Объявляем переменную versionCheck .
  const versionCheck = validateVersion(version);

  // Проверяем бизнес-условие: !versionCheck.valid.
  if (!versionCheck.valid) {
    // Выбрасываем исключение throw new Error( versionCheck.message ?? translate….
    throw new Error(
      // Обрабатываем конструкцию: versionCheck.
      versionCheck.message ?? translateKey("validation.invalidVersion")
      // Закрываем выражение или список аргументов.
    );
    // Закрываем текущий блок.
  }

  // Возвращаем результат: secureInvoke<string>(download_app_update, { url, ver….
  return secureInvoke<string>("download_app_update", {
    // Передаём поле url в объект.
    url,
    // Передаём поле version в объект.
    version,
    // Обрабатываем конструкцию: expectedDigest.
    expectedDigest: digest,
    // Передаём поле assetName в объект.
    assetName,
    // Закрываем текущий блок.
  });
  // Закрываем текущий блок.
}
// — разделитель логических блоков —

// Обрабатываем конструкцию: export.
export async function installAppUpdate(
  // Обрабатываем конструкцию: installerPath.
  installerPath: string,
  // Обрабатываем конструкцию: digest.
  digest: string
  // Закрываем выражение или список аргументов.
): Promise<boolean> {
  // Возвращаем результат: secureInvoke<boolean>(install_app_update, { installe….
  return secureInvoke<boolean>("install_app_update", {
    // Передаём поле installerPath в объект.
    installerPath,
    // Обрабатываем конструкцию: expectedDigest.
    expectedDigest: digest,
    // Закрываем текущий блок.
  });
  // Закрываем текущий блок.
}
// — разделитель логических блоков —
