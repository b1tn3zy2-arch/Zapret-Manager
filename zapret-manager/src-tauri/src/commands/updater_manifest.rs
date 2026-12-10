// Подключаем модули: std::path::{Path, PathBuf};.
use std::path::{Path, PathBuf};

// Подключаем модули: serde::{Deserialize, Serialize};.
use serde::{Deserialize, Serialize};

// Подключаем модули: crate::error::{AppError, AppResult};.
use crate::error::{AppError, AppResult};
// Подключаем модули: crate::commands::updater_backup::BACKUP_DIR_NAME;.
use crate::commands::updater_backup::BACKUP_DIR_NAME;

// Объявляем константу MANIFEST_NAME.
pub const MANIFEST_NAME: &str = "installed.json";

// Объявляем функцию manifest_path.
pub fn manifest_path(backup: &Path) -> PathBuf {
    // Выполняем операцию: backup.join(MANIFEST_NAME).
    backup.join(MANIFEST_NAME)
    // Закрываем блок.
}

// Объявляем функцию sanitize.
fn sanitize(relative: &str) -> Option<PathBuf> {
    // Объявляем переменную cleaned .
    let cleaned = relative.replace('\\', "/");
    // Объявляем переменную path .
    let path = PathBuf::from(&cleaned);

    // Проверяем условие: path.as_os_str().is_empty() || path.is_absolute() .
    if path.as_os_str().is_empty() || path.is_absolute() {
        // Возвращаем результат из функции.
        return None;
        // Закрываем блок.
    }

    // Проверяем условие: cleaned.split('/').any(|part| part == "..") {.
    if cleaned.split('/').any(|part| part == "..") {
        // Возвращаем результат из функции.
        return None;
        // Закрываем блок.
    }

    // Выполняем операцию: Some(path).
    Some(path)
    // Закрываем блок.
}

// Применяем атрибут к следующему объявлению.
#[derive(Debug, Default, Serialize, Deserialize)]
// Объявляем структуру Manifest.
struct Manifest {
    // Применяем атрибут к следующему объявлению.
    #[serde(default)]
    // Выполняем операцию: files: Vec<String>,.
    files: Vec<String>,
    // Закрываем блок.
}

// Объявляем функцию write_manifest.
pub fn write_manifest(backup: &Path, files: &[String]) -> AppResult<()> {
    // Объявляем переменную unique.
    let mut unique: Vec<String> = Vec::with_capacity(files.len());

    // Перебираем элементы коллекции.
    for file in files {
        // Проверяем условие: !unique.contains(file) {.
        if !unique.contains(file) {
            // Выполняем операцию: unique.push(file.clone());.
            unique.push(file.clone());
            // Закрываем блок.
        }
        // Закрываем блок.
    }

    // Объявляем переменную manifest .
    let manifest = Manifest { files: unique };
    // Объявляем переменную body .
    let body = serde_json::to_string_pretty(&manifest)
        // Выполняем операцию: .map_err(|error| AppError::custom(format!("Манифест не .
        .map_err(|error| AppError::custom(format!("Манифест не собран: {error}")))?;

    // Выполняем операцию: std::fs::write(manifest_path(backup), body)?;.
    std::fs::write(manifest_path(backup), body)?;

    // Выполняем операцию: Ok(()).
    Ok(())
    // Закрываем блок.
}

// Объявляем функцию read_manifest.
pub fn read_manifest(backup: &Path) -> Vec<String> {
    // Объявляем переменную Ok(body) .
    let Ok(body) = std::fs::read_to_string(manifest_path(backup)) else {
        // Возвращаем результат из функции.
        return Vec::new();
        // Закрываем блок.
    };

    // Выполняем операцию: serde_json::from_str::<Manifest>(&body).
    serde_json::from_str::<Manifest>(&body)
        // Выполняем операцию: .map(|manifest| manifest.files).
        .map(|manifest| manifest.files)
        // Выполняем операцию: .unwrap_or_default().
        .unwrap_or_default()
    // Закрываем блок.
}

/// Собирает относительные пути всех файлов бэкапа в общий список:
/// файлы, отсутствующие в целевом бэкапе, откат удалит из рабочей папки.
fn collect_backed_up_files(root: &Path, into: &mut Vec<String>) {
    // Выполняем операцию: collect_into(root, root, into);.
    collect_into(root, root, into);
    // Закрываем блок.
}

// Обход дерева бэкапа: пути считаются от его корня, а не от подкаталога.
fn collect_into(base: &Path, current: &Path, into: &mut Vec<String>) {
    // Проверяем условие: let Ok(entries) = std::fs::read_dir(current) {.
    if let Ok(entries) = std::fs::read_dir(current) {
        // Перебираем элементы коллекции.
        for entry in entries.flatten() {
            // Объявляем переменную path .
            let path = entry.path();

            // Проверяем условие: path.is_dir() {.
            if path.is_dir() {
                // Выполняем операцию: collect_into(base, &path, into);.
                collect_into(base, &path, into);
                // Закрываем блок.
            } else if let Ok(relative) = path.strip_prefix(base) {
                // Объявляем переменную name .
                let name = relative.to_string_lossy().replace('\\', "/");

                // Проверяем условие: !into.contains(&name) {.
                if !into.contains(&name) {
                    // Выполняем операцию: into.push(name);.
                    into.push(name);
                    // Закрываем блок.
                }
                // Закрываем блок.
            }
            // Закрываем блок.
        }
        // Закрываем блок.
    }
    // Закрываем блок.
}

/// Удаляет пакетные файлы, которых нет в целевом бэкапе: сначала список
/// нового пакета, затем — известные файлы соседних пакетов. Манифест
/// одного пакета не знает файлов другого: без объединения откат
/// 2.0.0 → 1.10.3 оставлял оба набора стратегий (46 вместо 23).
/// Пользовательские файлы в манифесты не попадают и не трогаются.
// Объявляем функцию remove_installed_extras.
pub fn remove_installed_extras(backup: &Path, dir: &Path) -> usize {
    // Объявляем переменную installed .
    let mut installed = read_manifest(backup);
    // Объявляем переменную backups_root .
    let backups_root = dir.join(BACKUP_DIR_NAME);

    // Проверяем условие: let Ok(entries) = std::fs::read_dir(&backups_root) {.
    if let Ok(entries) = std::fs::read_dir(&backups_root) {
        // Перебираем элементы коллекции.
        for entry in entries.flatten() {
            // Проверяем условие: entry.path() == backup {.
            if entry.path() == backup {
                // Выполняем операцию: continue;.
                continue;
                // Закрываем блок.
            }

            // Перебираем элементы коллекции.
            for known in read_manifest(&entry.path()) {
                // Проверяем условие: !installed.contains(&known) {.
                if !installed.contains(&known) {
                    // Выполняем операцию: installed.push(known);.
                    installed.push(known);
                    // Закрываем блок.
                }
                // Закрываем блок.
            }

            // Манифест соседнего пакета может отсутствовать или не знать
            // своих же файлов (старые бэкапы писались до манифестов):
            // физические файлы соседних бэкапов тоже пакетные.
            // Выполняем операцию: collect_backed_up_files(&entry.path(), &mut installed);.
            collect_backed_up_files(&entry.path(), &mut installed);
            // Закрываем блок.
        }
        // Закрываем блок.
    }
    // Объявляем переменную removed .
    let mut removed = 0usize;

    // Перебираем элементы коллекции.
    for entry in installed {
        // Объявляем переменную Some(relative) .
        let Some(relative) = sanitize(&entry) else {
            // Выполняем операцию: continue;.
            continue;
            // Закрываем блок.
        };

        // Файл был до обновления — его восстановит copy_tree.
        // Проверяем условие: backup.join(&relative).exists() {.
        if backup.join(&relative).exists() {
            // Выполняем операцию: continue;.
            continue;
            // Закрываем блок.
        }

        // Объявляем переменную target .
        let target = dir.join(&relative);

        // Проверяем условие: target.is_file() && std::fs::remove_file(&target).is_ok() {.
        if target.is_file() && std::fs::remove_file(&target).is_ok() {
            // Выполняем операцию: removed += 1;.
            removed += 1;
            // Закрываем блок.
        }
        // Закрываем блок.
    }

    // Проверяем условие: removed > 0 {.
    if removed > 0 {
        // Выполняем операцию: tracing::info!("При откате удалено файлов обновления: {.
        tracing::info!("При откате удалено файлов обновления: {removed}");
        // Закрываем блок.
    }

    // Выполняем операцию: removed.
    removed
    // Закрываем блок.
}

// Применяем атрибут к следующему объявлению.
#[cfg(test)]
// Применяем атрибут к следующему объявлению.
#[path = "updater_manifest_tests.rs"]
// Выполняем операцию: mod tests;.
mod tests;
