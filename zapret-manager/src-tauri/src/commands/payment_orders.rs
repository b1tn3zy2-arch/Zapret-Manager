//! Создание заказа на оплату в момент нажатия «Оплатить».
//!
//! Раньше ссылки на оплату собирались один раз и вшивались в
//! бинарник: панель создаёт транзакцию на каждую пару «тариф +
//! количество устройств», а платёжная система закрывает
//! неиспользованный заказ по таймауту — пользователь открывал окно
//! оплаты и видел «Время истекло». Теперь заказ создаётся при каждом
//! клике, поэтому ссылка всегда свежая и всегда с актуальной суммой.
//!
//! Email обязателен: панель привязывает к нему аккаунт и присылает
//! письмо со ссылкой на подписку после успешного платежа.

// Подключаем модули: serde::Deserialize;.
use serde::Deserialize;
// Подключаем модули: serde::Serialize;.
use serde::Serialize;

// Подключаем модули: crate::commands::panel;.
use crate::commands::panel;
// Подключаем модули: crate::commands::payment_links;.
use crate::commands::payment_links;
// Подключаем модули: crate::commands::subscription::{MAX_DEVICES, MIN_DEVICES};.
use crate::commands::subscription::MAX_DEVICES;
// Подключаем модули: crate::commands::subscription::MIN_DEVICES;.
use crate::commands::subscription::MIN_DEVICES;
// Подключаем модули: crate::commands::subscription_store;.
use crate::commands::subscription_store;
// Подключаем модули: crate::commands::vpn_subscription;.
use crate::commands::vpn_subscription;
// Подключаем модули: crate::error::AppError;.
use crate::error::AppError;
// Подключаем модули: crate::error::AppResult;.
use crate::error::AppResult;
// Подключаем модули: crate::security::url_validator::is_public_host;.
use crate::security::url_validator::is_public_host;
// Подключаем модули: crate::security::url_validator::validate_https_url;.
use crate::security::url_validator::validate_https_url;

/// Запасное соответствие «срок в днях → идентификатор тарифа панели».
///
/// Живой идентификатор берётся из ответа `GET /web-app/rate`
/// (`month.id`); запасной нужен, когда тарифы не получились, но
/// платёжный эндпоинт доступен.
// Объявляем константу FALLBACK_RATE_IDS.
const FALLBACK_RATE_IDS: [(u32, u32); 4] = [(31, 2), (92, 3), (184, 4), (365, 5)];

/// Куда панель возвращает пользователя после оплаты.
///
/// Сайт сам отправляет на свой адрес приложения: повторяем его.
// Объявляем константу RETURN_URL.
const RETURN_URL: &str = "https://maximavps.cloud/";

/// Страница сброса трафика Maxima; возвращаемся на неё после оплаты.
// Объявляем константу TRAFFIC_RESET_RETURN_URL.
const TRAFFIC_RESET_RETURN_URL: &str = "https://maximavps.cloud/traffic-reset";
/// API сервиса сброса трафика.
// Объявляем константу TRAFFIC_RESET_SERVICE.
const TRAFFIC_RESET_SERVICE: &str = "/web-app/services/traffic-reset";
/// API создания оплаты сервиса.
// Объявляем константу TRAFFIC_RESET_CREATE.
const TRAFFIC_RESET_CREATE: &str = "/web-app/payments/create-service";
/// Авторизация по email: панель выдаёт токен существующего аккаунта.
// Объявляем константу AUTOLOGIN_PATH.
const AUTOLOGIN_PATH: &str = "/web-app/auth/autologin";

/// Готовый заказ: свежая ссылка на оплату.
// Применяем атрибут к следующему объявлению.
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
// Применяем атрибут к следующему объявлению.
#[serde(rename_all = "camelCase")]
// Объявляем структуру CreatedOrder.
pub struct CreatedOrder {
    /// Свежая ссылка оплаты: открывается во встроенном окне.
    // Выполняем операцию: pub url: String,.
    pub url: String,
    /// Идентификатор транзакции панели.
    // Выполняем операцию: pub guid: String,.
    pub guid: String,
    /// Сумма заказа, рубли. None — панель не прислала сумму.
    // Выполняем операцию: pub amount: Option<u32>,.
    pub amount: Option<u32>,
    // Закрываем блок.
}

/// Тело ответа панели на создание заказа.
// Применяем атрибут к следующему объявлению.
#[derive(Debug, Clone, Deserialize)]
// Объявляем структуру CreateOrderEnvelope.
struct CreateOrderEnvelope {
    // Выполняем операцию: success: bool,.
    success: bool,
    // Применяем атрибут к следующему объявлению.
    #[serde(default)]
    // Выполняем операцию: data: Option<CreateOrderData>,.
    data: Option<CreateOrderData>,
    // Применяем атрибут к следующему объявлению.
    #[serde(default)]
    // Выполняем операцию: error: Option<PanelErrorBody>,.
    error: Option<PanelErrorBody>,
    // Закрываем блок.
}

/// Полезная нагрузка создания заказа.
// Применяем атрибут к следующему объявлению.
#[derive(Debug, Clone, Deserialize)]
// Применяем атрибут к следующему объявлению.
#[serde(rename_all = "snake_case")]
// Объявляем структуру CreateOrderData.
struct CreateOrderData {
    // Выполняем операцию: guid: String,.
    guid: String,
    // Применяем атрибут к следующему объявлению.
    #[serde(default)]
    // Выполняем операцию: amount: Option<u32>,.
    amount: Option<u32>,
    // Применяем атрибут к следующему объявлению.
    #[serde(default)]
    // Выполняем операцию: payment_url: Option<String>,.
    payment_url: Option<String>,
    // Закрываем блок.
}

/// Ошибка панели в теле ответа.
// Применяем атрибут к следующему объявлению.
#[derive(Debug, Clone, Deserialize)]
// Объявляем структуру PanelErrorBody.
struct PanelErrorBody {
    // Применяем атрибут к следующему объявлению.
    #[serde(default)]
    // Выполняем операцию: message: Option<String>,.
    message: Option<String>,
    // Закрываем блок.
}

/// Тело ответа `GET /web-app/transaction/{guid}`: запасной путь,
/// когда в ответе создания заказа нет ссылки.
// Применяем атрибут к следующему объявлению.
#[derive(Debug, Clone, Deserialize)]
// Объявляем структуру TransactionBody.
struct TransactionBody {
    // Применяем атрибут к следующему объявлению.
    #[serde(default)]
    // Выполняем операцию: yookassa_payment_url: Option<String>,.
    yookassa_payment_url: Option<String>,
    // Закрываем блок.
}

/// Идентификатор тарифа панели для срока в днях.
///
/// Панель нумерует тарифы сама (`month.id`), поэтому идентификатор
/// читается из живого ответа. Запасное значение — на случай, когда
/// тарифы не прочитались: соответствие зафиксировано по факту работы
/// панели и не менялось.
// Объявляем функцию fallback_rate_id.
pub fn fallback_rate_id(days: u32) -> Option<u32> {
    // Выполняем операцию: FALLBACK_RATE_IDS.
    FALLBACK_RATE_IDS
        // Выполняем операцию: .iter().
        .iter()
        // Выполняем операцию: .find(|(rate_days, _)| *rate_days == days).
        .find(|(rate_days, _)| *rate_days == days)
        // Выполняем операцию: .map(|(_, rate_id)| *rate_id).
        .map(|(_, rate_id)| *rate_id)
    // Закрываем блок.
}

/// Годится ли адрес для оплаты.
///
/// Проверка та же, что у навигации окна: https и публичный хост.
/// Список стартовых доменов дополнительно проверит команда
/// `open_payment_window`.
// Объявляем функцию validate_payment_order_url.
pub fn validate_payment_order_url(raw: &str) -> AppResult<String> {
    // Объявляем переменную url .
    let url = validate_https_url(raw)?;
    // Объявляем переменную host .
    let host = url.host_str().unwrap_or_default().to_ascii_lowercase();

    // Проверяем условие: host.is_empty() || !is_public_host(&host) {.
    if host.is_empty() || !is_public_host(&host) {
        // Возвращаем результат из функции.
        return Err(AppError::custom(
            // Выполняем операцию: "Панель прислала недопустимую ссылку оплаты",.
            "Панель прислала недопустимую ссылку оплаты",
            // Закрываем выражение или коллекцию.
        ));
        // Закрываем блок.
    }

    // Выполняем операцию: Ok(url.to_string()).
    Ok(url.to_string())
    // Закрываем блок.
}

/// Разбирает тело ответа на создание заказа.
///
/// Отдельная функция ради тестов: сетевая часть команды тонкая.
// Объявляем функцию parse_create_order_body.
pub fn parse_create_order_body(body: &str) -> AppResult<CreatedOrder> {
    // Объявляем переменную envelope.
    let envelope: CreateOrderEnvelope = serde_json::from_str(body)
        // Выполняем операцию: .map_err(|error| AppError::custom(format!("Не разобран .
        .map_err(|error| AppError::custom(format!("Не разобран ответ панели: {error}")))?;

    // Проверяем условие: !envelope.success {.
    if !envelope.success {
        // Объявляем переменную message .
        let message = envelope
            // Выполняем операцию: .error.
            .error
            // Выполняем операцию: .and_then(|error| error.message).
            .and_then(|error| error.message)
            // Выполняем операцию: .unwrap_or_else(|| "Панель не создала заказ".to_string(.
            .unwrap_or_else(|| "Панель не создала заказ".to_string());

        // Возвращаем результат из функции.
        return Err(AppError::custom(message));
        // Закрываем блок.
    }

    // Объявляем переменную data .
    let data = envelope
        // Выполняем операцию: .data.
        .data
        // Выполняем операцию: .ok_or_else(|| AppError::custom("Панель не создала зака.
        .ok_or_else(|| AppError::custom("Панель не создала заказ"))?;

    // Выполняем операцию: Ok(CreatedOrder {.
    Ok(CreatedOrder {
        // Выполняем операцию: guid: data.guid,.
        guid: data.guid,
        // Выполняем операцию: amount: data.amount,.
        amount: data.amount,
        // Выполняем операцию: url: data.payment_url.unwrap_or_default(),.
        url: data.payment_url.unwrap_or_default(),
        // Закрываем блок.
    })
    // Закрываем блок.
}

/// Разбирает запасной ответ транзакции.
// Объявляем функцию parse_transaction_body.
pub fn parse_transaction_body(body: &str) -> AppResult<String> {
    // Объявляем переменную transaction.
    let transaction: TransactionBody = serde_json::from_str(body)
        // Выполняем операцию: .map_err(|error| AppError::custom(format!("Не разобран .
        .map_err(|error| AppError::custom(format!("Не разобран ответ панели: {error}")))?;

    // Выполняем операцию: transaction.
    transaction
        // Выполняем операцию: .yookassa_payment_url.
        .yookassa_payment_url
        // Выполняем операцию: .filter(|url| !url.is_empty()).
        .filter(|url| !url.is_empty())
        // Выполняем операцию: .ok_or_else(|| AppError::custom("Панель не прислала ссы.
        .ok_or_else(|| AppError::custom("Панель не прислала ссылку оплаты"))
    // Закрываем блок.
}

/// Проверяет email пользователя.
///
/// Правило то же, что у формы заказа Maxima: локальная часть без
/// пробелов, затем `@`, затем домен с точкой.
// Объявляем функцию is_valid_email.
pub fn is_valid_email(email: &str) -> bool {
    // Объявляем переменную email .
    let email = email.trim();

    // Проверяем условие: email.is_empty() || email.len() > 254 {.
    if email.is_empty() || email.len() > 254 {
        // Возвращаем результат из функции.
        return false;
        // Закрываем блок.
    }

    // Объявляем переменную (local, domain) .
    let (local, domain) = match email.split_once('@') {
        // Выполняем операцию: Some(parts) => parts,.
        Some(parts) => parts,
        // Выполняем операцию: None => return false,.
        None => return false,
        // Закрываем блок.
    };

    // Выполняем операцию: !local.is_empty().
    !local.is_empty()
        // Выполняем операцию: && !local.contains(' ').
        && !local.contains(' ')
        // Выполняем операцию: && domain.contains('.').
        && domain.contains('.')
        // Выполняем операцию: && !domain.contains(' ').
        && !domain.contains(' ')
        // Выполняем операцию: && !domain.contains('@').
        && !domain.contains('@')
        // Выполняем операцию: && domain.split('.').all(|part| !part.is_empty()).
        && domain.split('.').all(|part| !part.is_empty())
    // Закрываем блок.
}

/// Создаёт заказ для тарифа и количества устройств.
///
/// Панель создаёт транзакцию и присылает свежую ссылку оплаты.
/// Если в ответе ссылки нет — она дочитывается из транзакции.
// Выполняем операцию: pub async fn create_payment_order(.
pub async fn create_payment_order(
    // Выполняем операцию: plan_id: &str,.
    plan_id: &str,
    // Выполняем операцию: devices: u32,.
    devices: u32,
    // Выполняем операцию: email: &str,.
    email: &str,
    // Закрываем выражение или коллекцию.
) -> AppResult<CreatedOrder> {
    // Объявляем переменную spec .
    let spec = payment_links::PLANS
        // Выполняем операцию: .iter().
        .iter()
        // Выполняем операцию: .find(|item| item.id == plan_id).
        .find(|item| item.id == plan_id)
        // Выполняем операцию: .ok_or_else(|| AppError::custom("Неизвестный тариф"))?;.
        .ok_or_else(|| AppError::custom("Неизвестный тариф"))?;

    // Объявляем переменную email .
    let email = email.trim();

    // Проверяем условие: !is_valid_email(email) {.
    if !is_valid_email(email) {
        // Возвращаем результат из функции.
        return Err(AppError::custom("Укажите корректный email"));
        // Закрываем блок.
    }

    // Проверяем условие: !(MIN_DEVICES..=MAX_DEVICES).contains(&devices) {.
    if !(MIN_DEVICES..=MAX_DEVICES).contains(&devices) {
        // Возвращаем результат из функции.
        return Err(AppError::custom("Недопустимое количество устройств"));
        // Закрываем блок.
    }

    // Объявляем переменную client .
    let client = panel::build_client()?;
    // Объявляем переменную rate_id .
    let rate_id = panel::rate_id_for_days(&client, spec.days)
        // Выполняем операцию: .await?.
        .await?
        // Выполняем операцию: .or_else(|| fallback_rate_id(spec.days)).
        .or_else(|| fallback_rate_id(spec.days))
        // Выполняем операцию: .ok_or_else(|| AppError::custom("Неизвестный срок тариф.
        .ok_or_else(|| AppError::custom("Неизвестный срок тарифа"))?;

    // Объявляем переменную payload .
    let payload = serde_json::json!({
        // Выполняем операцию: "email": email,.
        "email": email,
        // Выполняем операцию: "rate_id": rate_id,.
        "rate_id": rate_id,
        // Выполняем операцию: "count_devices": devices,.
        "count_devices": devices,
        // Выполняем операцию: "count_days": spec.days,.
        "count_days": spec.days,
        // Выполняем операцию: "return_url": RETURN_URL,.
        "return_url": RETURN_URL,
    // Закрываем блок.
    });

    // Объявляем переменную body .
    let body = panel::read_body(
        // Выполняем операцию: client.
        client
            // Выполняем операцию: .post(format!("{}/web-app/payments/create", panel::PANE.
            .post(format!("{}/web-app/payments/create", panel::PANEL_API_BASE))
            // Выполняем операцию: .header(reqwest::header::ACCEPT, "application/json").
            .header(reqwest::header::ACCEPT, "application/json")
            // Выполняем операцию: .json(&payload).
            .json(&payload)
            // Выполняем операцию: .send().
            .send()
            // Выполняем операцию: .await.
            .await
            // Выполняем операцию: .map_err(|error| {.
            .map_err(|error| {
                // Выполняем операцию: AppError::custom(format!(.
                AppError::custom(format!(
                    // Выполняем операцию: "Панель недоступна: {}",.
                    "Панель недоступна: {}",
                    // Выполняем операцию: panel::describe_network_error(&error).
                    panel::describe_network_error(&error) // Закрываем выражение или коллекцию.
                                                          // Закрываем выражение или список аргументов.
                ))
                // Закрываем блок.
            })?,
        // Закрываем выражение или коллекцию.
    )
    // Выполняем операцию: .await?;.
    .await?;

    // Объявляем переменную order .
    let mut order = parse_create_order_body(&body)?;

    // Проверяем условие: order.url.is_empty() {.
    if order.url.is_empty() {
        // Объявляем переменную transaction_body .
        let transaction_body = panel::read_body(
            // Выполняем операцию: client.
            client
                // Выполняем операцию: .get(format!(.
                .get(format!(
                    // Выполняем операцию: "{}/web-app/transaction/{}",.
                    "{}/web-app/transaction/{}",
                    // Выполняем операцию: panel::PANEL_API_BASE,.
                    panel::PANEL_API_BASE,
                    // Выполняем операцию: order.guid.
                    order.guid // Закрываем выражение или коллекцию.
                               // Закрываем выражение или список аргументов.
                ))
                // Выполняем операцию: .header(reqwest::header::ACCEPT, "application/json").
                .header(reqwest::header::ACCEPT, "application/json")
                // Выполняем операцию: .send().
                .send()
                // Выполняем операцию: .await.
                .await
                // Выполняем операцию: .map_err(|error| {.
                .map_err(|error| {
                    // Выполняем операцию: AppError::custom(format!(.
                    AppError::custom(format!(
                        // Выполняем операцию: "Панель недоступна: {}",.
                        "Панель недоступна: {}",
                        // Выполняем операцию: panel::describe_network_error(&error).
                        panel::describe_network_error(&error) // Закрываем выражение или коллекцию.
                                                              // Закрываем выражение или список аргументов.
                    ))
                    // Закрываем блок.
                })?,
            // Закрываем выражение или коллекцию.
        )
        // Выполняем операцию: .await?;.
        .await?;

        // Выполняем операцию: order.url = parse_transaction_body(&transaction_body)?;.
        order.url = parse_transaction_body(&transaction_body)?;
        // Закрываем блок.
    }

    // Выполняем операцию: order.url = validate_payment_order_url(&order.url)?;.
    order.url = validate_payment_order_url(&order.url)?;

    // Выполняем операцию: Ok(order).
    Ok(order)
    // Закрываем блок.
}

/// Создаёт заказ на сброс трафика Maxima и отдаёт ссылку оплаты.
///
/// Цепочка повторяет личный кабинет: email берётся из заголовка
/// подписки, `autologin` выдаёт токен аккаунта, затем услуга сброса
/// (`service_id`) оплачивается через `create-service`. Кнопка сразу
/// переводит в кассу, без промежуточной страницы MaximaVPS.
// Выполняем операцию: pub async fn create_traffic_reset_order(.
pub async fn create_traffic_reset_order() -> AppResult<CreatedOrder> {
    // Объявляем переменную Some(subscription_url) .
    let Some(subscription_url) = subscription_store::read_url()? else {
        // Возвращаем результат из функции.
        return Err(AppError::custom(
            // Выполняем операцию: "Добавьте ссылку на подписку Maxima",.
            "Добавьте ссылку на подписку Maxima",
            // Закрываем выражение или коллекцию.
        ));
        // Закрываем блок.
    };

    // Email аккаунта — это имя файла подписки; без него касса не
    // поймёт, чей трафик сбрасывать.
    // Объявляем переменную email .
    let email = vpn_subscription::fetch_subscription_email(&subscription_url).await?;

    // Проверяем условие: !is_valid_email(&email) {.
    if !is_valid_email(&email) {
        // Возвращаем результат из функции.
        return Err(AppError::custom("Подписка содержит некорректный email"));
        // Закрываем блок.
    }

    // Объявляем переменную client .
    let client = panel::build_client()?;
    // Объявляем переменную token .
    let token = autologin_token(&client, &email).await?;

    // Объявляем переменную service_body .
    let service_body = panel::read_body(
        // Выполняем операцию: client.
        client
            // Выполняем операцию: .get(format!("{}{}", panel::PANEL_API_BASE, TRAFFIC_RESET_SERVICE)).
            .get(format!(
                // Выполняем операцию: "{}{}".
                "{}{}",
                // Выполняем операцию: panel::PANEL_API_BASE.
                panel::PANEL_API_BASE,
                // Выполняем операцию: TRAFFIC_RESET_SERVICE.
                TRAFFIC_RESET_SERVICE // Закрываем выражение или список аргументов.
                                      // Закрываем выражение или список аргументов.
            ))
            // Выполняем операцию: .header(reqwest::header::ACCEPT, "application/json").
            .header(reqwest::header::ACCEPT, "application/json")
            // Выполняем операцию: .header(reqwest::header::AUTHORIZATION, format!("Bearer {.
            .header(reqwest::header::AUTHORIZATION, format!("Bearer {token}"))
            // Выполняем операцию: .send().
            .send()
            // Выполняем операцию: .await.
            .await
            // Выполняем операцию: .map_err(|error| AppError::custom(format!("Панель недоступна: {}", panel::describe_network_error(&error))))?.
            .map_err(|error| {
                // Выполняем операцию: AppError::custom(format!(.
                AppError::custom(format!(
                    // Выполняем операцию: "Панель недоступна: {}".
                    "Панель недоступна: {}",
                    // Выполняем операцию: panel::describe_network_error(&error).
                    panel::describe_network_error(&error) // Закрываем выражение или список аргументов.
                                                          // Закрываем выражение или список аргументов.
                ))
                // Закрываем блок.
            })?,
        // Закрываем выражение или коллекцию.
    )
    // Выполняем операцию: .await?;.
    .await?;

    // Объявляем переменную service_id .
    let service_id = parse_service_id(&service_body)?;

    // Объявляем переменную payload .
    let payload = serde_json::json!({
        // Объявляем переменную service_id.
        "service_id": service_id,
        // Выполняем операцию: "return_url": TRAFFIC_RESET_RETURN_URL,.
        "return_url": TRAFFIC_RESET_RETURN_URL,
    // Закрываем блок.
    });

    // Объявляем переменную body .
    let body = panel::read_body(
        // Выполняем операцию: client.
        client
            // Выполняем операцию: .post(format!("{}{}", panel::PANEL_API_BASE, TRAFFIC_RESET_CREATE)).
            .post(format!("{}{}", panel::PANEL_API_BASE, TRAFFIC_RESET_CREATE))
            // Выполняем операцию: .header(reqwest::header::ACCEPT, "application/json").
            .header(reqwest::header::ACCEPT, "application/json")
            // Выполняем операцию: .header(reqwest::header::AUTHORIZATION, format!("Bearer {.
            .header(reqwest::header::AUTHORIZATION, format!("Bearer {token}"))
            // Выполняем операцию: .json(&payload).
            .json(&payload)
            // Выполняем операцию: .send().
            .send()
            // Выполняем операцию: .await.
            .await
            // Выполняем операцию: .map_err(|error| AppError::custom(format!("Панель недоступна: {}", panel::describe_network_error(&error))))?.
            .map_err(|error| {
                // Выполняем операцию: AppError::custom(format!(.
                AppError::custom(format!(
                    // Выполняем операцию: "Панель недоступна: {}".
                    "Панель недоступна: {}",
                    // Выполняем операцию: panel::describe_network_error(&error).
                    panel::describe_network_error(&error) // Закрываем выражение или список аргументов.
                                                          // Закрываем выражение или список аргументов.
                ))
                // Закрываем блок.
            })?,
        // Закрываем выражение или коллекцию.
    )
    // Выполняем операцию: .await?;.
    .await?;

    // Объявляем переменную order .
    let mut order = parse_service_payment_body(&body)?;
    // Выполняем операцию: order.url = validate_payment_order_url(&order.url)?;.
    order.url = validate_payment_order_url(&order.url)?;
    // Выполняем операцию: Ok(order).
    Ok(order)
    // Закрываем блок.
}

/// Токен существующего аккаунта Maxima по email.
///
/// `GET /web-app/auth/autologin?email=...` возвращает bearer-токен,
/// которым подписываются запросы услуг и платежей.
// Объявляем функцию autologin_token.
async fn autologin_token(client: &reqwest::Client, email: &str) -> AppResult<String> {
    // Объявляем переменную body .
    let body = panel::read_body(
        // Выполняем операцию: {.
        {
            // Email — параметр запроса; собираем URL через `Url`, чтобы
            // адрес закодировался корректно без feature `query`.
            // Объявляем переменную url .
            let mut url = reqwest::Url::parse(&format!(
                // Выполняем операцию: "{}{}",.
                "{}{}",
                // Выполняем операцию: panel::PANEL_API_BASE,.
                panel::PANEL_API_BASE,
                // Выполняем операцию: AUTOLOGIN_PATH.
                AUTOLOGIN_PATH // Закрываем выражение или коллекцию.
                               // Закрываем выражение или список аргументов.
            ))
            // Выполняем операцию: .map_err(|error| AppError::custom(format!("Не разобран адрес панели: {error}")))?;.
            .map_err(|error| AppError::custom(format!("Не разобран адрес панели: {error}")))?;
            // Выполняем операцию: url.query_pairs_mut().append_pair("email", email);.
            url.query_pairs_mut().append_pair("email", email);

            // Выполняем операцию: client.
            client
                // Выполняем операцию: .get(url).
                .get(url)
                // Выполняем операцию: .header(reqwest::header::ACCEPT, "application/json").
                .header(reqwest::header::ACCEPT, "application/json")
                // Выполняем операцию: .send().
                .send()
                // Выполняем операцию: .await.
                .await
                // Выполняем операцию: .map_err(|error| AppError::custom(format!("Панель недоступна: {}", panel::describe_network_error(&error))))?.
                .map_err(|error| {
                    // Выполняем операцию: AppError::custom(format!(.
                    AppError::custom(format!(
                        // Выполняем операцию: "Панель недоступна: {}".
                        "Панель недоступна: {}",
                        // Выполняем операцию: panel::describe_network_error(&error).
                        panel::describe_network_error(&error) // Закрываем выражение или список аргументов.
                                                              // Закрываем выражение или список аргументов.
                    ))
                    // Закрываем блок.
                })?
            // Закрываем блок.
        },
        // Закрываем выражение или коллекцию.
    )
    // Выполняем операцию: .await?;.
    .await?;

    // Выполняем операцию: parse_autologin_token(&body).
    parse_autologin_token(&body)
    // Закрываем блок.
}

// Объявляем функцию parse_autologin_token.
fn parse_autologin_token(body: &str) -> AppResult<String> {
    // Объявляем переменную value .
    let value: serde_json::Value = serde_json::from_str(body)
        // Выполняем операцию: .map_err(|error| AppError::custom(format!("Не разобран ответ панели: {error}")))?;.
        .map_err(|error| AppError::custom(format!("Не разобран ответ панели: {error}")))?;
    // Объявляем переменную data .
    let data = value.get("data").unwrap_or(&value);

    // Панель может назвать поле `token` или `access_token`.
    // Объявляем переменную token .
    let token = data
        // Выполняем операцию: .get("token").
        .get("token")
        // Выполняем операцию: .or_else(|| data.get("access_token")).
        .or_else(|| data.get("access_token"))
        // Выполняем операцию: .or_else(|| value.get("token")).
        .or_else(|| value.get("token"))
        // Выполняем операцию: .and_then(|v| v.as_str()).
        .and_then(|v| v.as_str())
        // Выполняем операцию: .filter(|v| !v.is_empty()).
        .filter(|v| !v.is_empty())
        // Продолжаем выражение.
        .ok_or_else(|| AppError::custom("Панель не выдала токен аккаунта"))?;

    // Выполняем операцию: Ok(token.to_string()).
    Ok(token.to_string())
    // Закрываем блок.
}

/// `id` сервиса сброса трафика.
// Объявляем функцию parse_service_id.
fn parse_service_id(body: &str) -> AppResult<String> {
    // Объявляем переменную value .
    let value: serde_json::Value = serde_json::from_str(body)
        // Выполняем операцию: .map_err(|error| AppError::custom(format!("Не разобран ответ панели: {error}")))?;.
        .map_err(|error| AppError::custom(format!("Не разобран ответ панели: {error}")))?;
    // Объявляем переменную service .
    let service = value.get("data").unwrap_or(&value);

    // Перебираем ключи id/service_id.
    let id = service
        // Выполняем операцию: .get("id").
        .get("id")
        // Выполняем операцию: .or_else(|| service.get("service_id")).
        .or_else(|| service.get("service_id"))
        // Продолжаем выражение.
        .ok_or_else(|| AppError::custom("Панель не прислала id сервиса сброса трафика"))?;

    // `id` может быть строкой или числом.
    let id = if id.is_string() {
        // Выполняем операцию: id.as_str().unwrap_or_default().to_string().
        id.as_str().unwrap_or_default().to_string()
    // Закрываем блок.
    } else {
        // Выполняем операцию: id.to_string().
        id.to_string()
        // Закрываем блок.
    };

    // Проверяем условие: id.is_empty() {.
    if id.is_empty() {
        // Возвращаем результат из функции.
        return Err(AppError::custom(
            // Выполняем операцию: "Панель не прислала id сервиса сброса трафика".
            "Панель не прислала id сервиса сброса трафика",
            // Закрываем выражение или список аргументов.
        ));
        // Закрываем блок.
    }
    // Выполняем операцию: Ok(id).
    Ok(id)
    // Закрываем блок.
}

/// `payment_url`/`url` ответа create-service.
// Объявляем функцию parse_service_payment_body.
fn parse_service_payment_body(body: &str) -> AppResult<CreatedOrder> {
    // Объявляем переменную value .
    let value: serde_json::Value = serde_json::from_str(body)
        // Выполняем операцию: .map_err(|error| AppError::custom(format!("Не разобран ответ панели: {error}")))?;.
        .map_err(|error| AppError::custom(format!("Не разобран ответ панели: {error}")))?;
    // Объявляем переменную data .
    let data = value.get("data").unwrap_or(&value);

    // Объявляем переменную payment_url .
    let payment_url = data
        // Выполняем операцию: .get("payment_url").
        .get("payment_url")
        // Выполняем операцию: .or_else(|| data.get("url")).
        .or_else(|| data.get("url"))
        // Выполняем операцию: .and_then(|v| v.as_str()).
        .and_then(|v| v.as_str())
        // Выполняем операцию: .filter(|v| !v.is_empty()).
        .filter(|v| !v.is_empty())
        // Продолжаем выражение.
        .ok_or_else(|| AppError::custom("Панель не прислала ссылку оплаты"))?;

    // Объявляем переменную guid .
    let guid = data
        // Выполняем операцию: .get("guid").
        .get("guid")
        // Выполняем операцию: .and_then(|v| v.as_str()).
        .and_then(|v| v.as_str())
        // Выполняем операцию: .unwrap_or_default().
        .unwrap_or_default()
        // Выполняем операцию: .to_string();.
        .to_string();

    // Объявляем переменную amount .
    let amount = data
        // Выполняем операцию: .get("amount").
        .get("amount")
        // Выполняем операцию: .and_then(|v| v.as_u64()).
        .and_then(|v| v.as_u64())
        // Выполняем операцию: .and_then(|v| u32::try_from(v).ok());.
        .and_then(|v| u32::try_from(v).ok());

    // Выполняем операцию: Ok(CreatedOrder {.
    Ok(CreatedOrder {
        // Выполняем операцию: url: payment_url.to_string(),.
        url: payment_url.to_string(),
        // Передаём поле guid в объект.
        guid,
        // Передаём поле amount в объект.
        amount,
        // Закрываем блок.
    })
    // Закрываем блок.
}

/// Создаёт заказ и отдаёт свежую ссылку оплаты.
// Применяем атрибут к следующему объявлению.
#[tauri::command]
// Выполняем операцию: pub async fn create_payment_order_command(.
pub async fn create_payment_order_command(
    // Выполняем операцию: plan: String,.
    plan: String,
    // Выполняем операцию: devices: u32,.
    devices: u32,
    // Выполняем операцию: email: String,.
    email: String,
    // Закрываем выражение или коллекцию.
) -> AppResult<CreatedOrder> {
    // Выполняем операцию: create_payment_order(&plan, devices, &email).await.
    create_payment_order(&plan, devices, &email).await
    // Закрываем блок.
}

/// Кнопка «Сбросить трафик»: создаёт оплату сервиса и отдаёт ссылку.
// Применяем атрибут к следующему объявлению.
#[tauri::command]
// Выполняем операцию: pub async fn create_traffic_reset_order_command(.
pub async fn create_traffic_reset_order_command() -> AppResult<CreatedOrder> {
    // Выполняем операцию: create_traffic_reset_order().await.
    create_traffic_reset_order().await
    // Закрываем блок.
}

// Применяем атрибут к следующему объявлению.
#[cfg(test)]
// Применяем атрибут к следующему объявлению.
#[path = "payment_orders_tests.rs"]
// Выполняем операцию: mod tests;.
mod tests;
