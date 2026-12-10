// Импортируем зависимости из модуля react.
import { memo } from "react";
// — разделитель логических блоков —

// Импортируем зависимости из модуля @/components/dashboard/ConnectionMap.
import ConnectionMap from "@/components/dashboard/ConnectionMap";
// Импортируем зависимости из модуля @/hooks/useNetworkInfo.
import { useNetworkInfo } from "@/hooks/useNetworkInfo";
// — разделитель логических блоков —

// Карта мира голой картинкой на фоне страницы, без карточки и рамок:
// точка переезжает при смене местоположения.
// Объявляем функцию ConnectionMapCard.
function ConnectionMapCard() {
  // Обрабатываем конструкцию: const { info } = useNetworkInfo().
  const { info } = useNetworkInfo();
  // — разделитель логических блоков —

  // Возвращаем результат: ( <ConnectionMap.
  return (
    // Обрабатываем конструкцию: <ConnectionMap.
    <ConnectionMap
      // Обрабатываем конструкцию: lat.
      lat={info?.lat}
      // Обрабатываем конструкцию: lon.
      lon={info?.lon}
      // Обрабатываем конструкцию: countryCode.
      countryCode={info?.countryCode}
      // Обрабатываем конструкцию: className.
      className="w-[340px]"
      // Продолжаем выражение.
    />
    // Закрываем выражение или список аргументов.
  );
  // Закрываем текущий блок.
}
// — разделитель логических блоков —

// Обрабатываем конструкцию: export default memo(ConnectionMapCard);.
export default memo(ConnectionMapCard);
// — разделитель логических блоков —
