// Подключаем модули: std::net::SocketAddr;.
use std::net::SocketAddr;
// Подключаем модули: std::time::{Duration, Instant};.
use std::time::{Duration, Instant};

// Подключаем модули: serde::{Deserialize, Serialize};.
use serde::{Deserialize, Serialize};
// Подключаем модули: tauri::State;.
use tauri::State;
// Подключаем модули: tokio::io::{AsyncReadExt, AsyncWriteExt};.
use tokio::io::{AsyncReadExt, AsyncWriteExt};
// Подключаем модули: tokio::net::TcpStream;.
use tokio::net::TcpStream;

// Подключаем модули: crate::commands::vpn_core::XrayRuntime;.
use crate::commands::vpn_core::XrayRuntime;
// Подключаем модули: crate::commands::vpn_xray::DEFAULT_HTTP_PORT;.
use crate::commands::vpn_xray::DEFAULT_HTTP_PORT;
// Подключаем модули: crate::error::{AppError, AppResult};.
use crate::error::{AppError, AppResult};
// Подключаем модули: crate::security::url_validator::{is_public_ip, normaliz.
use crate::security::url_validator::{is_public_ip, normalize_public_host};

// Объявляем константу PING_TIMEOUT.
const PING_TIMEOUT: Duration = Duration::from_millis(3000);
// Объявляем константу PING_PORT.
const PING_PORT: u16 = 443;
// Объявляем константу HTTP_TIMEOUT.
const HTTP_TIMEOUT: Duration = Duration::from_secs(5);
// Объявляем константу MAX_PING_HOSTS.
const MAX_PING_HOSTS: usize = 32;

// Объявляем константу PROVIDER_PRIMARY.
const PROVIDER_PRIMARY: &str = "https://ipwho.is/";
// Объявляем константу PROVIDER_SECONDARY.
const PROVIDER_SECONDARY: &str = "https://freeipapi.com/api/json";
// Объявляем константу PROVIDER_FALLBACK.
const PROVIDER_FALLBACK: &str = "https://ipapi.co/json/";

// Применяем атрибут к следующему объявлению.
#[derive(Debug, Clone, Serialize)]
// Применяем атрибут к следующему объявлению.
#[serde(rename_all = "camelCase")]
// Объявляем структуру PingResult.
pub struct PingResult {
    // Выполняем операцию: pub host: String,.
    pub host: String,
    // Выполняем операцию: pub latency_ms: Option<u64>,.
    pub latency_ms: Option<u64>,
    // Выполняем операцию: pub success: bool,.
    pub success: bool,
    // Закрываем блок.
}

// Применяем атрибут к следующему объявлению.
#[derive(Debug, Clone, Serialize)]
// Применяем атрибут к следующему объявлению.
#[serde(rename_all = "camelCase")]
// Объявляем структуру NetworkInfo.
pub struct NetworkInfo {
    // Выполняем операцию: pub ip: String,.
    pub ip: String,
    // Выполняем операцию: pub country: String,.
    pub country: String,
    // Выполняем операцию: pub country_code: String,.
    pub country_code: String,
    // Выполняем операцию: pub city: String,.
    pub city: String,
    // Выполняем операцию: pub isp: String,.
    pub isp: String,
    // Координаты из ответа провайдера: точка на карте главного экрана.
    // Выполняем операцию: pub lat: Option<f64>,.
    pub lat: Option<f64>,
    // Выполняем операцию: pub lon: Option<f64>,.
    pub lon: Option<f64>,
    // Закрываем блок.
}

// Применяем атрибут к следующему объявлению.
#[derive(Debug, Deserialize)]
// Объявляем структуру PrimaryPayload.
struct PrimaryPayload {
    // Выполняем операцию: success: bool,.
    success: bool,
    // Выполняем операцию: ip: Option<String>,.
    ip: Option<String>,
    // Выполняем операцию: country: Option<String>,.
    country: Option<String>,
    // Выполняем операцию: country_code: Option<String>,.
    country_code: Option<String>,
    // Выполняем операцию: city: Option<String>,.
    city: Option<String>,
    // ipwho.is отдаёт latitude/longitude числами.
    // Выполняем операцию: latitude: Option<f64>,.
    latitude: Option<f64>,
    // Выполняем операцию: longitude: Option<f64>,.
    longitude: Option<f64>,
    // Применяем атрибут к следующему объявлению.
    #[serde(default)]
    // Выполняем операцию: connection: Option<ConnectionPayload>,.
    connection: Option<ConnectionPayload>,
    // Закрываем блок.
}

// Применяем атрибут к следующему объявлению.
#[derive(Debug, Deserialize)]
// Объявляем структуру ConnectionPayload.
struct ConnectionPayload {
    // Выполняем операцию: isp: Option<String>,.
    isp: Option<String>,
    // Закрываем блок.
}

// Применяем атрибут к следующему объявлению.
#[derive(Debug, Deserialize)]
// Объявляем структуру SecondaryPayload.
struct SecondaryPayload {
    // Применяем атрибут к следующему объявлению.
    #[serde(rename = "ipAddress")]
    // Выполняем операцию: ip_address: Option<String>,.
    ip_address: Option<String>,
    // Применяем атрибут к следующему объявлению.
    #[serde(rename = "countryName")]
    // Выполняем операцию: country_name: Option<String>,.
    country_name: Option<String>,
    // Применяем атрибут к следующему объявлению.
    #[serde(rename = "countryCode")]
    // Выполняем операцию: country_code: Option<String>,.
    country_code: Option<String>,
    // Применяем атрибут к следующему объявлению.
    #[serde(rename = "cityName")]
    // Выполняем операцию: city_name: Option<String>,.
    city_name: Option<String>,
    // Применяем атрибут к следующему объявлению.
    #[serde(default, rename = "asnOrganization")]
    // Выполняем операцию: asn_organization: Option<String>,.
    asn_organization: Option<String>,
    // freeipapi отдаёт latitude/longitude.
    // Выполняем операцию: latitude: Option<f64>,.
    latitude: Option<f64>,
    // Выполняем операцию: longitude: Option<f64>,.
    longitude: Option<f64>,
    // Закрываем блок.
}

// Применяем атрибут к следующему объявлению.
#[derive(Debug, Deserialize)]
// Объявляем структуру FallbackPayload.
struct FallbackPayload {
    // Выполняем операцию: ip: Option<String>,.
    ip: Option<String>,
    // Выполняем операцию: country_name: Option<String>,.
    country_name: Option<String>,
    // Выполняем операцию: country_code: Option<String>,.
    country_code: Option<String>,
    // Выполняем операцию: city: Option<String>,.
    city: Option<String>,
    // Выполняем операцию: org: Option<String>,.
    org: Option<String>,
    // ipapi.co отдаёт lat/lon.
    // Выполняем операцию: lat: Option<f64>,.
    lat: Option<f64>,
    // Выполняем операцию: lon: Option<f64>,.
    lon: Option<f64>,
    // Закрываем блок.
}

// Прямой замер без прокси нужен только тестам.
#[cfg(test)]
// Объявляем функцию measure.
pub async fn measure(host: &str) -> PingResult {
    // Выполняем операцию: measure_with_proxy(host, None).await.
    measure_with_proxy(host, None).await
    // Закрываем блок.
}

/// Выбирает адреса для прямого замера.
///
/// Публичные адреса предпочтительны: служебные и локальные диапазоны
/// остаются запасным вариантом только когда публичных нет вовсе.
/// Внешние туннели (sing-box/clash с fake-ip DNS) отдают адреса из
/// 198.18.0.0/15 — соединение с ними всё равно идёт через системный
/// стек, и отказываться от замера из-за этого нельзя: иначе пинг
/// навсегда показывает недоступность при рабочем TUN.
// Объявляем функцию select_preferred_addresses.
fn select_preferred_addresses(addresses: &[SocketAddr]) -> Vec<SocketAddr> {
    // Объявляем переменную public .
    let mut public: Vec<SocketAddr> = addresses
        // Выполняем операцию: .iter().
        .iter()
        // Выполняем операцию: .copied().
        .copied()
        // Выполняем операцию: .filter(|address| is_public_ip(address.ip())).
        .filter(|address| is_public_ip(address.ip()))
        // Выполняем операцию: .collect().
        .collect();

    // Проверяем условие: public.is_empty() {.
    if public.is_empty() {
        // Возвращаем результат: addresses.to_vec().
        return addresses.to_vec();
        // Закрываем блок.
    }

    // IPv4 пробуем первым: он есть у большинства хостов.
    // Выполняем операцию: public.sort_by_key(|address| !address.is_ipv4());.
    public.sort_by_key(|address| !address.is_ipv4());

    // Возвращаем результат: public.
    public
    // Закрываем блок.
}

/// Замер доступности сервиса с учётом активного VPN.
///
/// `proxy` — локальный HTTP-прокси Xray (`127.0.0.1:12081`). Через него
/// выполняется HTTP CONNECT до нужного хоста, а уже поверх туннеля —
/// TLS-рукопожатие. Прямой TCP/TLS при включённом VPN не работает:
/// системный трафик уходит в туннель, а замер шёл бы мимо него.
pub async fn measure_with_proxy(host: &str, proxy: Option<&str>) -> PingResult {
    // Объявляем переменную raw .
    let raw = host.trim().to_string();

    // Объявляем переменную Some(target) .
    let Some(target) = normalize_public_host(host) else {
        // Возвращаем результат из функции.
        return PingResult {
            // Выполняем операцию: host: raw,.
            host: raw,
            // Выполняем операцию: latency_ms: None,.
            latency_ms: None,
            // Выполняем операцию: success: false,.
            success: false,
            // Закрываем блок.
        };
        // Закрываем блок.
    };

    // Объявляем переменную proxy .
    let proxy = proxy.map(str::trim).filter(|value| !value.is_empty());

    // Прямой путь резолвит имя до старта замера: DNS-ответ не должен
    // попадать в результат. При работе через прокси имя резолвит Xray,
    // поэтому локальный DNS не нужен и не может «утечь».
    let mut preferred_addresses = Vec::new();

    // Проверяем условие: proxy.is_none() {.
    if proxy.is_none() {
        // Объявляем переменную addresses .
        let addresses = match tokio::net::lookup_host((target.as_str(), PING_PORT)).await {
            // Выполняем операцию: Ok(addresses) => addresses.collect::<Vec<_>>(),.
            Ok(addresses) => addresses.collect::<Vec<_>>(),
            // Выполняем операцию: Err(_) => Vec::new(),.
            Err(_) => Vec::new(),
            // Закрываем блок.
        };

        // Проверяем условие: addresses.is_empty() {.
        if addresses.is_empty() {
            // Возвращаем результат из функции.
            return PingResult {
                // Выполняем операцию: host: raw,.
                host: raw,
                // Выполняем операцию: latency_ms: None,.
                latency_ms: None,
                // Выполняем операцию: success: false,.
                success: false,
                // Закрываем блок.
            };
            // Закрываем блок.
        }

        // Публичные адреса в приоритете; fake-ip туннелей и прочие
        // служебные диапазоны остаются запасным вариантом, чтобы замер
        // не умирал при рабочем внешнем TUN.
        // Выполняем операцию: preferred_addresses = select_preferred_addresses(.
        preferred_addresses = select_preferred_addresses(&addresses);
        // Закрываем блок.
    }

    // Объявляем переменную started .
    let started = Instant::now();
    // Объявляем переменную latency_ms .
    let latency_ms = tokio::time::timeout(PING_TIMEOUT, async {
        // Выбираем вариант по значению.
        let stream = match proxy {
            // Через HTTP-прокси Xray: CONNECT, затем TLS поверх туннеля.
            Some(proxy) => {
                // Объявляем переменную stream .
                let mut stream = TcpStream::connect(proxy).await.ok()?;
                // Выполняем операцию: stream.set_nodelay(true).ok().
                stream.set_nodelay(true).ok();

                // Объявляем переменную authority .
                let authority = format!("{target}:{PING_PORT}");
                // Объявляем переменную request .
                let request = format!(
                    // Выполняем операцию: "CONNECT {authority} HTTP/1.1\r\nHost: {authority}\r\nProxy-Co.
                    "CONNECT {authority} HTTP/1.1\r\nHost: {authority}\r\nProxy-Connection: Keep-Alive\r\n\r\n"
                // Закрываем выражение или список аргументов.
                );
                // Выполняем операцию: stream.write_all(request.as_bytes()).await.ok()?.
                stream.write_all(request.as_bytes()).await.ok()?;
                // Выполняем операцию: stream.flush().await.ok()?.
                stream.flush().await.ok()?;

                // Читаем только заголовки ответа: тело у CONNECT отсутствует.
                // Объявляем переменную head .
                let mut head = Vec::with_capacity(1024);
                // Объявляем переменную chunk .
                let mut chunk = [0u8; 512];
                // Выполняем операцию: loop {.
                loop {
                    // Объявляем переменную read .
                    let read = stream.read(&mut chunk).await.ok()?;
                    // Проверяем условие: read == 0 {.
                    if read == 0 {
                        // Возвращаем результат из функции.
                        return None;
                        // Закрываем блок.
                    }
                    // Выполняем операцию: head.extend_from_slice(&chunk[..read]).
                    head.extend_from_slice(&chunk[..read]);

                    // Проверяем условие: head.windows(4).any(|window| wind.
                    if head.windows(4).any(|window| window == b"\r\n\r\n") {
                        // Выполняем операцию: break;.
                        break;
                        // Закрываем блок.
                    }
                    // Проверяем условие: head.len() > 8192 {.
                    if head.len() > 8192 {
                        // Возвращаем результат из функции.
                        return None;
                        // Закрываем блок.
                    }
                    // Закрываем блок.
                }

                // Объявляем переменную status .
                let status = std::str::from_utf8(&head)
                    // Выполняем операцию: .ok()?.
                    .ok()?
                    // Выполняем операцию: .lines().
                    .lines()
                    // Выполняем операцию: .next()?;.
                    .next()?;
                // Проверяем условие: !(status.starts_with("HTTP/1.1 200").
                if !(status.starts_with("HTTP/1.1 200") || status.starts_with("HTTP/1.0 200")) {
                    // Возвращаем результат из функции.
                    return None;
                    // Закрываем блок.
                }

                // Выполняем операцию: stream.
                stream
                // Закрываем блок.
            }
            // Прямой TCP: DPI или файрвол могут оборвать TLS, поэтому
            // проверяем именно рукопожатие, а не открытие порта.
            None => TcpStream::connect(preferred_addresses.as_slice())
                // Выполняем операцию: .await.
                .await
                // Выполняем операцию: .ok()?.
                .ok()?,
            // Закрываем блок.
        };

        // Объявляем переменную native_tls .
        let native_tls = native_tls::TlsConnector::new().ok()?;
        // Объявляем переменную connector .
        let connector = tokio_native_tls::TlsConnector::from(native_tls);
        // Выполняем операцию: connector.connect(target.as_str(), stream).await.ok()?.
        connector.connect(target.as_str(), stream).await.ok()?;

        // Возвращаем результат из функции.
        Some(started.elapsed().as_millis() as u64)
        // Закрываем выражение или коллекцию.
    })
    // Выполняем операцию: .await.
    .await
    // Выполняем операцию: .ok().
    .ok()
    // Выполняем операцию: .flatten();.
    .flatten();

    // Выполняем операцию: PingResult {.
    PingResult {
        // Выполняем операцию: host: raw,.
        host: raw,
        // Выполняем операцию: latency_ms,.
        latency_ms,
        // Выполняем операцию: success: latency_ms.is_some(),.
        success: latency_ms.is_some(),
        // Закрываем блок.
    }
    // Закрываем блок.
}

// Применяем атрибут к следующему объявлению.
#[tauri::command]
// Выполняем операцию: pub async fn ping_hosts(hosts: Vec<String>) -> Vec<Ping.
pub async fn ping_hosts(
    // Объявляем параметр hosts функции.
    hosts: Vec<String>,
    // Состояние VPN нужно, чтобы замер шёл через туннель, а не мимо него.
    xray: State<'_, XrayRuntime>,
    // Закрываем выражение или список аргументов.
) -> AppResult<Vec<PingResult>> {
    // Объявляем переменную proxy .
    let proxy = if xray.xray.is_running() {
        // Выполняем операцию: Some(format!("127.0.0.1:{DEFAULT_HTTP_PORT}")).
        Some(format!("127.0.0.1:{DEFAULT_HTTP_PORT}"))
    // Закрываем блок.
    } else {
        // Выполняем операцию: None.
        None
        // Закрываем блок.
    };

    // Выполняем операцию: ping_hosts_inner(hosts, proxy).await.
    Ok(ping_hosts_inner(hosts, proxy).await)
    // Закрываем блок.
}

// Объявляем функцию ping_hosts_inner.
pub async fn ping_hosts_inner(
    // Объявляем параметр hosts функции.
    hosts: Vec<String>,
    // Объявляем параметр proxy функции.
    proxy: Option<String>,
    // Закрываем выражение или список аргументов.
) -> Vec<PingResult> {
    // Объявляем переменную set .
    let mut set = tokio::task::JoinSet::new();

    // Перебираем элементы коллекции.
    for host in hosts.iter().take(MAX_PING_HOSTS) {
        // Объявляем переменную target .
        let target = host.clone();
        // Объявляем переменную proxy .
        let proxy = proxy.clone();
        // Выполняем операцию: set.spawn(async move { measure_with_proxy(&targ.
        set.spawn(async move { measure_with_proxy(&target, proxy.as_deref()).await });
        // Закрываем блок.
    }

    // Объявляем переменную results .
    let mut results = Vec::new();

    // Повторяем, пока выполняется условие.
    while let Some(joined) = set.join_next().await {
        // Проверяем условие: let Ok(result) = joined {.
        if let Ok(result) = joined {
            // Выполняем операцию: results.push(result);.
            results.push(result);
            // Закрываем блок.
        }
        // Закрываем блок.
    }

    // Выполняем операцию: results.
    results
    // Закрываем блок.
}

/// Координаты провайдера проверяются по диапазону: точка на карте
/// не должна уезжать за пределы мира из-за битого ответа.
// Объявляем функцию sanitize_coords.
fn sanitize_coords(lat: Option<f64>, lon: Option<f64>) -> (Option<f64>, Option<f64>) {
    // Объявляем переменную good .
    let good = |value: Option<f64>, min: f64, max: f64| {
        // Выполняем операцию: value.filter(|x| x.is_finite() && *x >= min && *x <= max).
        value.filter(|x| x.is_finite() && *x >= min && *x <= max)
    };
    // Выполняем операцию: (good(lat, -90.0, 90.0), good(lon, -180.0, 180.0)).
    (good(lat, -90.0, 90.0), good(lon, -180.0, 180.0))
    // Закрываем блок.
}

// Объявляем функцию from_primary.
fn from_primary(payload: PrimaryPayload) -> Option<NetworkInfo> {
    // Проверяем условие: !payload.success {.
    if !payload.success {
        // Возвращаем результат из функции.
        return None;
        // Закрываем блок.
    }

    // Объявляем переменную ip .
    let ip = payload.ip?;
    // Объявляем переменную isp .
    let isp = payload
        // Выполняем операцию: .connection.
        .connection
        // Выполняем операцию: .and_then(|connection| connection.isp).
        .and_then(|connection| connection.isp)
        // Выполняем операцию: .unwrap_or_default();.
        .unwrap_or_default();

    // Объявляем переменную (lat, lon) .
    let (lat, lon) = sanitize_coords(payload.latitude, payload.longitude);

    // Выполняем операцию: Some(NetworkInfo {.
    Some(NetworkInfo {
        // Выполняем операцию: ip,.
        ip,
        // Выполняем операцию: country: payload.country.unwrap_or_default(),.
        country: payload.country.unwrap_or_default(),
        // Выполняем операцию: country_code: payload.country_code.unwrap_or_default(),.
        country_code: payload.country_code.unwrap_or_default(),
        // Выполняем операцию: city: payload.city.unwrap_or_default(),.
        city: payload.city.unwrap_or_default(),
        // Выполняем операцию: isp,.
        isp,
        // Выполняем операцию: lat,.
        lat,
        // Выполняем операцию: lon,.
        lon,
        // Закрываем блок.
    })
    // Закрываем блок.
}

// Объявляем функцию from_fallback.
fn from_fallback(payload: FallbackPayload) -> Option<NetworkInfo> {
    // Объявляем переменную ip .
    let ip = payload.ip?;

    // Объявляем переменную (lat, lon) .
    let (lat, lon) = sanitize_coords(payload.lat, payload.lon);

    // Выполняем операцию: Some(NetworkInfo {.
    Some(NetworkInfo {
        // Выполняем операцию: ip,.
        ip,
        // Выполняем операцию: country: payload.country_name.unwrap_or_default(),.
        country: payload.country_name.unwrap_or_default(),
        // Выполняем операцию: country_code: payload.country_code.unwrap_or_default(),.
        country_code: payload.country_code.unwrap_or_default(),
        // Выполняем операцию: city: payload.city.unwrap_or_default(),.
        city: payload.city.unwrap_or_default(),
        // Выполняем операцию: isp: payload.org.unwrap_or_default(),.
        isp: payload.org.unwrap_or_default(),
        // Выполняем операцию: lat,.
        lat,
        // Выполняем операцию: lon,.
        lon,
        // Закрываем блок.
    })
    // Закрываем блок.
}

// Объявляем функцию parse_primary.
pub fn parse_primary(raw: &str) -> Option<NetworkInfo> {
    // Выполняем операцию: from_primary(serde_json::from_str(raw).ok()?).
    from_primary(serde_json::from_str(raw).ok()?)
    // Закрываем блок.
}

// Объявляем функцию parse_secondary.
pub fn parse_secondary(raw: &str) -> Option<NetworkInfo> {
    // Объявляем переменную payload.
    let payload: SecondaryPayload = serde_json::from_str(raw).ok()?;
    // Объявляем переменную ip .
    let ip = payload.ip_address?;

    // Объявляем переменную (lat, lon) .
    let (lat, lon) = sanitize_coords(payload.latitude, payload.longitude);

    // Выполняем операцию: Some(NetworkInfo {.
    Some(NetworkInfo {
        // Выполняем операцию: ip,.
        ip,
        // Выполняем операцию: country: payload.country_name.unwrap_or_default(),.
        country: payload.country_name.unwrap_or_default(),
        // Выполняем операцию: country_code: payload.country_code.unwrap_or_default(),.
        country_code: payload.country_code.unwrap_or_default(),
        // Выполняем операцию: city: payload.city_name.unwrap_or_default(),.
        city: payload.city_name.unwrap_or_default(),
        // Выполняем операцию: isp: payload.asn_organization.unwrap_or_default(),.
        isp: payload.asn_organization.unwrap_or_default(),
        // Выполняем операцию: lat,.
        lat,
        // Выполняем операцию: lon,.
        lon,
        // Закрываем блок.
    })
    // Закрываем блок.
}

// Объявляем функцию parse_fallback.
pub fn parse_fallback(raw: &str) -> Option<NetworkInfo> {
    // Выполняем операцию: from_fallback(serde_json::from_str(raw).ok()?).
    from_fallback(serde_json::from_str(raw).ok()?)
    // Закрываем блок.
}

// Объявляем функцию client.
///
/// `proxy` — локальный HTTP-прокси Xray. Когда VPN включён, запрос
/// должен идти через него, иначе строка подключения показывает
/// домашний IP, хотя весь трафик уже уходит через туннель.
fn client(proxy: Option<&str>) -> AppResult<reqwest::Client> {
    // Объявляем переменную builder .
    let mut builder = reqwest::Client::builder()
        // Выполняем операцию: .timeout(HTTP_TIMEOUT).
        .timeout(HTTP_TIMEOUT)
        // Выполняем операцию: .user_agent("ZapretManager/0.1").
        .user_agent("ZapretManager/0.1");

    // Выбираем вариант по значению.
    match proxy {
        // Выполняем операцию: Some(proxy) => {.
        Some(proxy) => {
            // Выполняем операцию: builder = builder.proxy(reqwest::Proxy::all(proxy).
            builder = builder.proxy(
                // Выполняем операцию: reqwest::Proxy::all(proxy).
                reqwest::Proxy::all(proxy)
                    // Выполняем операцию: .map_err(|error| AppError::custom(format!.
                    .map_err(|error| {
                        // Выполняем операцию: AppError::custom(format!("Не удалось настроить прокси: {error}.
                        AppError::custom(format!("Не удалось настроить прокси: {error}"))
                        // Закрываем блок.
                    })?,
                // Закрываем выражение или коллекцию.
            );
            // Закрываем блок.
        }
        // Выполняем операцию: None => {.
        None => {
            // Без прокси: прямой запрос не должен случайно уйти
            // через системный прокси, который остался от VPN.
            // Выполняем операцию: builder = builder.no_proxy();.
            builder = builder.no_proxy();
            // Закрываем блок.
        } // Закрываем блок.
          // Закрываем блок.
    }

    // Выполняем операцию: builder.
    builder
        // Выполняем операцию: .build().
        .build()
        // Выполняем операцию: .map_err(|error| AppError::custom(format!("Не удалось с.
        .map_err(|error| AppError::custom(format!("Не удалось создать HTTP-клиент: {error}")))
    // Закрываем блок.
}

// Объявляем функцию fetch_network_info_with.
async fn fetch_network_info_with(http: &reqwest::Client) -> AppResult<NetworkInfo> {
    // Объявляем переменную failures.
    let mut failures: Vec<String> = Vec::new();

    // Перебираем элементы коллекции.
    for (url, parser) in [
        // Выполняем операцию: (.
        (
            // Выполняем операцию: PROVIDER_PRIMARY,.
            PROVIDER_PRIMARY,
            // Выполняем операцию: parse_primary as fn(&str) -> Option<NetworkInfo>,.
            parse_primary as fn(&str) -> Option<NetworkInfo>,
            // Закрываем выражение или коллекцию.
        ),
        // Выполняем операцию: (PROVIDER_SECONDARY, parse_secondary),.
        (PROVIDER_SECONDARY, parse_secondary),
        // Выполняем операцию: (PROVIDER_FALLBACK, parse_fallback),.
        (PROVIDER_FALLBACK, parse_fallback),
        // Выполняем операцию: ] {.
    ] {
        // Выбираем вариант по значению.
        match http.get(url).send().await {
            // Выполняем операцию: Ok(response) => match response.text().await {.
            Ok(response) => match response.text().await {
                // Выполняем операцию: Ok(body) => {.
                Ok(body) => {
                    // Проверяем условие: let Some(info) = parser(&body) {.
                    if let Some(info) = parser(&body) {
                        // Возвращаем результат из функции.
                        return Ok(info);
                        // Закрываем блок.
                    }

                    // Выполняем операцию: failures.push(format!("{url}: неожиданный формат ответа.
                    failures.push(format!("{url}: неожиданный формат ответа"));
                    // Закрываем блок.
                }
                // Выполняем операцию: Err(error) => failures.push(format!("{url}: пустой отве.
                Err(error) => failures.push(format!("{url}: пустой ответ ({error})")),
                // Закрываем блок.
            },
            // Выполняем операцию: Err(error) => failures.push(format!("{url}: {error}")),.
            Err(error) => failures.push(format!("{url}: {error}")),
            // Закрываем блок.
        }
        // Закрываем блок.
    }

    // Выполняем операцию: Err(AppError::custom(format!(.
    Err(AppError::custom(format!(
        // Выполняем операцию: "Не удалось определить данные о подключении: {}",.
        "Не удалось определить данные о подключении: {}",
        // Выполняем операцию: failures.join("; ").
        failures.join("; ") // Закрываем выражение или коллекцию.
                            // Закрываем выражение или список аргументов.
    )))
    // Закрываем блок.
}

// Применяем атрибут к следующему объявлению.
#[tauri::command]
// Выполняем операцию: pub async fn fetch_network_info() -> AppResult<NetworkI.
pub async fn fetch_network_info(xray: State<'_, XrayRuntime>) -> AppResult<NetworkInfo> {
    // Сначала пробуем туннель: при включённом VPN именно его IP
    // должен видеть пользователь. Если ядро не запущено или прокси
    // ещё не готов, молча переходим к прямому запросу.
    // Проверяем условие: xray.xray.is_running() {.
    if xray.xray.is_running() {
        // Объявляем переменную proxy .
        let proxy = format!("http://127.0.0.1:{DEFAULT_HTTP_PORT}");

        // Проверяем условие: let Ok(http) = client(Some(&proxy)) {.
        if let Ok(http) = client(Some(&proxy)) {
            // Проверяем условие: let Ok(info) = fetch_network_info_with(&http).await {.
            if let Ok(info) = fetch_network_info_with(&http).await {
                // Возвращаем результат из функции.
                return Ok(info);
                // Закрываем блок.
            }
            // Закрываем блок.
        }
        // Закрываем блок.
    }

    // Выполняем операцию: fetch_network_info_with(&client(None)?).await.
    fetch_network_info_with(&client(None)?).await
    // Закрываем блок.
}

/// Прямой запрос без учёта VPN-прокси.
///
/// Нужен там, где состояние ядра Xray недоступно (например, замер
/// рейтинга стратегий): там важен стабильный ключ сети, а не адрес
/// выхода туннеля.
// Объявляем функцию fetch_network_info_direct.
pub async fn fetch_network_info_direct() -> AppResult<NetworkInfo> {
    // Выполняем операцию: fetch_network_info_with(&client(None)?).await.
    fetch_network_info_with(&client(None)?).await
    // Закрываем блок.
}

// Применяем атрибут к следующему объявлению.
#[derive(Debug, Clone, Serialize)]
// Применяем атрибут к следующему объявлению.
#[serde(rename_all = "camelCase")]
// Объявляем структуру SiteProbe.
pub struct SiteProbe {
    // Выполняем операцию: pub name: String,.
    pub name: String,
    // Выполняем операцию: pub ok: bool,.
    pub ok: bool,
    // Выполняем операцию: pub status: Option<u16>,.
    pub status: Option<u16>,
    // Выполняем операцию: pub latency_ms: u64,.
    pub latency_ms: u64,
    // Закрываем блок.
}

/// Проверяет доступность ключевых сервисов через текущий обход.
///
/// TCP-соединение до YouTube открывается даже при блокировке, поэтому
/// проверяется полный HTTPS-ответ, а не просто порт.
// Объявляем функцию probe_sites_inner.
pub async fn probe_sites_inner() -> Vec<SiteProbe> {
    // Объявляем переменную Ok(http) .
    let Ok(http) = reqwest::Client::builder()
        // Короткий таймаут: автоподбор не должен зависать.
        // Выполняем операцию: .timeout(Duration::from_secs(6)).
        .timeout(Duration::from_secs(6))
        // Прямой запрос: остаточный системный прокси после VPN
        // не должен уводить пробы в мёртвый туннель.
        // Выполняем операцию: .no_proxy().
        .no_proxy()
        // Выполняем операцию: .build().
        .build()
    // Выполняем операцию: else {.
    else {
        // Возвращаем результат из функции.
        return Vec::new();
        // Закрываем блок.
    };

    // Проверки идут параллельно: три последовательных таймаута
    // затягивали автоподбор на каждой стратегии.
    let (youtube, discord, google) = tokio::join!(
        // Выполняем операцию: probe_one(&http, "youtube", "https://www.youtube.com/").
        probe_one(&http, "youtube", "https://www.youtube.com/"),
        // Выполняем операцию: probe_one(&http, "discord", "https://discord.com/").
        probe_one(&http, "discord", "https://discord.com/"),
        // Выполняем операцию: probe_one(&http, "google", "https://www.google.com/generate_20.
        probe_one(&http, "google", "https://www.google.com/generate_204"),
        // Закрываем выражение или список аргументов.
    );

    // Выполняем операцию: vec![youtube, discord, google].
    vec![youtube, discord, google]
    // Закрываем блок.
}

// Объявляем функцию probe_one.
async fn probe_one(http: &reqwest::Client, name: &str, url: &str) -> SiteProbe {
    // Объявляем переменную started .
    let started = Instant::now();
    // Объявляем переменную response .
    let response = http
        // Выполняем операцию: .get(url).
        .get(url)
        // Выполняем операцию: .send().
        .send()
        // Выполняем операцию: .await;.
        .await;
    // Объявляем переменную latency .
    let latency = started.elapsed().as_millis() as u64;

    // Выбираем вариант по значению.
    match response {
        // Любой HTTP-ответ означает, что канал до сервиса работает.
        // Выполняем операцию: Ok(response) => SiteProbe {.
        Ok(response) => SiteProbe {
            // Выполняем операцию: name: name.to_string(),.
            name: name.to_string(),
            // Выполняем операцию: ok: true,.
            ok: true,
            // Выполняем операцию: status: Some(response.status().as_u16()),.
            status: Some(response.status().as_u16()),
            // Выполняем операцию: latency_ms: latency,.
            latency_ms: latency,
            // Закрываем блок.
        },
        // Выполняем операцию: Err(_) => SiteProbe {.
        Err(_) => SiteProbe {
            // Выполняем операцию: name: name.to_string(),.
            name: name.to_string(),
            // Выполняем операцию: ok: false,.
            ok: false,
            // Выполняем операцию: status: None,.
            status: None,
            // Выполняем операцию: latency_ms: latency,.
            latency_ms: latency,
            // Закрываем блок.
        },
        // Закрываем блок.
    }
    // Закрываем блок.
}

// Применяем атрибут к следующему объявлению.
#[cfg(test)]
// Применяем атрибут к следующему объявлению.
#[path = "network_tests.rs"]
// Выполняем операцию: mod tests;.
mod tests;
