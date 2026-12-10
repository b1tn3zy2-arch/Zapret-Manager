// Подключаем модули: super::*;.
use super::*;

// Применяем атрибут к следующему объявлению.
#[test]
// Объявляем функцию test_valid_ranges.
fn test_valid_ranges() {
    // Одиночный порт и диапазон.
    // Выполняем операцию: assert!(is_valid_range("443"));.
    assert!(is_valid_range("443"));
    // Выполняем операцию: assert!(is_valid_range("1024-65535"));.
    assert!(is_valid_range("1024-65535"));
    // Несколько элементов через запятую.
    // Выполняем операцию: assert!(is_valid_range("80,443,8000-8100"));.
    assert!(is_valid_range("80,443,8000-8100"));
    // Пробелы вокруг значений допустимы.
    // Выполняем операцию: assert!(is_valid_range(" 80 , 443 "));.
    assert!(is_valid_range(" 80 , 443 "));
    // Закрываем блок.
}

// Применяем атрибут к следующему объявлению.
#[test]
// Объявляем функцию test_invalid_ranges.
fn test_invalid_ranges() {
    // Пустое значение.
    // Выполняем операцию: assert!(!is_valid_range(""));.
    assert!(!is_valid_range(""));
    // Ноль не является портом.
    // Выполняем операцию: assert!(!is_valid_range("0"));.
    assert!(!is_valid_range("0"));
    // Конец меньше начала.
    // Выполняем операцию: assert!(!is_valid_range("500-100"));.
    assert!(!is_valid_range("500-100"));
    // Порт больше 65535.
    // Выполняем операцию: assert!(!is_valid_range("70000"));.
    assert!(!is_valid_range("70000"));
    // Мусор вместо числа.
    // Выполняем операцию: assert!(!is_valid_range("abc"));.
    assert!(!is_valid_range("abc"));
    // Закрываем блок.
}

// Применяем атрибут к следующему объявлению.
#[test]
// Объявляем функцию test_parse_value_is_case_and_space_tolerant.
fn test_parse_value_is_case_and_space_tolerant() {
    // Выполняем операцию: assert_eq!(parse_value(" Mode = tcp \r\n", "mode").as_deref(), Some("tcp"));.
    assert_eq!(
        // Выполняем операцию: parse_value(" Mode = tcp \r\n", "mode").as_deref().
        parse_value(" Mode = tcp \r\n", "mode").as_deref(),
        // Ветка match: Some("tcp").
        Some("tcp") // Закрываем выражение или список аргументов.
                    // Закрываем выражение или список аргументов.
    );
    // Выполняем операцию: assert_eq!(parse_value("mode=tcp", "udp"), None);.
    assert_eq!(parse_value("mode=tcp", "udp"), None);
    // Закрываем блок.
}
