// Подключаем модули: std::os::windows::process::CommandExt;.
use std::os::windows::process::CommandExt;
// Подключаем модули: std::path::{Path, PathBuf};.
use std::path::{Path, PathBuf};

// Подключаем модули: serde::Serialize;.
use serde::Serialize;
// Подключаем модули: tauri::AppHandle;.
use tauri::AppHandle;

// Подключаем модули: crate::commands::resources::{app_dir};.
use crate::commands::resources::app_dir;
// Подключаем модули: crate::commands::resources_fs::strategies_dir;.
use crate::commands::resources_fs::strategies_dir;
// Подключаем модули: crate::error::{AppError, AppResult};.
use crate::error::{AppError, AppResult};

// Объявляем константу GAME_FILTER_FILE.
const GAME_FILTER_FILE: &str = "game_filter.enabled";
// Объявляем константу IPSET_FILE.
const IPSET_FILE: &str = "ipset-all.txt";
// Объявляем константу IPSET_BACKUP.
const IPSET_BACKUP: &str = "ipset-all.txt.backup";
// Объявляем константу IPSET_NONE_SENTINEL.
const IPSET_NONE_SENTINEL: &str = "203.0.113.113/32";
// Объявляем константу IPSET_URL.
const IPSET_URL: &str =
    // Выполняем операцию: "https://raw.githubusercontent.com/Flowseal/zapret-discord-you.
    "https://raw.githubusercontent.com/Flowseal/zapret-discord-youtube/refs/heads/main/.service/ipset-service.txt";
// Объявляем константу YOUTUBE_WS_FILE.
const YOUTUBE_WS_FILE: &str = "youtube_ws.enabled";
// Объявляем константу CHECK_UPDATES_FILE.
const CHECK_UPDATES_FILE: &str = "check_updates.enabled";
// Объявляем константу GAME_FILTER_DEFAULT_RANGE.
const GAME_FILTER_DEFAULT_RANGE: &str = "1024-65535";

// Применяем атрибут к следующему объявлению.
#[derive(Debug, Clone, Serialize)]
// Применяем атрибут к следующему объявлению.
#[serde(rename_all = "camelCase")]
// Объявляем структуру ServiceConfig.
pub struct ServiceConfig {
    // Выполняем операцию: pub version: String,.
    pub version: String,
    // Выполняем операцию: pub game_filter_mode: String,.
    pub game_filter_mode: String,
    // Выполняем операцию: pub game_filter_tcp: String,.
    pub game_filter_tcp: String,
    // Выполняем операцию: pub game_filter_udp: String,.
    pub game_filter_udp: String,
    // Выполняем операцию: pub ipset_state: String,.
    pub ipset_state: String,
    // Выполняем операцию: pub youtube_ws_mode: String,.
    pub youtube_ws_mode: String,
    // Выполняем операцию: pub check_updates: bool,.
    pub check_updates: bool,
    // Выполняем операцию: pub zapret_service: String,.
    pub zapret_service: String,
    // Выполняем операцию: pub windivert_service: String,.
    pub windivert_service: String,
    // Выполняем операцию: pub winws_running: bool,.
    pub winws_running: bool,
    // Закрываем блок.
}

// Объявляем функцию strategies_root.
fn strategies_root(app: &AppHandle) -> AppResult<PathBuf> {
    // Выполняем операцию: Ok(strategies_dir(&app_dir(app)?)).
    Ok(strategies_dir(&app_dir(app)?))
    // Закрываем блок.
}

// Объявляем функцию read_or_empty.
fn read_or_empty(path: &Path) -> String {
    // Выполняем операцию: std::fs::read_to_string(path).unwrap_or_default().
    std::fs::read_to_string(path).unwrap_or_default()
    // Закрываем блок.
}

// Объявляем функцию parse_value.
fn parse_value(content: &str, key: &str) -> Option<String> {
    // Перебираем элементы коллекции.
    for line in content.lines() {
        // Объявляем переменную Some((name, value)) .
        let Some((name, value)) = line.split_once('=') else {
            // Выполняем операцию: continue;.
            continue;
            // Закрываем блок.
        };

        // Проверяем условие: name.trim().eq_ignore_ascii_case(key) {.
        if name.trim().eq_ignore_ascii_case(key) {
            // Возвращаем результат из функции.
            return Some(value.trim().to_string());
            // Закрываем блок.
        }
        // Закрываем блок.
    }

    // Выполняем операцию: None.
    None
    // Закрываем блок.
}

// Объявляем функцию is_valid_range.
pub fn is_valid_range(value: &str) -> bool {
    // Объявляем переменную cleaned .
    let cleaned = value.replace(' ', "");

    // Пустое значение недопустимо.
    if cleaned.is_empty() {
        // Возвращаем результат из функции.
        return false;
        // Закрываем блок.
    }

    // Перебираем элементы коллекции.
    for item in cleaned.split(',') {
        // Объявляем переменную parts .
        let mut parts = item.split('-');
        // Объявляем переменную Some(start) .
        let Some(start) = parts.next().and_then(|part| part.parse::<u32>().ok()) else {
            // Возвращаем результат из функции.
            return false;
            // Закрываем блок.
        };
        // Объявляем переменную end .
        let end = match parts.next() {
            // Выполняем операцию: Some(part) => match part.parse::<u32>() {.
            Some(part) => match part.parse::<u32>() {
                // Выполняем операцию: Ok(value) => value,.
                Ok(value) => value,
                // Выполняем операцию: Err(_) => return false,.
                Err(_) => return false,
                // Закрываем блок.
            },
            // Выполняем операцию: None => start,.
            None => start,
            // Закрываем блок.
        };

        // Проверяем условие: parts.next().is_some() {.
        if parts.next().is_some() {
            // Возвращаем результат из функции.
            return false;
            // Закрываем блок.
        }

        // Проверяем условие: start == 0 || start > end || end > 65535 {.
        if start == 0 || start > end || end > 65535 {
            // Возвращаем результат из функции.
            return false;
            // Закрываем блок.
        }
        // Закрываем блок.
    }

    // Возвращаем результат из функции.
    true
    // Закрываем блок.
}

// Объявляем функцию ipset_state.
fn ipset_state(strategies: &Path) -> String {
    // Объявляем переменную content .
    let content = read_or_empty(&strategies.join("lists").join(IPSET_FILE));

    // Проверяем условие: content.trim().is_empty() {.
    if content.trim().is_empty() {
        // Возвращаем результат из функции.
        return "any".to_string();
        // Закрываем блок.
    }

    // Проверяем условие: content.contains(IPSET_NONE_SENTINEL) {.
    if content.contains(IPSET_NONE_SENTINEL) {
        // Возвращаем результат из функции.
        return "none".to_string();
        // Закрываем блок.
    }

    // Выполняем операцию: "loaded".to_string().
    "loaded".to_string()
    // Закрываем блок.
}

// Объявляем функцию service_state.
fn service_state(name: &str) -> String {
    // Объявляем переменную output .
    let output = std::process::Command::new("sc.exe")
        // Выполняем операцию: .args(["query", name]).
        .args(["query", name])
        // Выполняем операцию: .creation_flags(crate::winapi_helpers::CREATE_NO_WINDOW).
        .creation_flags(crate::winapi_helpers::CREATE_NO_WINDOW)
        // Выполняем операцию: .output();.
        .output();

    // Выбираем вариант по значению.
    match output {
        // Выполняем операцию: Ok(output) if output.status.success() => {.
        Ok(output) if output.status.success() => {
            // Объявляем переменную text .
            let text = String::from_utf8_lossy(&output.stdout).to_string();
            // Перебираем строки в поисках STATE.
            for line in text.lines() {
                // Проверяем условие: line.contains("STATE").
                if line.contains("STATE") {
                    // Выполняем операцию: return line.trim().to_string();.
                    return line.trim().to_string();
                    // Закрываем блок.
                }
                // Закрываем блок.
            }

            // Выполняем операцию: "installed".to_string().
            "installed".to_string()
            // Закрываем блок.
        }
        // Выполняем операцию: _ => "not installed".to_string(),.
        _ => "not installed".to_string(),
        // Закрываем блок.
    }
    // Закрываем блок.
}

// Объявляем функцию read_config.
fn read_config(app: &AppHandle) -> AppResult<ServiceConfig> {
    // Объявляем переменную strategies .
    let strategies = strategies_root(app)?;
    // Объявляем переменную utils .
    let utils = strategies.join("utils");
    // Объявляем переменную game .
    let game = read_or_empty(&utils.join(GAME_FILTER_FILE));
    // Объявляем переменную youtube .
    let youtube = read_or_empty(&utils.join(YOUTUBE_WS_FILE));
    // Объявляем переменную version .
    let version = crate::commands::updater::read_version(&strategies);

    // Выполняем операцию: Ok(ServiceConfig {.
    Ok(ServiceConfig {
        // Выполняем операцию: version,.
        version,
        // Выполняем операцию: game_filter_mode: parse_value(&game, "mode").unwrap_or_else(|| "disabled".to_string()),.
        game_filter_mode: parse_value(&game, "mode").unwrap_or_else(|| "disabled".to_string()),
        // Выполняем операцию: game_filter_tcp: parse_value(&game, "tcp").unwrap_or_else(|| GAME_FILTER_DEFAULT_RANGE.to_string()),.
        game_filter_tcp: parse_value(&game, "tcp")
            // Выполняем операцию: .unwrap_or_else(|| GAME_FILTER_DEFAULT_RANGE.to_string()).
            .unwrap_or_else(|| GAME_FILTER_DEFAULT_RANGE.to_string()),
        // Выполняем операцию: game_filter_udp: parse_value(&game, "udp").unwrap_or_else(|| GAME_FILTER_DEFAULT_RANGE.to_string()),.
        game_filter_udp: parse_value(&game, "udp")
            // Выполняем операцию: .unwrap_or_else(|| GAME_FILTER_DEFAULT_RANGE.to_string()).
            .unwrap_or_else(|| GAME_FILTER_DEFAULT_RANGE.to_string()),
        // Выполняем операцию: ipset_state: ipset_state(&strategies),.
        ipset_state: ipset_state(&strategies),
        // Выполняем операцию: youtube_ws_mode: parse_value(&youtube, "mode").unwrap_or_else(|| "ws-disorder".to_string()),.
        youtube_ws_mode: parse_value(&youtube, "mode").unwrap_or_else(|| "ws-disorder".to_string()),
        // Выполняем операцию: check_updates: utils.join(CHECK_UPDATES_FILE).exists(),.
        check_updates: utils.join(CHECK_UPDATES_FILE).exists(),
        // Выполняем операцию: zapret_service: service_state("zapret"),.
        zapret_service: service_state("zapret"),
        // Выполняем операцию: windivert_service: service_state("WinDivert"),.
        windivert_service: service_state("WinDivert"),
        // Выполняем операцию: winws_running: !crate::commands::winws::find_winws_pids().is_empty(),.
        winws_running: !crate::commands::winws::find_winws_pids().is_empty(),
        // Закрываем блок.
    })
    // Закрываем блок.
}

// Применяем атрибут к следующему объявлению.
#[tauri::command]
// Объявляем функцию get_service_config.
pub fn get_service_config(app: AppHandle) -> AppResult<ServiceConfig> {
    // Выполняем операцию: read_config(&app).
    read_config(&app)
    // Закрываем блок.
}

// Применяем атрибут к следующему объявлению.
#[tauri::command]
// Объявляем функцию save_game_filter.
pub fn save_game_filter(
    // Выполняем операцию: app: AppHandle,.
    app: AppHandle,
    // Выполняем операцию: mode: String,.
    mode: String,
    // Выполняем операцию: tcp: String,.
    tcp: String,
    // Выполняем операцию: udp: String,.
    udp: String,
    // Закрываем выражение или коллекцию.
) -> AppResult<()> {
    // Объявляем переменную mode .
    let mode = mode.trim().to_ascii_lowercase();

    // Проверяем условие: !matches!(mode.as_str(), "disabled" | "all" | "tcp" | "udp") {.
    if !matches!(mode.as_str(), "disabled" | "all" | "tcp" | "udp") {
        // Возвращаем результат из функции.
        return Err(AppError::custom("Режим игрового фильтра неизвестен"));
        // Закрываем блок.
    }

    // Проверяем условие: !is_valid_range(&tcp) || !is_valid_range(&udp) {.
    if !is_valid_range(&tcp) || !is_valid_range(&udp) {
        // Возвращаем результат из функции.
        return Err(AppError::custom(
            // Выполняем операцию: "Диапазон портов должен быть вида 1024-65535".
            "Диапазон портов должен быть вида 1024-65535",
            // Закрываем выражение или список аргументов.
        ));
        // Закрываем блок.
    }

    // Объявляем переменную path .
    let path = strategies_root(&app)?.join("utils").join(GAME_FILTER_FILE);
    // Объявляем переменную body .
    let body = format!(
        // Выполняем операцию: "mode={mode}\r\ntcp={}\r\nudp={}\r\n".
        "mode={mode}\r\ntcp={}\r\nudp={}\r\n",
        // Выполняем операцию: tcp.trim().
        tcp.trim(),
        // Выполняем операцию: udp.trim().
        udp.trim() // Закрываем выражение или список аргументов.
                   // Закрываем выражение или список аргументов.
    );
    // Выполняем операцию: std::fs::write(&path, body)?;.
    std::fs::write(&path, body)?;

    // Выполняем операцию: Ok(()).
    Ok(())
    // Закрываем блок.
}

// Применяем атрибут к следующему объявлению.
#[tauri::command]
// Объявляем функцию set_youtube_ws_mode.
pub fn set_youtube_ws_mode(app: AppHandle, mode: String) -> AppResult<()> {
    // Объявляем переменную mode .
    let mode = mode.trim().to_ascii_lowercase();

    // Проверяем условие: !matches!(mode.as_str(), "disabled" | "ws-fake" | "ws-disorder" | "ws-disorder2") {.
    if !matches!(
        // Выполняем операцию: mode.as_str().
        mode.as_str(),
        // Выполняем операцию: "disabled" | "ws-fake" | "ws-disorder" | "ws-disorder2".
        "disabled" | "ws-fake" | "ws-disorder" | "ws-disorder2" // Закрываем выражение или список аргументов.
                                                                // Закрываем выражение или список аргументов.
    ) {
        // Возвращаем результат из функции.
        return Err(AppError::custom("Режим YouTube WS неизвестен"));
        // Закрываем блок.
    }

    // Объявляем переменную path .
    let path = strategies_root(&app)?.join("utils").join(YOUTUBE_WS_FILE);
    // Выполняем операцию: std::fs::write(&path, format!("mode={mode}\n"))?;.
    std::fs::write(&path, format!("mode={mode}\n"))?;

    // Выполняем операцию: Ok(()).
    Ok(())
    // Закрываем блок.
}

// Применяем атрибут к следующему объявлению.
#[tauri::command]
// Объявляем функцию set_check_updates.
pub fn set_check_updates(app: AppHandle, enabled: bool) -> AppResult<()> {
    // Объявляем переменную path .
    let path = strategies_root(&app)?
        // Выполняем операцию: .join("utils").
        .join("utils")
        // Выполняем операцию: .join(CHECK_UPDATES_FILE).
        .join(CHECK_UPDATES_FILE);

    // Проверяем условие: enabled {.
    if enabled {
        // Выполняем операцию: std::fs::write(&path, "ENABLED\n")?;.
        std::fs::write(&path, "ENABLED\n")?;
        // Закрываем блок.
    } else {
        // Выполняем операцию: let _ = std::fs::remove_file(&path);.
        let _ = std::fs::remove_file(&path);
        // Закрываем блок.
    }

    // Выполняем операцию: Ok(()).
    Ok(())
    // Закрываем блок.
}

// Применяем атрибут к следующему объявлению.
#[tauri::command]
// Объявляем функцию set_ipset_state.
pub fn set_ipset_state(app: AppHandle, state: String) -> AppResult<()> {
    // Объявляем переменную state .
    let state = state.trim().to_ascii_lowercase();

    // Проверяем условие: !matches!(state.as_str(), "loaded" | "none" | "any") {.
    if !matches!(state.as_str(), "loaded" | "none" | "any") {
        // Возвращаем результат из функции.
        return Err(AppError::custom("Состояние IPSet неизвестно"));
        // Закрываем блок.
    }

    // Объявляем переменную lists .
    let lists = strategies_root(&app)?.join("lists");
    // Объявляем переменную list .
    let list = lists.join(IPSET_FILE);
    // Объявляем переменную backup .
    let backup = lists.join(IPSET_BACKUP);

    // Проверяем условие: state == "none" {.
    if state == "none" {
        // Сохраняем текущий список, чтобы вернуть его обратно.
        if !backup.exists() && list.exists() {
            // Выполняем операцию: let _ = std::fs::rename(&list, &backup);.
            let _ = std::fs::rename(&list, &backup);
            // Закрываем блок.
        }

        // Выполняем операцию: std::fs::write(&list, format!("{IPSET_NONE_SENTINEL}\n"))?;.
        std::fs::write(&list, format!("{IPSET_NONE_SENTINEL}\n"))?;
        // Закрываем блок.
    } else if state == "any" {
        // Пустой файл означает «фильтр не ограничивает IP».
        // Выполняем операцию: std::fs::write(&list, "")?;.
        std::fs::write(&list, "")?;
        // Закрываем блок.
    } else {
        // Возвращаем сохранённый список.
        if !backup.exists() {
            // Возвращаем результат из функции.
            return Err(AppError::custom(
                // Выполняем операцию: "Нет резервного списка IPSet: сначала обновите список".
                "Нет резервного списка IPSet: сначала обновите список",
                // Закрываем выражение или список аргументов.
            ));
            // Закрываем блок.
        }

        // Выполняем операцию: std::fs::copy(&backup, &list)?;.
        std::fs::copy(&backup, &list)?;
        // Закрываем блок.
    }

    // Выполняем операцию: Ok(()).
    Ok(())
    // Закрываем блок.
}

// Применяем атрибут к следующему объявлению.
#[tauri::command]
// Объявляем функцию update_ipset_list.
pub async fn update_ipset_list(app: AppHandle) -> AppResult<usize> {
    // Объявляем переменную lists .
    let lists = strategies_root(&app)?.join("lists");
    // Объявляем переменную list .
    let list = lists.join(IPSET_FILE);
    // Объявляем переменную backup .
    let backup = lists.join(IPSET_BACKUP);
    // Прямое скачивание: обновление списка не зависит от VPN.
    // Объявляем переменную client .
    let client = reqwest::Client::builder()
        // Выполняем операцию: .timeout(std::time::Duration::from_secs(30)).
        .timeout(std::time::Duration::from_secs(30))
        // Прямой запрос: остаточный системный прокси после VPN
        // не должен уводить запросы в мёртвый туннель.
        // Выполняем операцию: .no_proxy().
        .no_proxy()
        // Выполняем операцию: .build().
        .build()
        // Выполняем операцию: .map_err(|error| AppError::custom(format!("HTTP-клиент не создан: {error}")))?;.
        .map_err(|error| AppError::custom(format!("HTTP-клиент не создан: {error}")))?;
    // Объявляем переменную response .
    let response = client
        // Выполняем операцию: .get(IPSET_URL).
        .get(IPSET_URL)
        // Выполняем операцию: .send().
        .send()
        // Выполняем операцию: .await.
        .await
        // Выполняем операцию: .map_err(|error| AppError::custom(format!("Список IPSet не скачан: {error}")))?;.
        .map_err(|error| AppError::custom(format!("Список IPSet не скачан: {error}")))?;
    // Объявляем переменную status .
    let status = response.status();

    // Проверяем условие: !status.is_success() {.
    if !status.is_success() {
        // Возвращаем результат из функции.
        return Err(AppError::custom(format!(
            // Выполняем операцию: "Сервер списка IPSet ответил {status}".
            "Сервер списка IPSet ответил {status}" // Закрываем выражение или список аргументов.
                                                   // Закрываем выражение или список аргументов.
        )));
        // Закрываем блок.
    }

    // Объявляем переменную body .
    let body = response
        // Выполняем операцию: .text().
        .text()
        // Выполняем операцию: .await.
        .await
        // Выполняем операцию: .map_err(|error| AppError::custom(format!("Список IPSet не прочитан: {error}")))?;.
        .map_err(|error| AppError::custom(format!("Список IPSet не прочитан: {error}")))?;

    // Проверяем условие: body.trim().is_empty() {.
    if body.trim().is_empty() {
        // Возвращаем результат из функции.
        return Err(AppError::custom("Сервер вернул пустой список IPSet"));
        // Закрываем блок.
    }

    // Старый список сохраняем только если бэкапа ещё нет.
    if !backup.exists() && list.exists() {
        // Выполняем операцию: std::fs::copy(&list, &backup)?;.
        std::fs::copy(&list, &backup)?;
        // Закрываем блок.
    }

    // Выполняем операцию: std::fs::write(&list, &body)?;.
    std::fs::write(&list, &body)?;

    // Выполняем операцию: Ok(body.lines().count()).
    Ok(body.lines().count())
    // Закрываем блок.
}

// Применяем атрибут к следующему объявлению.
#[cfg(test)]
// Применяем атрибут к следующему объявлению.
#[path = "service_config_tests.rs"]
// Выполняем операцию: mod tests;.
mod tests;
