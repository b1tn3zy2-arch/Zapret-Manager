//! Подавление контекстного меню в окне и в самом WebView2.
//!
//! Меню приходилось с шапки окна, и это было меню WebView2 («Назад»,
//! «Обновить», «Сохранить как…»). Обработчик `contextmenu` в интерфейсе его не
//! останавливал: клик по перетаскиваемой области шапки обрабатывается
//! Chromium нативно и до JavaScript не доходит вовсе. Значит, гасить надо на
//! уровне оконных сообщений — и у окна приложения, и у вложенного окна
//! веб-интерфейса, где меню и рисуется.
//!
//! Механизм — подкласс окна через `SetWindowSubclass`: исходная процедура
//! продолжает работать, а нужные сообщения возвращаются как обработанные.

// Подключаем модули: tauri::{Runtime, WebviewWindow};.
use tauri::{Runtime, WebviewWindow};
// Подключаем модули: winapi::shared::minwindef::{LPARAM, LRESULT, UINT, WPAR.
use winapi::shared::minwindef::{LPARAM, LRESULT, UINT, WPARAM};
// Подключаем модули: winapi::shared::windef::{HWND, POINT};.
use winapi::shared::windef::{HWND, POINT};
// Подключаем модули: winapi::um::commctrl::{DefSubclassProc, SetWindowSubcla.
use winapi::um::commctrl::{DefSubclassProc, SetWindowSubclass};
// Подключаем модули: winapi::um::winuser::{FindWindowExW, GetWindowLongPtrW,.
// Полный обход детей вместо поиска по классам: состав окон WebView2
// меняется между версиями, а подкласс нужен на каждом.
use winapi::um::winuser::{
    GetWindow, GetWindowLongPtrW, ScreenToClient, SetWindowLongPtrW, SetWindowPos, GW_CHILD,
    GW_HWNDNEXT, SWP_FRAMECHANGED, SWP_NOMOVE, SWP_NOSIZE, SWP_NOZORDER,
};

/// Произвольный, но постоянный идентификатор подкласса.
// Объявляем константу SUBCLASS_ID.
const SUBCLASS_ID: usize = 0x5A9E_0001;

// Объявляем константу WM_SYSCOMMAND.
const WM_SYSCOMMAND: UINT = 0x0112;
// Объявляем константу WM_CONTEXTMENU.
const WM_CONTEXTMENU: UINT = 0x007B;
// Объявляем константу WM_NCRBUTTONDOWN.
const WM_NCRBUTTONDOWN: UINT = 0x00A4;
// Объявляем константу WM_NCRBUTTONUP.
const WM_NCRBUTTONUP: UINT = 0x00A5;

/// Alt+Пробел: системное меню окна.
// Объявляем константу SC_KEYMENU.
const SC_KEYMENU: WPARAM = 0xF090;

/// Высота собственной шапки в логических пикселях: клик выше неё считается
/// кликом по шапке.
// Объявляем константу TITLE_BAR_HEIGHT.
const TITLE_BAR_HEIGHT: i32 = 56;

// Выполняем операцию: unsafe extern "system" fn hook(.
unsafe extern "system" fn hook(
    // Выполняем операцию: window: HWND,.
    window: HWND,
    // Выполняем операцию: code: UINT,.
    code: UINT,
    // Выполняем операцию: wparam: WPARAM,.
    wparam: WPARAM,
    // Выполняем операцию: lparam: LPARAM,.
    lparam: LPARAM,
    // Выполняем операцию: _id: usize,.
    _id: usize,
    // Выполняем операцию: _data: usize,.
    _data: usize,
    // Закрываем выражение или коллекцию.
) -> LRESULT {
    // Проверяем условие: code == WM_SYSCOMMAND && wparam == SC_KEYMENU {.
    if code == WM_SYSCOMMAND && wparam == SC_KEYMENU {
        // Возвращаем результат из функции.
        return 0;
        // Закрываем блок.
    }

    // Проверяем условие: code == WM_NCRBUTTONDOWN || code == WM_NCRBUTTONUP.
    if code == WM_NCRBUTTONDOWN || code == WM_NCRBUTTONUP {
        // Возвращаем результат из функции.
        return 0;
        // Закрываем блок.
    }

    // Клик по шапке гасим, клик по содержимому страницы пропускаем: там
    // контекстное меню нужно для «Копировать» у выделенного текста
    // (разрешает его обработчик в интерфейсе).
    // Проверяем условие: code == WM_CONTEXTMENU && in_title_bar(window, lparam) {.
    if code == WM_CONTEXTMENU && in_title_bar(window, lparam) {
        // Возвращаем результат из функции.
        return 0;
        // Закрываем блок.
    }

    // Выполняем операцию: DefSubclassProc(window, code, wparam, lparam).
    DefSubclassProc(window, code, wparam, lparam)
    // Закрываем блок.
}

/// Точка клика в экранных координатах лежит в пределах шапки окна.
// Объявляем функцию in_title_bar.
unsafe fn in_title_bar(window: HWND, lparam: LPARAM) -> bool {
    // Проверяем условие: window.is_null() {.
    if window.is_null() {
        // Возвращаем результат из функции.
        return true;
        // Закрываем блок.
    }

    // Объявляем переменную point .
    let mut point = POINT {
        // Выполняем операцию: x: (lparam as i32 & 0xffff) as i16 as i32,.
        x: (lparam as i32 & 0xffff) as i16 as i32,
        // Выполняем операцию: y: ((lparam as i32 >> 16) & 0xffff) as i16 as i32,.
        y: ((lparam as i32 >> 16) & 0xffff) as i16 as i32,
        // Закрываем блок.
    };

    // Выполняем операцию: ScreenToClient(window, &mut point);.
    ScreenToClient(window, &mut point);

    // Выполняем операцию: point.y >= 0 && point.y < TITLE_BAR_HEIGHT.
    point.y >= 0 && point.y < TITLE_BAR_HEIGHT
    // Закрываем блок.
}

// Объявляем функцию subclass.
unsafe fn subclass(handle: HWND) -> usize {
    // Проверяем условие: handle.is_null() {.
    if handle.is_null() {
        // Возвращаем результат из функции.
        return 0;
        // Закрываем блок.
    }

    // Проверяем условие: SetWindowSubclass(handle, Some(hook), SUBCLASS_ID,.
    if SetWindowSubclass(handle, Some(hook), SUBCLASS_ID, 0) == 0 {
        // Возвращаем результат из функции.
        return 0;
        // Закрываем блок.
    }

    // Выполняем операцию: 1.
    1
    // Закрываем блок.
}

/// Обходит окно и все вложенные окна WebView2 рекурсивно,
/// без привязки к именам классов: состав цепочки окон WebView2
/// меняется между версиями, а подкласс нужен на каждом окне,
/// через которое может пройти WM_CONTEXTMENU.
/// Объявляем функцию collect_webview_windows.
fn collect_webview_windows(root: HWND, depth: u8) -> Vec<HWND> {
    // Объявляем переменную found .
    let mut found = Vec::new();

    // Проверяем условие: depth > 8 {.
    if depth > 8 {
        // Возвращаем результат из функции.
        return found;
        // Закрываем блок.
    }

    // Выполняем операцию: unsafe {.
    unsafe {
        // Объявляем переменную child .
        let mut child = GetWindow(root, GW_CHILD);

        // Повторяем, пока выполняется условие.
        while !child.is_null() {
            // Выполняем операцию: found.push(child);.
            found.push(child);
            // Выполняем операцию: found.extend(collect_webview_windows(child, depth + 1)).
            found.extend(collect_webview_windows(child, depth + 1));
            // Выполняем операцию: child = GetWindow(child, GW_HWNDNEXT);.
            child = GetWindow(child, GW_HWNDNEXT);
            // Закрываем блок.
        }
        // Закрываем блок.
    }

    // Выполняем операцию: found.
    found
    // Закрываем блок.
}

/// Стиль окна без системного меню.
///
/// Пока у окна есть `WS_SYSMENU`, Windows по правому клику на перетаскиваемой
/// области шапки показывает своё меню окна, и никакие обработчики в интерфейсе
/// его не видят: клик обрабатывается на уровне оконных сообщений. Убираем сам
/// бит — меню перестаёт существовать в принципе, а не просто не рисуется.
// Объявляем константу GWL_STYLE.
const GWL_STYLE: i32 = -16;
// Объявляем константу WS_SYSMENU.
const WS_SYSMENU: isize = 0x0008_0000;

/// Снимает системное меню окна и подкласс на окно и вложенные окна WebView2.
// Объявляем функцию suppress_context_menu.
pub fn suppress_context_menu<R: Runtime>(window: &WebviewWindow<R>) {
    // Объявляем переменную Ok(handle) .
    let Ok(handle) = window.hwnd() else {
        // Выполняем операцию: tracing::debug!("HWND недоступен: контекстное меню оста.
        tracing::debug!("HWND недоступен: контекстное меню останется");

        // Возвращаем результат из функции.
        return;
        // Закрываем блок.
    };

    // Объявляем переменную root .
    let root = handle.0 as HWND;

    // Выполняем операцию: unsafe {.
    unsafe {
        // Объявляем переменную style .
        let style = GetWindowLongPtrW(root, GWL_STYLE);
        // Выполняем операцию: SetWindowLongPtrW(root, GWL_STYLE, style & !WS_SYSMENU).
        SetWindowLongPtrW(root, GWL_STYLE, style & !WS_SYSMENU);
        // Фрейм без переприменения стиля продолжает показывать меню:
        // SWP_FRAMECHANGED заставляет Windows пересобрать неклиентскую область.
        // Выполняем операцию: SetWindowPos(root, std::ptr::null_mut(), 0, 0, 0, 0, SWP_FRAMECHANGED | SWP_NOMOVE | SWP_NOSIZE | SWP_NOZORDER);.
        SetWindowPos(
            root,
            std::ptr::null_mut(),
            0,
            0,
            0,
            0,
            SWP_FRAMECHANGED | SWP_NOMOVE | SWP_NOSIZE | SWP_NOZORDER,
        );
        // Закрываем блок.
    }

    // Объявляем переменную applied .
    let mut applied = 0;
    // Объявляем переменную targets .
    let mut targets = vec![root];
    // Выполняем операцию: targets.extend(collect_webview_windows(root, 0));.
    targets.extend(collect_webview_windows(root, 0));

    // Перебираем элементы коллекции.
    for target in targets {
        // Проверяем условие: unsafe { subclass(target) } == 1 {.
        if unsafe { subclass(target) } == 1 {
            // Выполняем операцию: applied += 1;.
            applied += 1;
            // Закрываем блок.
        }
        // Закрываем блок.
    }

    // Проверяем условие: applied == 0 {.
    if applied == 0 {
        // Выполняем операцию: tracing::warn!(.
        tracing::warn!(
            // Выполняем операцию: target: "security",.
            target: "security",
            // Выполняем операцию: "контекстное меню: подкласс не установлен ни на одно ок.
            "контекстное меню: подкласс не установлен ни на одно окно"
        // Закрываем выражение или коллекцию.
        );
        // Закрываем блок.
    }
    // Закрываем блок.
}

/// Повторная попытка после прогрева интерфейса: окно WebView2 создаётся уже
/// после первого вызова, и без повтора меню появлялось при первом открытии.
// Объявляем функцию retry_context_menu.
pub fn retry_context_menu<R: Runtime>(window: &WebviewWindow<R>) {
    // Объявляем переменную Ok(handle) .
    let Ok(handle) = window.hwnd() else {
        // Возвращаем результат из функции.
        return;
        // Закрываем блок.
    };

    // Объявляем переменную root .
    let root = handle.0 as HWND;
    // Объявляем переменную targets .
    let mut targets = Vec::new();
    // Выполняем операцию: targets.extend(collect_webview_windows(root, 0));.
    targets.extend(collect_webview_windows(root, 0));
    // Объявляем переменную targets_len .
    let targets_len = targets.len();

    // Объявляем переменную applied .
    let mut applied = 0usize;
    // Перебираем элементы коллекции.
    for target in targets {
        // Выполняем операцию: unsafe {.
        unsafe {
            // Проверяем условие: subclass(target) == 1 {.
            if subclass(target) == 1 {
                // Выполняем операцию: applied += 1;.
                applied += 1;
                // Закрываем блок.
            }
            // Закрываем блок.
        }
        // Закрываем блок.
    }

    // Выполняем операцию: tracing::info!("контекстное меню: найдено окон: {}, подкласс применён: {applied}", targets_len);.
    tracing::debug!("контекстное меню: найдено окон: {targets_len}, подкласс применён: {applied}");
    // Закрываем блок.
}
