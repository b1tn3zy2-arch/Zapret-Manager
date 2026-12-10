// Подключаем модули: std::path::{Path, PathBuf};.
use std::path::{Path, PathBuf};
// Подключаем модули: std::process::Command;.
use std::process::Command;
// Подключаем модули: std::time::Duration;.
use std::time::Duration;

// Подключаем модули: serde::Serialize;.
use serde::Serialize;
// Подключаем модули: sha2::{Digest, Sha256};.
use sha2::{Digest, Sha256};
// Подключаем модули: tauri::{AppHandle, State};.
use tauri::{AppHandle, State};

// Подключаем модули: crate::commands::updater::{...};.
use crate::commands::updater::{
    // Выполняем операцию: fetch_latest_release, is_newer, normalize_version, GitHubAsset, GitHubRelease, UpdateState,.
    fetch_latest_release,
    // Выполняем операцию: is_newer.
    is_newer,
    // Выполняем операцию: normalize_version.
    normalize_version,
    // Выполняем операцию: GitHubAsset.
    GitHubAsset,
    // Выполняем операцию: GitHubRelease.
    GitHubRelease,
    // Выполняем операцию: UpdateState.
    UpdateState,
    // Закрываем блок.
};
// Подключаем модули: crate::commands::updater_download::{download_to, verify_digest, EVENT_APP_UPDATE_PROGRESS};.
use crate::commands::updater_download::{download_to, verify_digest, EVENT_APP_UPDATE_PROGRESS};
// Подключаем модули: crate::error::{AppError, AppResult};.
use crate::error::{AppError, AppResult};
// Подключаем модули: crate::security::paths::safe_path;.
use crate::security::paths::safe_path;
// Подключаем модули: crate::security::{ensure_size, security_denied};.
use crate::security::{ensure_size, security_denied};

/// Репозиторий с релизами самого приложения.
// Объявляем константу APP_REPO.
pub const APP_REPO: &str = "b1tn3zy2-arch/Zapret-Manager";
/// Текущая версия приложения.
// Объявляем константу APP_VERSION.
pub const APP_VERSION: &str = env!("CARGO_PKG_VERSION");
/// Установщик крупнее архива стратегий (в комплекте WebView2 ~300 МБ).
// Объявляем константу MAX_INSTALLER_BYTES.
const MAX_INSTALLER_BYTES: u64 = 800 * 1024 * 1024;

// Применяем атрибут к следующему объявлению.
#[derive(Debug, Clone, Serialize)]
// Применяем атрибут к следующему объявлению.
#[serde(rename_all = "camelCase")]
// Объявляем структуру AppUpdateInfo.
pub struct AppUpdateInfo {
    // Выполняем операцию: pub available: bool,.
    pub available: bool,
    // Выполняем операцию: pub current_version: String,.
    pub current_version: String,
    // Выполняем операцию: pub latest_version: String,.
    pub latest_version: String,
    // Выполняем операцию: pub release_name: String,.
    pub release_name: String,
    // Выполняем операцию: pub release_notes: String,.
    pub release_notes: String,
    // Выполняем операцию: pub published_at: String,.
    pub published_at: String,
    // Выполняем операцию: pub download_url: String,.
    pub download_url: String,
    // Выполняем операцию: pub asset_name: String,.
    pub asset_name: String,
    /// `sha256:...` по данным GitHub; пусто — проверить нельзя.
    // Выполняем операцию: pub digest: String,.
    pub digest: String,
    // Выполняем операцию: pub size: u64,.
    pub size: u64,
    // Выполняем операцию: pub is_newer: bool,.
    pub is_newer: bool,
    /// Ссылка на страницу релиза в GitHub.
    // Выполняем операцию: pub release_url: String,.
    pub release_url: String,
    // Закрываем блок.
}

/// Выбирает установщик приложения из вложений релиза.
/// NSIS `.exe` (setup) приоритетнее обычного `.exe`, `.msi` — запас.
// Объявляем функцию pick_installer_asset.
pub fn pick_installer_asset(assets: &[GitHubAsset]) -> Option<&GitHubAsset> {
    // Объявляем переменную lower_names .
    let lower_names: Vec<(&GitHubAsset, String)> = assets
        // Выполняем операцию: .iter().
        .iter()
        // Выполняем операцию: .map(|asset| (asset, asset.name.to_lowercase())).
        .map(|asset| (asset, asset.name.to_lowercase()))
        // Выполняем операцию: .collect();.
        .collect();

    // NSIS setup.exe.
    lower_names
        // Выполняем операцию: .iter().
        .iter()
        // Выполняем операцию: .find(|(_, name)| name.ends_with(".exe") && name.contains("setup")).
        .find(|(_, name)| name.ends_with(".exe") && name.contains("setup"))
        // Выполняем операцию: .map(|(asset, _)| *asset).
        .map(|(asset, _)| *asset)
        // Выполняем операцию: .or_else(|| lower_names.iter().find(|(_, name)| name.ends_with(".exe")).map(|(asset, _)| *asset)).
        .or_else(|| {
            // Выполняем операцию: lower_names.
            lower_names
                // Выполняем операцию: .iter().
                .iter()
                // Выполняем операцию: .find(|(_, name)| name.ends_with(".exe")).
                .find(|(_, name)| name.ends_with(".exe"))
                // Выполняем операцию: .map(|(asset, _)| *asset).
                .map(|(asset, _)| *asset)
            // Закрываем блок.
        })
        // Выполняем операцию: .or_else(|| lower_names.iter().find(|(_, name)| name.ends_with(".msi")).map(|(asset, _)| *asset)).
        .or_else(|| {
            // Выполняем операцию: lower_names.
            lower_names
                // Выполняем операцию: .iter().
                .iter()
                // Выполняем операцию: .find(|(_, name)| name.ends_with(".msi")).
                .find(|(_, name)| name.ends_with(".msi"))
                // Выполняем операцию: .map(|(asset, _)| *asset).
                .map(|(asset, _)| *asset)
            // Закрываем блок.
        })
    // Закрываем блок.
}

// Объявляем функцию build_app_info.
pub fn build_app_info(release: &GitHubRelease, current: &str, repo: &str) -> AppUpdateInfo {
    // Объявляем переменную latest .
    let latest = normalize_version(&release.tag_name);
    // Объявляем переменную asset .
    let asset = pick_installer_asset(&release.assets);
    // Объявляем переменную newer .
    let newer = is_newer(current, &latest);

    // Выполняем операцию: AppUpdateInfo {.
    AppUpdateInfo {
        // Выполняем операцию: available: newer,.
        available: newer,
        // Выполняем операцию: current_version: normalize_version(current),.
        current_version: normalize_version(current),
        // Выполняем операцию: latest_version: latest,.
        latest_version: latest,
        // Выполняем операцию: release_name: release.
        release_name: release
            // Выполняем операцию: .name.
            .name
            // Выполняем операцию: .clone().
            .clone()
            // Выполняем операцию: .unwrap_or_else(|| release.tag_name.clone()),.
            .unwrap_or_else(|| release.tag_name.clone()),
        // Выполняем операцию: release_notes: release.body.clone().unwrap_or_default(),.
        release_notes: release.body.clone().unwrap_or_default(),
        // Выполняем операцию: published_at: release.published_at.clone().unwrap_or_default(),.
        published_at: release.published_at.clone().unwrap_or_default(),
        // Выполняем операцию: download_url: asset.
        download_url: asset
            // Выполняем операцию: .map(|item| item.browser_download_url.clone()).
            .map(|item| item.browser_download_url.clone())
            // Выполняем операцию: .unwrap_or_default(),.
            .unwrap_or_default(),
        // Выполняем операцию: asset_name: asset.map(|item| item.name.clone()).unwrap_or_default(),.
        asset_name: asset.map(|item| item.name.clone()).unwrap_or_default(),
        // Выполняем операцию: digest: asset.
        digest: asset
            // Выполняем операцию: .and_then(|item| item.digest.clone()).
            .and_then(|item| item.digest.clone())
            // Выполняем операцию: .unwrap_or_default(),.
            .unwrap_or_default(),
        // Выполняем операцию: size: asset.map(|item| item.size).unwrap_or(0),.
        size: asset.map(|item| item.size).unwrap_or(0),
        // Выполняем операцию: is_newer: newer,.
        is_newer: newer,
        // Выполняем операцию: release_url: format!("https://github.com/{repo}/releases"),.
        release_url: format!("https://github.com/{repo}/releases"),
        // Закрываем блок.
    }
    // Закрываем блок.
}

// Применяем атрибут к следующему объявлению.
#[tauri::command]
// Объявляем функцию check_app_update.
pub async fn check_app_update() -> AppResult<AppUpdateInfo> {
    // Объявляем переменную release .
    let release = fetch_latest_release(APP_REPO).await?;
    // Выполняем операцию: Ok(build_app_info(&release, APP_VERSION, APP_REPO)).
    Ok(build_app_info(&release, APP_VERSION, APP_REPO))
    // Закрываем блок.
}

// Применяем атрибут к следующему объявлению.
#[tauri::command]
// Объявляем функцию download_app_update.
pub async fn download_app_update(
    // Выполняем операцию: app: AppHandle,.
    app: AppHandle,
    // Выполняем операцию: state: State<'_, UpdateState>,.
    state: State<'_, UpdateState>,
    // Выполняем операцию: url: String,.
    url: String,
    // Выполняем операцию: version: String,.
    version: String,
    // Выполняем операцию: expected_digest: String,.
    expected_digest: String,
    // Выполняем операцию: asset_name: String,.
    asset_name: String,
    // Закрываем выражение или коллекцию.
) -> AppResult<String> {
    // Проверяем условие: expected_digest.trim().is_empty() {.
    if expected_digest.trim().is_empty() {
        // Возвращаем результат из функции.
        return Err(security_denied(
            // Выполняем операцию: "download-digest",.
            "download-digest",
            // Выполняем операцию: "GitHub не отдал хеш установщика: загрузка без проверки целостности запрещена",.
            "GitHub не отдал хеш установщика: загрузка без проверки целостности запрещена",
            // Закрываем выражение или коллекцию.
        ));
        // Закрываем блок.
    }

    // Объявляем переменную monitor .
    let monitor = state.inner().clone();
    // Выполняем операцию: monitor.reset();.
    monitor.reset();

    // Объявляем переменную target .
    let target = app_download_path(&version, &asset_name);

    // Выполняем операцию: download_to(app, monitor, url, target, expected_digest, MAX_INSTALLER_BYTES, EVENT_APP_UPDATE_PROGRESS).await.
    download_to(
        // Выполняем операцию: app.
        app,
        // Выполняем операцию: monitor.
        monitor,
        // Выполняем операцию: url.
        url,
        // Выполняем операцию: target.
        target,
        // Выполняем операцию: expected_digest.
        expected_digest,
        // Выполняем операцию: MAX_INSTALLER_BYTES.
        MAX_INSTALLER_BYTES,
        // Выполняем операцию: EVENT_APP_UPDATE_PROGRESS.
        EVENT_APP_UPDATE_PROGRESS,
        // Закрываем выражение или список аргументов.
    )
    // Выполняем операцию: .await.
    .await
    // Закрываем блок.
}

// Применяем атрибут к следующему объявлению.
#[tauri::command]
// Объявляем функцию install_app_update.
pub async fn install_app_update(
    // Выполняем операцию: app: AppHandle,.
    app: AppHandle,
    // Выполняем операцию: installer_path: String,.
    installer_path: String,
    // Выполняем операцию: expected_digest: String,.
    expected_digest: String,
    // Закрываем выражение или коллекцию.
) -> AppResult<bool> {
    // Объявляем переменную installer .
    let installer = validate_installer_path(&installer_path)?;

    // Защита от подмены файла между загрузкой и запуском (TOCTOU):
    // пересчитываем SHA-256 уже на диске.
    let expected = expected_digest.clone();
    // Объявляем переменную installer_for_hash .
    let installer_for_hash = installer.clone();
    // Объявляем переменную actual .
    let actual = tokio::task::spawn_blocking(move || sha256_file(&installer_for_hash))
        // Выполняем операцию: .await.
        .await
        // Выполняем операцию: .map_err(|error| AppError::custom(error.to_string()))??;.
        .map_err(|error| AppError::custom(error.to_string()))??;

    // Проверяем условие: !verify_digest(&actual, &expected) {.
    if !verify_digest(&actual, &expected) {
        // Возвращаем результат из функции.
        return Err(security_denied(
            // Выполняем операцию: "download-digest",.
            "download-digest",
            // Выполняем операцию: &format!("Хеш установщика не совпал: ожидался {expected}, получен {actual}"),.
            &format!("Хеш установщика не совпал: ожидался {expected}, получен {actual}"),
            // Закрываем выражение или коллекцию.
        ));
        // Закрываем блок.
    }

    // Останавливаем winws.exe перед заменой файлов приложения.
    let _ = crate::commands::runner::kill_winws_for_shutdown().await;

    // Запускаем установщик; MSI идёт через msiexec.
    let is_msi = installer
        // Выполняем операцию: .extension().
        .extension()
        // Выполняем операцию: .and_then(|value| value.to_str()).
        .and_then(|value| value.to_str())
        // Выполняем операцию: .is_some_and(|ext| ext.eq_ignore_ascii_case("msi")).
        .is_some_and(|ext| ext.eq_ignore_ascii_case("msi"));

    // Объявляем переменную command .
    let mut command = if is_msi {
        // Объявляем переменную cmd .
        let mut cmd = Command::new("msiexec");
        // Выполняем операцию: cmd.arg("/i").arg(&installer).
        cmd.arg("/i").arg(&installer);
        // Выполняем операцию: cmd.
        cmd
    // Закрываем блок.
    } else {
        // Выполняем операцию: Command::new(&installer).
        Command::new(&installer)
        // Закрываем блок.
    };

    // Объявляем переменную child .
    let child = command
        // Выполняем операцию: .spawn().
        .spawn()
        // Выполняем операцию: .map_err(|error| AppError::custom(format!("Не удалось запустить установщик: {error}")))?;.
        .map_err(|error| AppError::custom(format!("Не удалось запустить установщик: {error}")))?;

    // Выполняем операцию: tracing::info!("Установщик обновления запущен: {} PID {}", installer.display(), child.id());.
    tracing::info!(
        // Выполняем операцию: "Установщик обновления запущен: {} PID {}".
        "Установщик обновления запущен: {} PID {}",
        // Выполняем операцию: installer.display().
        installer.display(),
        // Выполняем операцию: child.id().
        child.id() // Закрываем выражение или список аргументов.
                   // Закрываем выражение или список аргументов.
    );

    // Освобождаем файлы приложения: выходим, чтобы установщик мог
    // перезаписать исполняемые файлы. Выход не блокирует запуск.
    let handle = app.clone();
    // Выполняем операцию: tauri::async_runtime::spawn(async move {.
    tauri::async_runtime::spawn(async move {
        // Выполняем операцию: tokio::time::sleep(Duration::from_millis(800)).await.
        tokio::time::sleep(Duration::from_millis(800)).await;
        // Выполняем операцию: handle.exit(0).
        handle.exit(0);
        // Закрываем блок.
    });

    // Выполняем операцию: Ok(true).
    Ok(true)
    // Закрываем блок.
}

/// Путь к папке загрузок обновлений.
// Объявляем функцию downloads_root.
fn downloads_root() -> PathBuf {
    // Выполняем операцию: std::env::temp_dir().join("zapret-manager").join("downloads").
    std::env::temp_dir()
        // Выполняем операцию: .join("zapret-manager").
        .join("zapret-manager")
        // Выполняем операцию: .join("downloads").
        .join("downloads")
    // Закрываем блок.
}

/// Целевой путь установщика. Имя из GitHub санитизируется,
/// расширение выбирается из `.exe`/`.msi`.
// Объявляем функцию app_download_path.
fn app_download_path(version: &str, asset_name: &str) -> PathBuf {
    // Объявляем переменную safe_version .
    let safe_version = sanitize_token(&normalize_version(version));
    // Объявляем переменную extension .
    let extension = if asset_name.to_lowercase().ends_with(".msi") {
        // Выполняем операцию: "msi".
        "msi"
    // Закрываем блок.
    } else {
        // Выполняем операцию: "exe".
        "exe"
        // Закрываем блок.
    };
    // Объявляем переменную stamp .
    let stamp = crate::commands::monitor::now_millis();
    // Объявляем переменную name .
    let name = format!("app-{safe_version}-{stamp}.{extension}");
    // Выполняем операцию: downloads_root().join(name).
    downloads_root().join(name)
    // Закрываем блок.
}

/// Оставляет только безопасные символы для имени файла.
// Объявляем функцию sanitize_token.
fn sanitize_token(value: &str) -> String {
    // Объявляем переменную cleaned .
    let cleaned: String = value
        // Выполняем операцию: .chars().
        .chars()
        // Выполняем операцию: .map(|c| if c.is_ascii_alphanumeric() || c == '-' || c == '.' || c == '_' { c } else { '-' }).
        .map(|c| {
            // Проверяем условие: if c.is_ascii_alphanumeric() || c == '-' || c == '.' || c == '.
            if c.is_ascii_alphanumeric() || c == '-' || c == '.' || c == '_' {
                // Выполняем операцию: c.
                c
            // Закрываем блок.
            } else {
                // Выполняем операцию: '-'.
                '-'
                // Закрываем блок.
            }
            // Закрываем блок.
        })
        // Выполняем операцию: .collect();.
        .collect();

    // Проверяем условие: cleaned.is_empty() {.
    if cleaned.is_empty() {
        // Выполняем операцию: "update".to_string().
        "update".to_string()
    // Закрываем блок.
    } else {
        // Выполняем операцию: cleaned.
        cleaned
        // Закрываем блок.
    }
    // Закрываем блок.
}

// Объявляем функцию validate_installer_path.
fn validate_installer_path(raw: &str) -> AppResult<PathBuf> {
    // Объявляем переменную root .
    let root = downloads_root();
    // Выполняем операцию: std::fs::create_dir_all(&root)?;.
    std::fs::create_dir_all(&root)?;

    // Объявляем переменную path .
    let path = safe_path(&root, Path::new(raw.trim()))?;

    // Объявляем переменную ext_ok .
    let ext_ok = path
        // Выполняем операцию: .extension().
        .extension()
        // Выполняем операцию: .and_then(|value| value.to_str()).
        .and_then(|value| value.to_str())
        // Выполняем операцию: .is_some_and(|ext| ext.eq_ignore_ascii_case("exe") || ext.eq_ignore_ascii_case("msi")).
        .is_some_and(|ext| ext.eq_ignore_ascii_case("exe") || ext.eq_ignore_ascii_case("msi"));

    // Проверяем условие: !ext_ok {.
    if !ext_ok {
        // Возвращаем результат из функции.
        return Err(AppError::custom("Установщик должен быть .exe или .msi"));
        // Закрываем блок.
    }
    // Проверяем условие: !path.is_file() {.
    if !path.is_file() {
        // Возвращаем результат из функции.
        return Err(AppError::custom("Установщик не найден"));
        // Закрываем блок.
    }
    // Выполняем операцию: ensure_size(&path, MAX_INSTALLER_BYTES, "установщик")?;.
    ensure_size(&path, MAX_INSTALLER_BYTES, "установщик")?;

    // Выполняем операцию: Ok(path).
    Ok(path)
    // Закрываем блок.
}

/// SHA-256 файла в формате `sha256:...`, как отдаёт GitHub.
/// Потоковое чтение: установщик весит сотни мегабайт.
// Объявляем функцию sha256_file.
fn sha256_file(path: &Path) -> AppResult<String> {
    // Объявляем переменную file .
    let mut file = std::fs::File::open(path)?;
    // Объявляем переменную hasher .
    let mut hasher = Sha256::new();
    // Объявляем переменную buf .
    let mut buf = [0u8; 8192];

    // Повторяем, пока выполняется условие.
    loop {
        // Объявляем переменную n .
        let n = std::io::Read::read(&mut file, &mut buf)?;
        // Проверяем условие: n == 0 {.
        if n == 0 {
            // Завершаем цикл.
            break;
            // Закрываем блок.
        }
        // Выполняем операцию: hasher.update(&buf[..n]);.
        hasher.update(&buf[..n]);
        // Закрываем блок.
    }

    // Выполняем операцию: Ok(format!("sha256:{}", hex::encode(hasher.finalize()))).
    Ok(format!("sha256:{}", hex::encode(hasher.finalize())))
    // Закрываем блок.
}

// Применяем атрибут к следующему объявлению.
#[cfg(test)]
// Объявляем модуль tests.
mod tests {
    // Подключаем модули: super::*;.
    use super::*;

    // Объявляем функцию asset.
    fn asset(name: &str) -> GitHubAsset {
        // Выполняем операцию: GitHubAsset {.
        GitHubAsset {
            // Выполняем операцию: name: name.to_string(),.
            name: name.to_string(),
            // Выполняем операцию: browser_download_url: format!("https://example.com/{name}"),.
            browser_download_url: format!("https://example.com/{name}"),
            // Выполняем операцию: size: 1,.
            size: 1,
            // Выполняем операцию: digest: Some("sha256:00".to_string()),.
            digest: Some("sha256:00".to_string()),
            // Закрываем блок.
        }
        // Закрываем блок.
    }

    // Применяем атрибут к следующему объявлению.
    #[test]
    // Объявляем функцию prefers_setup_exe.
    fn prefers_setup_exe() {
        // Объявляем переменную assets .
        let assets = vec![
            // Выполняем операцию: asset("Zapret.msi").
            asset("Zapret.msi"),
            // Выполняем операцию: asset("Zapret_1.0.2_x64-setup.exe").
            asset("Zapret_1.0.2_x64-setup.exe"),
            // Выполняем операцию: asset("portable.zip").
            asset("portable.zip"),
            // Закрываем массив или коллекцию.
        ];
        // Выполняем операцию: let picked = pick_installer_asset(&assets).unwrap();.
        let picked = pick_installer_asset(&assets).unwrap();
        // Выполняем операцию: assert_eq!(picked.name, "Zapret_1.0.2_x64-setup.exe");.
        assert_eq!(picked.name, "Zapret_1.0.2_x64-setup.exe");
        // Закрываем блок.
    }

    // Применяем атрибут к следующему объявлению.
    #[test]
    // Объявляем функцию falls_back_to_msi.
    fn falls_back_to_msi() {
        // Объявляем переменную assets .
        let assets = vec![asset("Zapret.msi"), asset("SHA256SUMS.txt")];
        // Выполняем операцию: assert_eq!(pick_installer_asset(&assets).unwrap().name, "Zapret.msi");.
        assert_eq!(pick_installer_asset(&assets).unwrap().name, "Zapret.msi");
        // Закрываем блок.
    }

    // Применяем атрибут к следующему объявлению.
    #[test]
    // Объявляем функцию sanitize_token_strips_separators.
    fn sanitize_token_strips_separators() {
        // Выполняем операцию: assert_eq!(sanitize_token("1.0.2/setup..exe"), "1.0.2-setup..exe");.
        assert_eq!(sanitize_token("1.0.2/setup..exe"), "1.0.2-setup..exe");
        // Закрываем блок.
    }
    // Закрываем блок.
}
