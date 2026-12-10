// Подключаем модули: super::*;.
use super::*;

// Применяем атрибут к следующему объявлению.
#[test]
// Объявляем функцию test_parse_primary_success.
fn test_parse_primary_success() {
    // Объявляем переменную raw .
    let raw = r#"{
        "success": true,
        "ip": "185.13.45.67",
        "country": "Нидерланды",
        "country_code": "NL",
        "city": "Амстердам",
        "connection": { "isp": "Example B.V." }
    }"#;

    // Объявляем переменную info .
    let info = parse_primary(raw).expect("должен распарситься");

    // Выполняем операцию: assert_eq!(info.ip, "185.13.45.67");.
    assert_eq!(info.ip, "185.13.45.67");
    // Выполняем операцию: assert_eq!(info.country_code, "NL");.
    assert_eq!(info.country_code, "NL");
    // Выполняем операцию: assert_eq!(info.city, "Амстердам");.
    assert_eq!(info.city, "Амстердам");
    // Выполняем операцию: assert_eq!(info.isp, "Example B.V.");.
    assert_eq!(info.isp, "Example B.V.");
    // Закрываем блок.
}

// Применяем атрибут к следующему объявлению.
#[test]
// Объявляем функцию test_parse_primary_rejects_failed_flag.
fn test_parse_primary_rejects_failed_flag() {
    // Объявляем переменную raw .
    let raw = r#"{"success": false, "message": "Rate limited"}"#;

    // Выполняем операцию: assert!(parse_primary(raw).is_none());.
    assert!(parse_primary(raw).is_none());
    // Закрываем блок.
}

// Применяем атрибут к следующему объявлению.
#[test]
// Объявляем функцию test_parse_primary_tolerates_missing_isp.
fn test_parse_primary_tolerates_missing_isp() {
    // Объявляем переменную raw .
    let raw = r#"{"success": true, "ip": "1.2.3.4", "country_code": "DE"}"#;

    // Объявляем переменную info .
    let info = parse_primary(raw).expect("должен распарситься");

    // Выполняем операцию: assert_eq!(info.isp, "");.
    assert_eq!(info.isp, "");
    // Выполняем операцию: assert_eq!(info.country, "");.
    assert_eq!(info.country, "");
    // Закрываем блок.
}

// Применяем атрибут к следующему объявлению.
#[test]
// Объявляем функцию test_parse_primary_rejects_garbage.
fn test_parse_primary_rejects_garbage() {
    // Выполняем операцию: assert!(parse_primary("не json").is_none());.
    assert!(parse_primary("не json").is_none());
    // Закрываем блок.
}

// Применяем атрибут к следующему объявлению.
#[test]
// Объявляем функцию test_parse_fallback_maps_field_names.
fn test_parse_fallback_maps_field_names() {
    // Объявляем переменную raw .
    let raw = r#"{
        "ip": "203.0.113.9",
        "country_name": "Германия",
        "country_code": "DE",
        "city": "Берлин",
        "org": "AS64496 Example"
    }"#;

    // Объявляем переменную info .
    let info = parse_fallback(raw).expect("должен распарситься");

    // Выполняем операцию: assert_eq!(info.ip, "203.0.113.9");.
    assert_eq!(info.ip, "203.0.113.9");
    // Выполняем операцию: assert_eq!(info.country, "Германия");.
    assert_eq!(info.country, "Германия");
    // Выполняем операцию: assert_eq!(info.country_code, "DE");.
    assert_eq!(info.country_code, "DE");
    // Выполняем операцию: assert_eq!(info.isp, "AS64496 Example");.
    assert_eq!(info.isp, "AS64496 Example");
    // Закрываем блок.
}

// Применяем атрибут к следующему объявлению.
#[test]
// Объявляем функцию test_parse_fallback_rejects_missing_ip.
fn test_parse_fallback_rejects_missing_ip() {
    // Выполняем операцию: assert!(parse_fallback(r#"{"country_code":"NL"}"#).is_n.
    assert!(parse_fallback(r#"{"country_code":"NL"}"#).is_none());
    // Закрываем блок.
}

// Применяем атрибут к следующему объявлению.
#[test]
// Объявляем функцию test_parse_secondary_maps_field_names.
fn test_parse_secondary_maps_field_names() {
    // Объявляем переменную raw .
    let raw = r#"{
        "ipVersion": 4,
        "ipAddress": "79.139.162.72",
        "countryName": "Russia",
        "countryCode": "RU",
        "cityName": "Moscow",
        "asnOrganization": "PJSC Mgts"
    }"#;

    // Объявляем переменную info .
    let info = parse_secondary(raw).expect("должен распарситься");

    // Выполняем операцию: assert_eq!(info.ip, "79.139.162.72");.
    assert_eq!(info.ip, "79.139.162.72");
    // Выполняем операцию: assert_eq!(info.country, "Russia");.
    assert_eq!(info.country, "Russia");
    // Выполняем операцию: assert_eq!(info.country_code, "RU");.
    assert_eq!(info.country_code, "RU");
    // Выполняем операцию: assert_eq!(info.city, "Moscow");.
    assert_eq!(info.city, "Moscow");
    // Выполняем операцию: assert_eq!(info.isp, "PJSC Mgts");.
    assert_eq!(info.isp, "PJSC Mgts");
    // Закрываем блок.
}

// Применяем атрибут к следующему объявлению.
#[test]
// Объявляем функцию test_parse_secondary_rejects_missing_ip.
fn test_parse_secondary_rejects_missing_ip() {
    // Выполняем операцию: assert!(parse_secondary(r#"{"countryCode":"RU"}"#).is_n.
    assert!(parse_secondary(r#"{"countryCode":"RU"}"#).is_none());
    // Закрываем блок.
}

// Применяем атрибут к следующему объявлению.
#[tokio::test]
// Объявляем функцию test_measure_reports_failure_for_unreachable.
async fn test_measure_reports_failure_for_unreachable() {
    // Объявляем переменную result .
    let result = measure("127.0.0.1:1").await;

    // Выполняем операцию: assert_eq!(result.host, "127.0.0.1:1");.
    assert_eq!(result.host, "127.0.0.1:1");
    // Выполняем операцию: assert!(!result.success);.
    assert!(!result.success);
    // Выполняем операцию: assert!(result.latency_ms.is_none());.
    assert!(result.latency_ms.is_none());
    // Закрываем блок.
}

// Применяем атрибут к следующему объявлению.
#[tokio::test]
// Объявляем функцию test_measure_with_proxy_reports_failure_for_unreachable_proxy.
async fn test_measure_with_proxy_reports_failure_for_unreachable_proxy() {
    // Объявляем переменную result .
    let result = measure_with_proxy("discord.com", Some("127.0.0.1:1")).await;

    // Выполняем операцию: assert_eq!(result.host, "discord.com");.
    assert_eq!(result.host, "discord.com");
    // Выполняем операцию: assert!(!result.success);.
    assert!(!result.success);
    // Выполняем операцию: assert!(result.latency_ms.is_none());.
    assert!(result.latency_ms.is_none());
    // Закрываем блок.
}

// Применяем атрибут к следующему объявлению.
#[tokio::test]
// Объявляем функцию test_ping_hosts_returns_one_per_host.
async fn test_ping_hosts_returns_one_per_host() {
    // Объявляем переменную results .
    let results = ping_hosts_inner(
        // Выполняем операцию: vec!["127.0.0.1:1".to_string(), "127.0.0.1:2".to_string()].
        vec!["127.0.0.1:1".to_string(), "127.0.0.1:2".to_string()],
        // Ветка match: None.
        None,
        // Закрываем выражение или список аргументов.
    )
    // Выполняем операцию: .await.
    .await;

    // Выполняем операцию: assert_eq!(results.len(), 2);.
    assert_eq!(results.len(), 2);

    // Перебираем элементы коллекции.
    for result in &results {
        // Выполняем операцию: assert!(!result.success);.
        assert!(!result.success);
        // Закрываем блок.
    }
    // Закрываем блок.
}

// Применяем атрибут к следующему объявлению.
#[tokio::test]
// Объявляем функцию test_ping_hosts_empty_input.
async fn test_ping_hosts_empty_input() {
    // Выполняем операцию: assert!(ping_hosts(Vec::new()).await.is_empty());.
    assert!(ping_hosts_inner(Vec::new(), None).await.is_empty());
    // Закрываем блок.
}

// Применяем атрибут к следующему объявлению.
#[tokio::test]
// Объявляем функцию test_ping_hosts_caps_input.
async fn test_ping_hosts_caps_input() {
    // Объявляем переменную hosts .
    let hosts = (0..MAX_PING_HOSTS + 10)
        // Выполняем операцию: .map(|index| format!("127.0.0.1:{index}")).
        .map(|index| format!("127.0.0.1:{index}"))
        // Выполняем операцию: .collect();.
        .collect();

    // Объявляем переменную results .
    let results = ping_hosts_inner(hosts, None).await;

    // Выполняем операцию: assert_eq!(results.len(), MAX_PING_HOSTS);.
    assert_eq!(results.len(), MAX_PING_HOSTS);
    // Выполняем операцию: assert!(results.iter().all(|result| !result.success));.
    assert!(results.iter().all(|result| !result.success));
    // Закрываем блок.
}

// Применяем атрибут к следующему объявлению.
#[test]
// Объявляем функцию test_select_preferred_addresses_prefers_public.
fn test_select_preferred_addresses_prefers_public() {
    // Объявляем переменную fake .
    let fake: std::net::SocketAddr = "198.19.0.15:443".parse().unwrap();
    // Объявляем переменную public .
    let public: std::net::SocketAddr = "93.184.216.34:443".parse().unwrap();

    // Выполняем операцию: let selected = select_preferred_addresses(&[fake, public]);.
    let selected = select_preferred_addresses(&[fake, public]);

    // Выполняем операцию: assert_eq!(selected, vec![public]);.
    assert_eq!(selected, vec![public]);
    // Закрываем блок.
}

// Применяем атрибут к следующему объявлению.
#[test]
// Объявляем функцию test_select_preferred_addresses_keeps_fake_ip_only.
fn test_select_preferred_addresses_keeps_fake_ip_only() {
    // Внешний TUN с fake-ip DNS отдаёт только служебные адреса:
    // замер обязан пробовать их, а не сдаваться сразу.
    // Объявляем переменную fake .
    let fake: std::net::SocketAddr = "198.19.0.15:443".parse().unwrap();

    // Выполняем операцию: let selected = select_preferred_addresses(&[fake]);.
    let selected = select_preferred_addresses(&[fake]);

    // Выполняем операцию: assert_eq!(selected, vec![fake]);.
    assert_eq!(selected, vec![fake]);
    // Закрываем блок.
}

// Применяем атрибут к следующему объявлению.
#[test]
// Объявляем функцию test_select_preferred_addresses_empty_input.
fn test_select_preferred_addresses_empty_input() {
    // Выполняем операцию: assert!(select_preferred_addresses(&[]).is_empty());.
    assert!(select_preferred_addresses(&[]).is_empty());
    // Закрываем блок.
}

// Применяем атрибут к следующему объявлению.
#[test]
// Объявляем функцию test_select_preferred_addresses_prefers_ipv4.
fn test_select_preferred_addresses_prefers_ipv4() {
    // Объявляем переменную ipv6 .
    let ipv6: std::net::SocketAddr = "[2606:2800:220:1:248:1893:25c8:1946]:443".parse().unwrap();
    // Объявляем переменную ipv4 .
    let ipv4: std::net::SocketAddr = "93.184.216.34:443".parse().unwrap();

    // Выполняем операцию: let selected = select_preferred_addresses(&[ipv6, ipv4]);.
    let selected = select_preferred_addresses(&[ipv6, ipv4]);

    // Выполняем операцию: assert_eq!(selected, vec![ipv4, ipv6]);.
    assert_eq!(selected, vec![ipv4, ipv6]);
    // Закрываем блок.
}

// Применяем атрибут к следующему объявлению.
#[test]
// Объявляем функцию test_ping_result_serializes_camel_case.
fn test_ping_result_serializes_camel_case() {
    // Объявляем переменную json .
    let json = serde_json::to_string(&PingResult {
        // Выполняем операцию: host: "discord.com".to_string(),.
        host: "discord.com".to_string(),
        // Выполняем операцию: latency_ms: Some(42),.
        latency_ms: Some(42),
        // Выполняем операцию: success: true,.
        success: true,
        // Закрываем блок.
    })
    // Выполняем операцию: .expect("сериализуется");.
    .expect("сериализуется");

    // Выполняем операцию: assert!(json.contains("\"latencyMs\":42"));.
    assert!(json.contains("\"latencyMs\":42"));
    // Выполняем операцию: assert!(json.contains("\"host\":\"discord.com\""));.
    assert!(json.contains("\"host\":\"discord.com\""));
    // Закрываем блок.
}

// Применяем атрибут к следующему объявлению.
#[test]
// Объявляем функцию test_network_info_serializes_camel_case.
fn test_network_info_serializes_camel_case() {
    // Объявляем переменную json .
    let json = serde_json::to_string(&NetworkInfo {
        // Выполняем операцию: ip: "1.2.3.4".to_string(),.
        ip: "1.2.3.4".to_string(),
        // Выполняем операцию: country: "NL".to_string(),.
        country: "NL".to_string(),
        // Выполняем операцию: country_code: "NL".to_string(),.
        country_code: "NL".to_string(),
        // Выполняем операцию: city: "Амстердам".to_string(),.
        city: "Амстердам".to_string(),
        // Выполняем операцию: isp: "Example".to_string(),.
        isp: "Example".to_string(),
        // Выполняем операцию: lat: Some(52.37),.
        lat: Some(52.37),
        // Выполняем операцию: lon: Some(4.9),.
        lon: Some(4.9),
        // Закрываем блок.
    })
    // Выполняем операцию: .expect("сериализуется");.
    .expect("сериализуется");

    // Выполняем операцию: assert!(json.contains("\"countryCode\":\"NL\""));.
    assert!(json.contains("\"countryCode\":\"NL\""));
    // Выполняем операцию: assert!(!json.contains("country_code"));.
    assert!(!json.contains("country_code"));
    // Координаты уходят в json числами для точки на карте.
    // Выполняем операцию: assert!(json.contains("\"lat\":52.37"));.
    assert!(json.contains("\"lat\":52.37"));
    // Выполняем операцию: assert!(json.contains("\"lon\":4.9"));.
    assert!(json.contains("\"lon\":4.9"));
    // Закрываем блок.
}

// Применяем атрибут к следующему объявлению.
#[test]
// Объявляем функцию test_parse_primary_keeps_valid_coordinates.
fn test_parse_primary_keeps_valid_coordinates() {
    // Валидные координаты ipwho.is доходят до NetworkInfo.
    // Выполняем операцию: let info = parse_primary(r#"{"success":true,"ip":"1.2.3.4","country":"France","country_code":"FR","city":"Paris","latitude":48.85,"longitude":2.35,"connection":{"isp":"Orange"}}"#).expect("парсится");.
    let info = parse_primary(r#"{"success":true,"ip":"1.2.3.4","country":"France","country_code":"FR","city":"Paris","latitude":48.85,"longitude":2.35,"connection":{"isp":"Orange"}}"#).expect("парсится");
    // Выполняем операцию: assert_eq!(info.lat, Some(48.85));.
    assert_eq!(info.lat, Some(48.85));
    // Выполняем операцию: assert_eq!(info.lon, Some(2.35));.
    assert_eq!(info.lon, Some(2.35));

    // Вне диапазона — отбрасываются, точка на карте не уезжает в космос.
    // Выполняем операцию: let bad = parse_primary(r#"{"success":true,"ip":"1.2.3.4","latitude":999.0,"longitude":-999.0}"#).expect("парсится");.
    let bad =
        parse_primary(r#"{"success":true,"ip":"1.2.3.4","latitude":999.0,"longitude":-999.0}"#)
            .expect("парсится");
    // Выполняем операцию: assert_eq!(bad.lat, None);.
    assert_eq!(bad.lat, None);
    // Выполняем операцию: assert_eq!(bad.lon, None);.
    assert_eq!(bad.lon, None);
    // Закрываем блок.
}
