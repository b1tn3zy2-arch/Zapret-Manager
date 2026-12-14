import type { Page } from "@playwright/test";

// Объявляем интерфейс MockOptions.
export interface MockOptions {
  // Выполняем операцию: readonly strategiesFolder?: string.
  readonly strategiesFolder?: string;
  // Выполняем операцию: readonly available?: boolean.
  readonly available?: boolean;
  // Выполняем операцию: readonly vpnInstalled?: boolean.
  readonly vpnInstalled?: boolean;
  // Выполняем операцию: readonly firstRun?: boolean.
  readonly firstRun?: boolean;
  /**
   * Синтетический сетевой трафик: монитор обязан показывать реальные цифры
   * из событий, а не нули. Без этого метрики страницы нечем было проверить.
   */
  readonly networkStats?: boolean;
  /**
   * Подписка по умолчанию добавлена: большинство сценариев живёт
   * в состоянии «VPN доступен». Тесты gating-а выключают её опцией.
   */
  readonly subscriptionPresent?: boolean;
  /** Задержка сканера игр: нужна, чтобы поймать skeleton в e2e. */
  readonly gamesScanDelayMs?: number;
  /** Сканер не находит ни одной игры: проверка пустого состояния. */
  readonly emptyGames?: boolean;
  // Закрываем текущий блок.
}

// Объявляем константу MOCK_FOLDER.
export const MOCK_FOLDER = "C:\\zapret-e2e\\strategies";

// Объявляем функцию mockTauri.
export async function mockTauri(
  // Обрабатываем конструкцию: page: Page.
  page: Page,
  // Обрабатываем конструкцию: options: MockOptions = {}.
  options: MockOptions = {}
  // Закрываем выражение или список аргументов.
): Promise<void> {
  // Объявляем переменную folder .
  const folder = options.strategiesFolder ?? MOCK_FOLDER;
  // Объявляем переменную available .
  const available = options.available ?? false;
  // Объявляем переменную vpnInstalled .
  const vpnInstalled = options.vpnInstalled ?? true;
  // Объявляем переменную firstRun .
  const firstRun = options.firstRun ?? false;
  // Объявляем переменную networkStats .
  const networkStats = options.networkStats ?? false;
  // Объявляем переменную subscriptionPresent .
  const subscriptionPresent = options.subscriptionPresent ?? true;
  // Объявляем переменную gamesScanDelayMs .
  const gamesScanDelayMs = options.gamesScanDelayMs ?? 0;
  // Объявляем переменную emptyGames .
  const emptyGames = options.emptyGames ?? false;

  // Ожидаем завершение операции: await page.addInitScript(.
  await page.addInitScript(
    // Выполняем операцию: ({.
    ({
      // Выполняем операцию: strategiesFolder.
      strategiesFolder,
      // Выполняем операцию: updateAvailable.
      updateAvailable,
      // Выполняем операцию: wireguard.
      wireguard,
      // Выполняем операцию: firstRunFlag.
      firstRunFlag,
      // Выполняем операцию: networkStats.
      networkStats,
      // Выполняем операцию: subscriptionPresent.
      subscriptionPresent,
      // Выполняем операцию: gamesScanDelayMs.
      gamesScanDelayMs,
      // Выполняем операцию: emptyGames.
      emptyGames,
      // Закрываем текущий блок.
    }) => {
      // Объявляем переменную listeners .
      const listeners = new Map<
        // Выполняем операцию: number.
        number,
        // Выводим текстовое содержимое в JSX.
        { event: string; handler: (event: unknown) => void }
        // Выполняем операцию: >().
      >();
      /** колбэки из transformCallback: привязываются к событию позже */
      const callbacks = new Map<number, (event: unknown) => void>();
      // Объявляем переменную nextListenerId .
      let nextListenerId = 1;

      // Объявляем переменную networkTimer .
      let networkTimer: number | null = null;

      // Объявляем переменную stopNetworkTimer .
      const stopNetworkTimer = (): void => {
        // Проверяем условие: if (networkTimer !== null) {.
        if (networkTimer !== null) {
          // Выполняем операцию: window.clearInterval(networkTimer).
          window.clearInterval(networkTimer);
          // Обрабатываем конструкцию: networkTimer = null.
          networkTimer = null;
          // Закрываем текущий блок.
        }
        // Закрываем текущий блок.
      };

      // Объявляем переменную dispatch .
      const dispatch = (event: string, payload: unknown): void => {
        // Обрабатываем конструкцию: for (const entry of listeners.values()) {.
        for (const entry of listeners.values()) {
          // Проверяем условие: if (entry.event !== event) {.
          if (entry.event !== event) {
            // Выполняем операцию: continue.
            continue;
            // Закрываем текущий блок.
          }

          // Выполняем операцию: entry.handler({.
          entry.handler({
            // Обрабатываем конструкцию: event: { id: 1, event, windowLabel: "main" }.
            event: { id: 1, event, windowLabel: "main" },
            // Обрабатываем конструкцию: id: 1.
            id: 1,
            // Выполняем операцию: payload.
            payload,
            // Закрываем текущий блок.
          });
          // Закрываем текущий блок.
        }
        // Закрываем текущий блок.
      };

      /**
       * Аргументы команд проверяются так же, как их ждёт Rust.
       * Мок, принимающий любые аргументы, маскирует несовпадение
       * сигнатур: сломанный вызов выглядел бы рабочим.
       */
      const requireArgs = (
        // Обрабатываем конструкцию: args: unknown.
        args: unknown,
        // Обрабатываем конструкцию: names: readonly string[].
        names: readonly string[]
        // Закрываем выражение или список аргументов.
      ): Record<string, unknown> => {
        // Объявляем переменную record .
        const record = (args ?? {}) as Record<string, unknown>;

        // Обрабатываем конструкцию: for (const name of names) {.
        for (const name of names) {
          // Объявляем переменную value .
          const value = record[name];

          // Проверяем условие: if (value === undefined || value === null || value === "") {.
          if (value === undefined || value === null || value === "") {
            // Выполняем операцию: throw new Error(`нет аргумента ${name}`).
            throw new Error(`нет аргумента ${name}`);
            // Закрываем текущий блок.
          }
          // Закрываем текущий блок.
        }

        // Возвращаем результат: record.
        return record;
        // Закрываем текущий блок.
      };

      /**
       * Матрица цен — те же числа, что Rust берёт с панели:
       * своя цена за каждое количество устройств, без коэффициентов.
       */
      const buildTariffPrices = () => {
        // Объявляем переменную plans .
        const plans = [
          // Выводим текстовое содержимое в JSX.
          {
            // Обрабатываем конструкцию: id: "1m".
            id: "1m",
            // Обрабатываем конструкцию: months: 1.
            months: 1,
            // Обрабатываем конструкцию: prices: [199, 240, 299, 370, 399, 480, 499, 540, 570, 599].
            prices: [199, 240, 299, 370, 399, 480, 499, 540, 570, 599],
            // Закрываем текущий блок.
          },
          // Выводим текстовое содержимое в JSX.
          {
            // Обрабатываем конструкцию: id: "3m".
            id: "3m",
            // Обрабатываем конструкцию: months: 3.
            months: 3,
            // Обрабатываем конструкцию: prices: [399, 620, 599, 975, 799, 1245, 999, 1400, 1480, 1199].
            prices: [399, 620, 599, 975, 799, 1245, 999, 1400, 1480, 1199],
            // Закрываем текущий блок.
          },
          // Выводим текстовое содержимое в JSX.
          {
            // Обрабатываем конструкцию: id: "6m".
            id: "6m",
            // Обрабатываем конструкцию: months: 6.
            months: 6,
            // Обрабатываем конструкцию: prices: [699, 1150, 899, 1800, 1099, 2300, 1499, 2590, 2730, 1.
            prices: [699, 1150, 899, 1800, 1099, 2300, 1499, 2590, 2730, 1699],
            // Закрываем текущий блок.
          },
          // Выводим текстовое содержимое в JSX.
          {
            // Обрабатываем конструкцию: id: "12m".
            id: "12m",
            // Обрабатываем конструкцию: months: 12.
            months: 12,
            // Обрабатываем конструкцию: prices: [.
            prices: [
              // Выполняем операцию: 1199, 2110, 1399, 3300, 1599, 4220, 2299, 4740, 5000, 2499.
              1199,
              // Выполняем операцию: 2110, 1399, 3300, 1599, 4220, 2299, 4740, 5000, 2499.
              2110,
              // Выполняем операцию: 1399, 3300, 1599, 4220, 2299, 4740, 5000, 2499.
              1399,
              // Выполняем операцию: 3300, 1599, 4220, 2299, 4740, 5000, 2499.
              3300, 1599, 4220, 2299, 4740, 5000, 2499,
              // Закрываем массив или коллекцию.
            ],
            // Закрываем текущий блок.
          },
          // Закрываем массив или коллекцию.
        ];
        // Объявляем переменную prices .
        const prices = [];

        // Обрабатываем конструкцию: for (let devices = 1; devices <= 10; devices += 1) {.
        for (let devices = 1; devices <= 10; devices += 1) {
          // Обрабатываем конструкцию: for (const plan of plans) {.
          for (const plan of plans) {
            // Объявляем переменную total .
            const total = plan.prices[devices - 1] ?? 0;

            // Выполняем операцию: prices.push({.
            prices.push({
              // Обрабатываем конструкцию: planId: plan.id.
              planId: plan.id,
              // Выполняем операцию: devices.
              devices,
              // Выполняем операцию: total.
              total,
              // Выполняем операцию: perMonth: Math.round(total / plan.months).
              perMonth: Math.round(total / plan.months),
              // Закрываем текущий блок.
            });
            // Закрываем текущий блок.
          }
          // Закрываем текущий блок.
        }

        // Возвращаем результат: prices.
        return prices;
        // Закрываем текущий блок.
      };

      // Туннель, поднятый умным подключением: после него
      // статус ядра должен быть «подключено».
      let vpnConnected = false;

      /**
       * Хранилище подписки: тот же снимок, что Rust кладёт в
       * subscription-store. По ключу `url` команда refresh-а решает,
       * есть ли подписка.
       */
      interface StoredSubscription {
        // Обрабатываем конструкцию: url: string.
        url: string;
        // Обрабатываем конструкцию: title: string | null.
        title: string | null;
        // Обрабатываем конструкцию: trafficUsedBytes: number.
        trafficUsedBytes: number;
        // Обрабатываем конструкцию: trafficLimitBytes: number.
        trafficLimitBytes: number;
        // Обрабатываем конструкцию: expiresAt: number | null.
        expiresAt: number | null;
        // Обрабатываем конструкцию: serverCount: number.
        serverCount: number;
        // Обрабатываем конструкцию: updatedAt: number.
        updatedAt: number;
        // Закрываем текущий блок.
      }

      // Объявляем константу GB.
      const GB = 1024 * 1024 * 1024;
      /** 14 дней вперёд: карточка всегда показывает «Осталось 14 дней». */
      const expiresAt = Math.floor(1_798_782_953);

      // Объявляем переменную initialSubscription .
      const initialSubscription: StoredSubscription | null = subscriptionPresent
        ? // Продолжаем предыдущую конструкцию.
          // Выводим текстовое содержимое в JSX.
          {
            // Обрабатываем конструкцию: url: "https://maximavps.cloud/api/v1/client/subscribe?token=de.
            url: "https://maximavps.cloud/api/v1/client/subscribe?token=demo",
            // Обрабатываем конструкцию: title: "Профиль 3 месяца".
            title: "Профиль 3 месяца",
            // Выполняем операцию: trafficUsedBytes: Math.round(45.2 * GB).
            trafficUsedBytes: Math.round(45.2 * GB),
            // Выполняем операцию: trafficLimitBytes: Math.round(100 * GB).
            trafficLimitBytes: Math.round(100 * GB),
            // Выполняем операцию: expiresAt.
            expiresAt,
            // Обрабатываем конструкцию: serverCount: 3.
            serverCount: 3,
            // Обрабатываем конструкцию: updatedAt: 1_798_712_953.
            updatedAt: 1_798_712_953,
            // Закрываем текущий блок.
          }
        : // Продолжаем предыдущую конструкцию.
          // Выполняем операцию: null.
          null;

      // Объявляем переменную subscription .
      let subscription: StoredSubscription | null = initialSubscription;

      // Объявляем переменную subscriptionInfo .
      const subscriptionInfo = (record: StoredSubscription | null): unknown => {
        // Проверяем условие: if (record === null) {.
        if (record === null) {
          // Возвращаем результат: {.
          return {
            // Обрабатываем конструкцию: trafficUsedGb: null.
            trafficUsedGb: null,
            // Обрабатываем конструкцию: trafficLimitGb: null.
            trafficLimitGb: null,
            // Обрабатываем конструкцию: trafficPercent: null.
            trafficPercent: null,
            // Обрабатываем конструкцию: daysRemaining: null.
            daysRemaining: null,
            // Обрабатываем конструкцию: isActive: false.
            isActive: false,
            // Обрабатываем конструкцию: isLinked: false.
            isLinked: false,
            // Обрабатываем конструкцию: title: null.
            title: null,
            // Обрабатываем конструкцию: serverCount: null.
            serverCount: null,
            // Обрабатываем конструкцию: expiresAt: null.
            expiresAt: null,
            // Обрабатываем конструкцию: lastCheckedAt: null.
            lastCheckedAt: null,
            // Закрываем текущий блок.
          };
          // Закрываем текущий блок.
        }

        // Объявляем переменную usedGb .
        const usedGb = record.trafficUsedBytes / GB;
        // Объявляем переменную limitGb .
        const limitGb = record.trafficLimitBytes / GB;
        // Объявляем переменную percent .
        const percent =
          // Выполняем операцию: limitGb > 0 ? Math.min((usedGb / limitGb) * 100, 100) : null.
          limitGb > 0 ? Math.min((usedGb / limitGb) * 100, 100) : null;

        // Возвращаем результат: {.
        return {
          // Выполняем операцию: trafficUsedGb: Math.round(usedGb * 100) / 100.
          trafficUsedGb: Math.round(usedGb * 100) / 100,
          // Выполняем операцию: trafficLimitGb: Math.round(limitGb * 100) / 100.
          trafficLimitGb: Math.round(limitGb * 100) / 100,
          // Обрабатываем конструкцию: trafficPercent: percent.
          trafficPercent: percent,
          // Обрабатываем конструкцию: daysRemaining: 14.
          daysRemaining: 14,
          // Обрабатываем конструкцию: isActive: true.
          isActive: true,
          // Обрабатываем конструкцию: isLinked: true.
          isLinked: true,
          // Обрабатываем конструкцию: title: record.title.
          title: record.title,
          // Обрабатываем конструкцию: serverCount: record.serverCount.
          serverCount: record.serverCount,
          // Обрабатываем конструкцию: expiresAt: record.expiresAt.
          expiresAt: record.expiresAt,
          // Обрабатываем конструкцию: lastCheckedAt: record.updatedAt.
          lastCheckedAt: record.updatedAt,
          // Закрываем текущий блок.
        };
        // Закрываем текущий блок.
      };

      /**
       * Рейтинги стратегий. Замер мока никогда не набирает второй
       * серии: записи приходят с samples=1 и нулевыми метриками,
       * поэтому карточки честно показывают состояние «нет данных».
       */
      const ratingRecord = (input: { strategyId?: string }): unknown => ({
        // Обрабатываем конструкцию: strategyId: input.strategyId ?? "".
        strategyId: input.strategyId ?? "",
        // Обрабатываем конструкцию: strategyHash: "sha256-e2e".
        strategyHash: "sha256-e2e",
        // Обрабатываем конструкцию: networkKey: "net-e2e".
        networkKey: "net-e2e",
        // Обрабатываем конструкцию: providerLabel: null.
        providerLabel: null,
        // Обрабатываем конструкцию: machineKey: "machine-e2e".
        machineKey: "machine-e2e",
        // Обрабатываем конструкцию: samples: 1.
        samples: 1,
        // Обрабатываем конструкцию: ratingScore: null.
        ratingScore: null,
        // Обрабатываем конструкцию: coverage: null.
        coverage: null,
        // Обрабатываем конструкцию: successRate: null.
        successRate: null,
        // Обрабатываем конструкцию: medianLatencyMs: null.
        medianLatencyMs: null,
        // Обрабатываем конструкцию: jitterMs: null.
        jitterMs: null,
        // Обрабатываем конструкцию: lastMeasuredAt: 1_798_712_953.
        lastMeasuredAt: 1_798_712_953,
        // Закрываем текущий блок.
      });

      // Объявляем переменную handlers .
      const handlers: Record<string, (args: unknown) => unknown> = {
        // Выполняем операцию: scan_strategies: () =>.
        scan_strategies: () =>
          // Выполняем операцию: Array.from({ length: 22 }, (_, index) => ({.
          Array.from({ length: 22 }, (_, index) => ({
            // Выполняем операцию: id: `st_${String(index).padStart(16, "0")}`.
            id: `st_${String(index).padStart(16, "0")}`,
            // Обрабатываем конструкцию: name: [.
            name: [
              // Выполняем операцию: "Discord + YouTube".
              "Discord + YouTube",
              // Выполняем операцию: "General ALT".
              "General ALT",
              // Выполняем операцию: "General Baseline".
              "General Baseline",
              // Выполняем операцию: "YouTube Only".
              "YouTube Only",
              // Выполняем операцию: "Outlast Trials".
              "Outlast Trials",
              // Закрываем массив или коллекцию.
            ][index % 5],
            // Обрабатываем конструкцию: filename: `strategy-${index}.bat`.
            filename: `strategy-${index}.bat`,
            // Обрабатываем конструкцию: path: `${strategiesFolder}\\strategy-${index}.bat`.
            path: `${strategiesFolder}\\strategy-${index}.bat`,
            // Обрабатываем конструкцию: description: "Тестовая стратегия для e2e".
            description: "Тестовая стратегия для e2e",
            // Обрабатываем конструкцию: services: index % 2 === 0 ? ["discord", "youtube"] : ["youtube.
            services: index % 2 === 0 ? ["discord", "youtube"] : ["youtube"],
            // Обрабатываем конструкцию: techniques: ["faketls"].
            techniques: ["faketls"],
            // Обрабатываем конструкцию: fileType: "zapret".
            fileType: "zapret",
            // Обрабатываем конструкцию: status: "idle".
            status: "idle",
            // Обрабатываем конструкцию: version: null.
            version: null,
            // Обрабатываем конструкцию: size: 2048.
            size: 2048,
            // Обрабатываем конструкцию: modifiedAt: 1_700_000_000_000.
            modifiedAt: 1_700_000_000_000,
            // Обрабатываем конструкцию: config: {.
            config: {
              // Обрабатываем конструкцию: sourceFilename: `strategy-${index}.bat`.
              sourceFilename: `strategy-${index}.bat`,
              // Обрабатываем конструкцию: winwsPath: `${strategiesFolder}\\bin\\winws.exe`.
              winwsPath: `${strategiesFolder}\\bin\\winws.exe`,
              // Обрабатываем конструкцию: wfTcp: "80,443".
              wfTcp: "80,443",
              // Обрабатываем конструкцию: wfUdp: "443".
              wfUdp: "443",
              // Обрабатываем конструкцию: groups: [.
              groups: [
                // Выводим текстовое содержимое в JSX.
                {
                  // Обрабатываем конструкцию: args: ["--filter-tcp=80,443", "--dpi-desync=fake"].
                  args: ["--filter-tcp=80,443", "--dpi-desync=fake"],
                  // Обрабатываем конструкцию: usesGeneralHostlist: true.
                  usesGeneralHostlist: true,
                  // Обрабатываем конструкцию: usesAllIpset: false.
                  usesAllIpset: false,
                  // Закрываем текущий блок.
                },
                // Закрываем массив или коллекцию.
              ],
              // Закрываем текущий блок.
            },
            // Закрываем текущий блок.
          })),
        // Выполняем операцию: init_resources: () => ({.
        init_resources: () => ({
          // Обрабатываем конструкцию: firstRun: firstRunFlag.
          firstRun: firstRunFlag,
          // Обрабатываем конструкцию: updated: false.
          updated: false,
          // Обрабатываем конструкцию: strategiesCount: 22.
          strategiesCount: 22,
          // Обрабатываем конструкцию: resourcesVersion: "1.10.3".
          resourcesVersion: "1.10.3",
          // Обрабатываем конструкцию: extractedBytes: 0.
          extractedBytes: 0,
          // Обрабатываем конструкцию: available: firstRunFlag.
          available: firstRunFlag,
          // Обрабатываем конструкцию: vpnCoreIncluded: true.
          vpnCoreIncluded: true,
          // Закрываем текущий блок.
        }),
        // Выполняем операцию: check_resources_integrity: () => ({.
        check_resources_integrity: () => ({
          // Обрабатываем конструкцию: total: 33.
          total: 33,
          // Обрабатываем конструкцию: missing: [].
          missing: [],
          // Обрабатываем конструкцию: modified: [].
          modified: [],
          // Обрабатываем конструкцию: ok: true.
          ok: true,
          // Обрабатываем конструкцию: resourcesVersion: "1.10.3".
          resourcesVersion: "1.10.3",
          // Закрываем текущий блок.
        }),
        // Выполняем операцию: list_bundled_strategies: () => [].
        list_bundled_strategies: () => [],
        // Выполняем операцию: get_resources_version: () => "1.10.3".
        get_resources_version: () => "1.10.3",
        // Выполняем операцию: get_resources_layout: () => [.
        get_resources_layout: () => [
          // Выполняем операцию: "strategies".
          "strategies",
          // Выполняем операцию: "vpn".
          "vpn",
          // Выполняем операцию: "logs".
          "logs",
          // Выполняем операцию: "backups".
          "backups",
          // Выполняем операцию: "cache".
          "cache",
          // Выполняем операцию: "manifest.json".
          "manifest.json",
          // Закрываем массив или коллекцию.
        ],
        // Выполняем операцию: get_resources_strategies_path: () => strategiesFolder.
        get_resources_strategies_path: () => strategiesFolder,
        // Выполняем операцию: restore_bundled_strategies: () => ({.
        restore_bundled_strategies: () => ({
          // Обрабатываем конструкцию: restored: 0.
          restored: 0,
          // Обрабатываем конструкцию: skipped: 0.
          skipped: 0,
          // Обрабатываем конструкцию: resourcesVersion: "1.10.3".
          resourcesVersion: "1.10.3",
          // Закрываем текущий блок.
        }),
        // Выполняем операцию: get_system_info: () => ({.
        get_system_info: () => ({
          // Обрабатываем конструкцию: os: "Windows 11 Pro".
          os: "Windows 11 Pro",
          // Обрабатываем конструкцию: osVersion: "10.0.26100".
          osVersion: "10.0.26100",
          // Обрабатываем конструкцию: osBuild: "26100".
          osBuild: "26100",
          // Обрабатываем конструкцию: arch: "x86_64".
          arch: "x86_64",
          // Обрабатываем конструкцию: tauriVersion: "2.12.1".
          tauriVersion: "2.12.1",
          // Обрабатываем конструкцию: rustVersion: "1.98.0".
          rustVersion: "1.98.0",
          // Обрабатываем конструкцию: appVersion: "1.0.0".
          appVersion: "1.1.0",
          // Обрабатываем конструкцию: webviewVersion: "154.0.0.0".
          webviewVersion: "154.0.0.0",
          // Закрываем текущий блок.
        }),
        // Выполняем операцию: get_folder_path: () => strategiesFolder.
        get_folder_path: () => strategiesFolder,
        // Выполняем операцию: check_for_updates: (args: unknown) => {.
        check_for_updates: (args: unknown) => {
          // Выполняем операцию: requireArgs(args, ["strategiesDir"]).
          requireArgs(args, ["strategiesDir"]);

          // Возвращаем результат: {.
          return {
            // Обрабатываем конструкцию: available: updateAvailable.
            available: updateAvailable,
            // Обрабатываем конструкцию: currentVersion: "1.10.3".
            currentVersion: "1.10.3",
            // Обрабатываем конструкцию: latestVersion: updateAvailable ? "1.11.0" : "1.10.3".
            latestVersion: updateAvailable ? "1.11.0" : "1.10.3",
            // Обрабатываем конструкцию: releaseName: updateAvailable ? "Release 1.11.0" : "Release 1.1.
            releaseName: updateAvailable ? "Release 1.11.0" : "Release 1.10.3",
            // Обрабатываем конструкцию: releaseNotes: "- Что-то изменилось\n- И ещё одно".
            releaseNotes: "- Что-то изменилось\n- И ещё одно",
            // Обрабатываем конструкцию: publishedAt: "2026-09-01T10:00:00Z".
            publishedAt: "2026-09-01T10:00:00Z",
            // Обрабатываем конструкцию: downloadUrl:.
            downloadUrl:
              // Выполняем операцию: "https://github.com/Flowseal/zapret-discord-youtube/releases/d.
              "https://github.com/Flowseal/zapret-discord-youtube/releases/download/v1.11.0/zapret.zip",
            // Обрабатываем конструкцию: assetName: "zapret.zip".
            assetName: "zapret.zip",
            // Обрабатываем конструкцию: digest: "sha256:0123456789abcdef".
            digest: "sha256:0123456789abcdef",
            // Обрабатываем конструкцию: size: 4_200_000.
            size: 4_200_000,
            // Обрабатываем конструкцию: isNewer: updateAvailable.
            isNewer: updateAvailable,
            // Обрабатываем конструкцию: ignored: false.
            ignored: false,
            // Закрываем текущий блок.
          };
          // Закрываем текущий блок.
        },
        // Выполняем операцию: download_update: (args: unknown) => {.
        download_update: (args: unknown) => {
          // Выполняем операцию: requireArgs(args, ["url", "version", "expectedDigest"]).
          requireArgs(args, ["url", "version", "expectedDigest"]);

          // Возвращаем результат: "C:\\temp\\zapret-1.11.0.zip".
          return "C:\\temp\\zapret-1.11.0.zip";
          // Закрываем текущий блок.
        },
        // Выполняем операцию: install_update: () => ({.
        install_update: () => ({
          // Обрабатываем конструкцию: installed: 3.
          installed: 3,
          // Обрабатываем конструкцию: removed: 0.
          removed: 0,
          // Обрабатываем конструкцию: updated: false.
          updated: false,
          // Обрабатываем конструкцию: skipped: 0.
          skipped: 0,
          // Обрабатываем конструкцию: backupPath: "C:\\temp\\backup".
          backupPath: "C:\\temp\\backup",
          // Закрываем текущий блок.
        }),
        // Выполняем операцию: cancel_download: () => true.
        cancel_download: () => true,
        // Выполняем операцию: set_current_version: () => true.
        set_current_version: () => true,
        // Выполняем операцию: get_current_version: () => "1.10.3".
        get_current_version: () => "1.10.3",
        // Выполняем операцию: list_update_backups: () => [].
        list_update_backups: () => [],
        // Выполняем операцию: rollback_update: (args: unknown) => {.
        rollback_update: (args: unknown) => {
          // Выполняем операцию: requireArgs(args, ["backupPath", "strategiesDir"]).
          requireArgs(args, ["backupPath", "strategiesDir"]);

          // Возвращаем результат: 0.
          return 0;
          // Закрываем текущий блок.
        },
        // Выполняем операцию: run_strategy: () => {.
        run_strategy: () => {
          // Обрабатываем конструкцию: for (const entry of listeners.values()) {.
          for (const entry of listeners.values()) {
            // Проверяем условие: if (entry.event !== "strategy-log") {.
            if (entry.event !== "strategy-log") {
              // Выполняем операцию: continue.
              continue;
              // Закрываем текущий блок.
            }

            // Выполняем операцию: entry.handler({.
            entry.handler({
              // Обрабатываем конструкцию: event: { id: 1, event: "strategy-log", windowLabel: "main" }.
              event: { id: 1, event: "strategy-log", windowLabel: "main" },
              // Обрабатываем конструкцию: id: 1.
              id: 1,
              // Обрабатываем конструкцию: payload: [.
              payload: [
                // Выводим текстовое содержимое в JSX.
                { level: "info", message: "Запуск стратегии" },
                // Выводим текстовое содержимое в JSX.
                { level: "info", message: "zapret поднят на порту 7911" },
                // Выводим текстовое содержимое в JSX.
                { level: "warning", message: "Инъекция недоступна" },
                // Закрываем массив или коллекцию.
              ],
              // Закрываем текущий блок.
            });
            // Закрываем текущий блок.
          }

          // Возвращаем результат: { pid: 4242, logPath: "C:\\temp\\log.txt" }.
          return { pid: 4242, logPath: "C:\\temp\\log.txt" };
          // Закрываем текущий блок.
        },
        // Выполняем операцию: run_strategy_native: () => {.
        run_strategy_native: () => {
          // Обрабатываем конструкцию: for (const entry of listeners.values()) {.
          for (const entry of listeners.values()) {
            // Проверяем условие: if (entry.event !== "strategy-log") {.
            if (entry.event !== "strategy-log") {
              // Выполняем операцию: continue.
              continue;
              // Закрываем текущий блок.
            }

            // Выполняем операцию: entry.handler({.
            entry.handler({
              // Обрабатываем конструкцию: event: { id: 1, event: "strategy-log", windowLabel: "main" }.
              event: { id: 1, event: "strategy-log", windowLabel: "main" },
              // Обрабатываем конструкцию: id: 1.
              id: 1,
              // Обрабатываем конструкцию: payload: [.
              payload: [
                // Выводим текстовое содержимое в JSX.
                {
                  // Обрабатываем конструкцию: level: "success".
                  level: "success",
                  // Обрабатываем конструкцию: message:.
                  message:
                    // Выполняем операцию: "Встроенный движок: winws.exe запущен напрямую (PID 4242), гру.
                    "Встроенный движок: winws.exe запущен напрямую (PID 4242), групп фильтров 1",
                  // Закрываем текущий блок.
                },
                // Выводим текстовое содержимое в JSX.
                { level: "info", message: "Запуск стратегии" },
                // Выводим текстовое содержимое в JSX.
                { level: "info", message: "zapret поднят на порту 7911" },
                // Выводим текстовое содержимое в JSX.
                { level: "warning", message: "Инъекция недоступна" },
                // Закрываем массив или коллекцию.
              ],
              // Закрываем текущий блок.
            });
            // Закрываем текущий блок.
          }

          // Возвращаем результат: { pid: 4242, logPath: "C:\\temp\\log.txt" }.
          return { pid: 4242, logPath: "C:\\temp\\log.txt" };
          // Закрываем текущий блок.
        },
        // Выполняем операцию: run_strategy_auto: () => {.
        run_strategy_auto: () => {
          // Обрабатываем конструкцию: for (const entry of listeners.values()) {.
          for (const entry of listeners.values()) {
            // Проверяем условие: if (entry.event !== "strategy-log") {.
            if (entry.event !== "strategy-log") {
              // Выполняем операцию: continue.
              continue;
              // Закрываем текущий блок.
            }

            // Выполняем операцию: entry.handler({.
            entry.handler({
              // Обрабатываем конструкцию: event: { id: 1, event: "strategy-log", windowLabel: "main" }.
              event: { id: 1, event: "strategy-log", windowLabel: "main" },
              // Обрабатываем конструкцию: id: 1.
              id: 1,
              // Обрабатываем конструкцию: payload: [.
              payload: [
                // Выводим текстовое содержимое в JSX.
                {
                  // Обрабатываем конструкцию: level: "success".
                  level: "success",
                  // Обрабатываем конструкцию: message:.
                  message:
                    // Выполняем операцию: "Встроенный движок: winws.exe запущен напрямую (PID 4242), гру.
                    "Встроенный движок: winws.exe запущен напрямую (PID 4242), групп фильтров 1",
                  // Закрываем текущий блок.
                },
                // Выводим текстовое содержимое в JSX.
                { level: "info", message: "Запуск стратегии" },
                // Выводим текстовое содержимое в JSX.
                { level: "info", message: "zapret поднят на порту 7911" },
                // Выводим текстовое содержимое в JSX.
                { level: "warning", message: "Инъекция недоступна" },
                // Закрываем массив или коллекцию.
              ],
              // Закрываем текущий блок.
            });
            // Закрываем текущий блок.
          }

          // Возвращаем результат: { pid: 4242, logPath: "C:\\temp\\log.txt" }.
          return { pid: 4242, logPath: "C:\\temp\\log.txt" };
          // Закрываем текущий блок.
        },
        // Выполняем операцию: stop_strategy: () => 1.
        stop_strategy: () => 1,
        // Выполняем операцию: check_strategy_status: () => ({.
        check_strategy_status: () => ({
          // Обрабатываем конструкцию: running: true.
          running: true,
          // Обрабатываем конструкцию: winwsPids: [4242].
          winwsPids: [4242],
          // Обрабатываем конструкцию: startedAt: 1_700_000_000_000.
          startedAt: 1_700_000_000_000,
          // Обрабатываем конструкцию: uptime: 12.
          uptime: 12,
          // Закрываем текущий блок.
        }),
        // Выполняем операцию: list_running_processes: () => [].
        list_running_processes: () => [],
        // Выполняем операцию: kill_all_processes: () => 0.
        kill_all_processes: () => 0,
        // Выполняем операцию: get_network_stats: () => ({.
        get_network_stats: () => ({
          // Обрабатываем конструкцию: bytesIn: 1024.
          bytesIn: 1024,
          // Обрабатываем конструкцию: bytesOut: 2048.
          bytesOut: 2048,
          // Обрабатываем конструкцию: speedIn: 1024.
          speedIn: 1024,
          // Обрабатываем конструкцию: speedOut: 2048.
          speedOut: 2048,
          // Обрабатываем конструкцию: packetsIn: 8.
          packetsIn: 8,
          // Обрабатываем конструкцию: packetsOut: 12.
          packetsOut: 12,
          // Обрабатываем конструкцию: connections: 3.
          connections: 3,
          // Обрабатываем конструкцию: timestamp: 1_700_000_000_000.
          timestamp: 1_700_000_000_000,
          // Закрываем текущий блок.
        }),
        // Выполняем операцию: start_monitoring: () => {.
        start_monitoring: () => {
          // Проверяем условие: if (networkStats) {.
          if (networkStats) {
            // Выполняем операцию: stopNetworkTimer().
            stopNetworkTimer();
            // Обрабатываем конструкцию: networkTimer = window.setInterval(() => {.
            networkTimer = window.setInterval(() => {
              // Выполняем операцию: dispatch("network-stats", {.
              dispatch("network-stats", {
                // Обрабатываем конструкцию: bytesIn: 5_242_880.
                bytesIn: 5_242_880,
                // Обрабатываем конструкцию: bytesOut: 1_048_576.
                bytesOut: 1_048_576,
                // Обрабатываем конструкцию: speedIn: 102_400.
                speedIn: 102_400,
                // Обрабатываем конструкцию: speedOut: 51_200.
                speedOut: 51_200,
                // Обрабатываем конструкцию: packetsIn: 4000.
                packetsIn: 4000,
                // Обрабатываем конструкцию: packetsOut: 2000.
                packetsOut: 2000,
                // Обрабатываем конструкцию: connections: 42.
                connections: 42,
                // Выполняем операцию: timestamp: Date.now().
                timestamp: Date.now(),
                // Закрываем текущий блок.
              });
              // Закрываем текущий блок.
            }, 50);
            // Закрываем текущий блок.
          }

          // Возвращаем результат: true.
          return true;
          // Закрываем текущий блок.
        },
        // Выполняем операцию: stop_monitoring: () => {.
        stop_monitoring: () => {
          // Выполняем операцию: stopNetworkTimer().
          stopNetworkTimer();

          // Возвращаем результат: true.
          return true;
          // Закрываем текущий блок.
        },
        // Выполняем операцию: is_monitoring: () => false.
        is_monitoring: () => false,
        // Выполняем операцию: fetch_network_info: () => ({.
        fetch_network_info: () => ({
          // Обрабатываем конструкцию: ip: "203.0.113.10".
          ip: "203.0.113.10",
          // Обрабатываем конструкцию: country: "Россия".
          country: "Россия",
          // Обрабатываем конструкцию: countryCode: "ru".
          countryCode: "ru",
          // Обрабатываем конструкцию: city: "Москва".
          city: "Москва",
          // Обрабатываем конструкцию: isp: "Example ISP".
          isp: "Example ISP",
          // Закрываем текущий блок.
        }),
        // Выполняем операцию: ping_hosts: () => [.
        ping_hosts: () => [
          // Выводим текстовое содержимое в JSX.
          { host: "discord.com", latencyMs: 32, success: true },
          // Выводим текстовое содержимое в JSX.
          { host: "youtube.com", latencyMs: 41, success: true },
          // Закрываем массив или коллекцию.
        ],
        // Выполняем операцию: is_wireguard_installed: () => wireguard.
        is_wireguard_installed: () => wireguard,
        // Выполняем операцию: detect_wireguard_command: () =>.
        detect_wireguard_command: () =>
          // Выполняем операцию: wireguard ? "C:\\Program Files\\WireGuard\\wireguard.exe" : nu.
          wireguard ? "C:\\Program Files\\WireGuard\\wireguard.exe" : null,
        // Выполняем операцию: list_vpn_configs: () => [.
        list_vpn_configs: () => [
          // Выводим текстовое содержимое в JSX.
          {
            // Обрабатываем конструкцию: id: "e2e-config".
            id: "e2e-config",
            // Обрабатываем конструкцию: name: "e2e".
            name: "e2e",
            // Обрабатываем конструкцию: path: "C:\\vpn\\e2e.conf".
            path: "C:\\vpn\\e2e.conf",
            // Обрабатываем конструкцию: endpoint: "vpn.example.com:51820".
            endpoint: "vpn.example.com:51820",
            // Обрабатываем конструкцию: address: ["10.8.0.2/32"].
            address: ["10.8.0.2/32"],
            // Обрабатываем конструкцию: dns: ["1.1.1.1"].
            dns: ["1.1.1.1"],
            // Обрабатываем конструкцию: allowedIps: ["0.0.0.0/0"].
            allowedIps: ["0.0.0.0/0"],
            // Обрабатываем конструкцию: size: 320.
            size: 320,
            // Обрабатываем конструкцию: importedAt: 1_700_000_000_000.
            importedAt: 1_700_000_000_000,
            // Закрываем текущий блок.
          },
          // Закрываем массив или коллекцию.
        ],
        // Выполняем операцию: import_vpn_config: () => ({.
        import_vpn_config: () => ({
          // Обрабатываем конструкцию: id: "e2e-config".
          id: "e2e-config",
          // Обрабатываем конструкцию: name: "e2e".
          name: "e2e",
          // Обрабатываем конструкцию: path: "C:\\vpn\\e2e.conf".
          path: "C:\\vpn\\e2e.conf",
          // Обрабатываем конструкцию: endpoint: "vpn.example.com:51820".
          endpoint: "vpn.example.com:51820",
          // Обрабатываем конструкцию: address: ["10.8.0.2/32"].
          address: ["10.8.0.2/32"],
          // Обрабатываем конструкцию: dns: ["1.1.1.1"].
          dns: ["1.1.1.1"],
          // Обрабатываем конструкцию: allowedIps: ["0.0.0.0/0"].
          allowedIps: ["0.0.0.0/0"],
          // Обрабатываем конструкцию: size: 320.
          size: 320,
          // Обрабатываем конструкцию: importedAt: 1_700_000_000_000.
          importedAt: 1_700_000_000_000,
          // Закрываем текущий блок.
        }),
        // Выполняем операцию: delete_vpn_config: () => true.
        delete_vpn_config: () => true,
        // Выполняем операцию: switch_to_vpn: () => ({.
        switch_to_vpn: () => ({
          // Обрабатываем конструкцию: state: "connected".
          state: "connected",
          // Обрабатываем конструкцию: interface: "wg0".
          interface: "wg0",
          // Обрабатываем конструкцию: endpoint: "vpn.example.com:51820".
          endpoint: "vpn.example.com:51820",
          // Обрабатываем конструкцию: handshakeAt: 1_700_000_000_000.
          handshakeAt: 1_700_000_000_000,
          // Обрабатываем конструкцию: bytesIn: 1024.
          bytesIn: 1024,
          // Обрабатываем конструкцию: bytesOut: 2048.
          bytesOut: 2048,
          // Обрабатываем конструкцию: uptimeSec: 30.
          uptimeSec: 30,
          // Обрабатываем конструкцию: error: null.
          error: null,
          // Закрываем текущий блок.
        }),
        // Выполняем операцию: switch_to_dpi: () => null.
        switch_to_dpi: () => null,
        // Выполняем операцию: disconnect_vpn: () => null.
        disconnect_vpn: () => null,
        // Выполняем операцию: get_vpn_status: () => ({.
        get_vpn_status: () => ({
          // Обрабатываем конструкцию: state: "disconnected".
          state: "disconnected",
          // Обрабатываем конструкцию: interface: null.
          interface: null,
          // Обрабатываем конструкцию: endpoint: null.
          endpoint: null,
          // Обрабатываем конструкцию: handshakeAt: null.
          handshakeAt: null,
          // Обрабатываем конструкцию: bytesIn: null.
          bytesIn: null,
          // Обрабатываем конструкцию: bytesOut: null.
          bytesOut: null,
          // Обрабатываем конструкцию: uptimeSec: null.
          uptimeSec: null,
          // Обрабатываем конструкцию: error: null.
          error: null,
          // Закрываем текущий блок.
        }),
        // Выполняем операцию: get_vpn_stats: () => ({.
        get_vpn_stats: () => ({
          // Обрабатываем конструкцию: interface: null.
          interface: null,
          // Обрабатываем конструкцию: endpoint: null.
          endpoint: null,
          // Обрабатываем конструкцию: handshakeAt: null.
          handshakeAt: null,
          // Обрабатываем конструкцию: bytesIn: 1024.
          bytesIn: 1024,
          // Обрабатываем конструкцию: bytesOut: 2048.
          bytesOut: 2048,
          // Обрабатываем конструкцию: uptimeSec: 0.
          uptimeSec: 0,
          // Обрабатываем конструкцию: isSwitching: false.
          isSwitching: false,
          // Обрабатываем конструкцию: killSwitchOn: false.
          killSwitchOn: false,
          // Закрываем текущий блок.
        }),
        // Выполняем операцию: reconcile_vpn_tunnels: () => 0.
        reconcile_vpn_tunnels: () => 0,
        // Выполняем операцию: vpn_core_status: () => ({.
        vpn_core_status: () => ({
          // Обрабатываем конструкцию: installed: true.
          installed: true,
          // Обрабатываем конструкцию: running: vpnConnected.
          running: vpnConnected,
          // Обрабатываем конструкцию: activeServerId: vpnConnected ? "alpha" : null.
          activeServerId: vpnConnected ? "alpha" : null,
          // Обрабатываем конструкцию: uptimeSec: vpnConnected ? 12 : 0.
          uptimeSec: vpnConnected ? 12 : 0,
          // Обрабатываем конструкцию: socksPort: 12080.
          socksPort: 12080,
          // Обрабатываем конструкцию: httpPort: 12081.
          httpPort: 12081,
          // Обрабатываем конструкцию: pid: vpnConnected ? 4242 : null.
          pid: vpnConnected ? 4242 : null,
          // Закрываем текущий блок.
        }),
        // Выполняем операцию: install_vpn_core: () => true.
        install_vpn_core: () => true,
        // Выполняем операцию: import_vpn_source: () => ({.
        import_vpn_source: () => ({
          // Обрабатываем конструкцию: subscriptionUrl: "https://sub.example.com/list".
          subscriptionUrl: "https://sub.example.com/list",
          // Обрабатываем конструкцию: servers: [.
          servers: [
            // Выводим текстовое содержимое в JSX.
            {
              // Обрабатываем конструкцию: id: "srv_alpha".
              id: "srv_alpha",
              // Обрабатываем конструкцию: name: "Alpha".
              name: "Alpha",
              // Обрабатываем конструкцию: protocol: "vless".
              protocol: "vless",
              // Обрабатываем конструкцию: host: "alpha.example.com".
              host: "alpha.example.com",
              // Обрабатываем конструкцию: port: 443.
              port: 443,
              // Обрабатываем конструкцию: link: "vless://uuid@alpha.example.com:443#Alpha".
              link: "vless://uuid@alpha.example.com:443#Alpha",
              // Обрабатываем конструкцию: transport: "tcp".
              transport: "tcp",
              // Обрабатываем конструкцию: security: "reality".
              security: "reality",
              // Закрываем текущий блок.
            },
            // Выводим текстовое содержимое в JSX.
            {
              // Обрабатываем конструкцию: id: "srv_beta".
              id: "srv_beta",
              // Обрабатываем конструкцию: name: "Beta".
              name: "Beta",
              // Обрабатываем конструкцию: protocol: "trojan".
              protocol: "trojan",
              // Обрабатываем конструкцию: host: "beta.example.com".
              host: "beta.example.com",
              // Обрабатываем конструкцию: port: 8443.
              port: 8443,
              // Обрабатываем конструкцию: link: "trojan://pass@beta.example.com:8443#Beta".
              link: "trojan://pass@beta.example.com:8443#Beta",
              // Обрабатываем конструкцию: transport: "ws".
              transport: "ws",
              // Обрабатываем конструкцию: security: "tls".
              security: "tls",
              // Закрываем текущий блок.
            },
            // Выводим текстовое содержимое в JSX.
            {
              // Обрабатываем конструкцию: id: "srv_gamma".
              id: "srv_gamma",
              // Обрабатываем конструкцию: name: "Gamma".
              name: "Gamma",
              // Обрабатываем конструкцию: protocol: "vmess".
              protocol: "vmess",
              // Обрабатываем конструкцию: host: "gamma.example.com".
              host: "gamma.example.com",
              // Обрабатываем конструкцию: port: 443.
              port: 443,
              // Обрабатываем конструкцию: link: "vmess://eyJ2IjoiMiJ9#Gamma".
              link: "vmess://eyJ2IjoiMiJ9#Gamma",
              // Обрабатываем конструкцию: transport: "tcp".
              transport: "tcp",
              // Обрабатываем конструкцию: security: "".
              security: "",
              // Закрываем текущий блок.
            },
            // Закрываем массив или коллекцию.
          ],
          // Закрываем текущий блок.
        }),
        // Выполняем операцию: tray_menu_ready: () => null.
        tray_menu_ready: () => null,
        // Выполняем операцию: tray_menu_snapshot: () => ({.
        tray_menu_snapshot: () => ({
          // Обрабатываем конструкцию: state: "idle".
          state: "idle",
          // Обрабатываем конструкцию: activeStrategy: null.
          activeStrategy: null,
          // Обрабатываем конструкцию: vpnName: null.
          vpnName: null,
          // Закрываем текущий блок.
        }),
        // Выполняем операцию: tray_menu_action: () => null.
        tray_menu_action: () => null,
        // Выполняем операцию: tray_menu_hide: () => null.
        tray_menu_hide: () => null,
        // Выполняем операцию: connect_vpn_server: () => ({.
        connect_vpn_server: () => ({
          // Обрабатываем конструкцию: installed: true.
          installed: true,
          // Обрабатываем конструкцию: running: true.
          running: true,
          // Обрабатываем конструкцию: activeServerId: "srv_e2e".
          activeServerId: "srv_e2e",
          // Обрабатываем конструкцию: uptimeSec: 0.
          uptimeSec: 0,
          // Обрабатываем конструкцию: socksPort: 12080.
          socksPort: 12080,
          // Обрабатываем конструкцию: httpPort: 12081.
          httpPort: 12081,
          // Обрабатываем конструкцию: pid: 4321.
          pid: 4321,
          // Закрываем текущий блок.
        }),
        // Выполняем операцию: disconnect_vpn_server: () => ({.
        disconnect_vpn_server: () => ({
          // Обрабатываем конструкцию: installed: true.
          installed: true,
          // Обрабатываем конструкцию: running: false.
          running: false,
          // Обрабатываем конструкцию: activeServerId: null.
          activeServerId: null,
          // Обрабатываем конструкцию: uptimeSec: 0.
          uptimeSec: 0,
          // Обрабатываем конструкцию: socksPort: 12080.
          socksPort: 12080,
          // Обрабатываем конструкцию: httpPort: 12081.
          httpPort: 12081,
          // Обрабатываем конструкцию: pid: null.
          pid: null,
          // Закрываем текущий блок.
        }),
        // Выполняем операцию: ping_endpoints: (args: unknown) => {.
        ping_endpoints: (args: unknown) => {
          // Объявляем переменную endpoints .
          const endpoints =
            // Выполняем операцию: (args as { endpoints?: { host: string; port: number }[] }).
            // Выполняем операцию: .endpoints ?? [].
            // Выполняем операцию: .endpoints ?? [].
            // Выполняем операцию: .endpoints ?? [].
            // Выполняем операцию: .endpoints ?? [].
            (args as { endpoints?: { host: string; port: number }[] })
              .endpoints ?? []; // Выполняем операцию: .endpoints ?? [].

          // Возвращаем результат: endpoints.map(({ host }) => ({.
          return endpoints.map(({ host }) => ({
            // Обрабатываем конструкцию: endpoint: host.
            endpoint: host,
            // Обрабатываем конструкцию: latencyMs: 42.
            latencyMs: 42,
            // Обрабатываем конструкцию: success: true.
            success: true,
            // Закрываем текущий блок.
          }));
          // Закрываем текущий блок.
        },
        // Выполняем операцию: enable_kill_switch: () => true.
        enable_kill_switch: () => true,
        // Выполняем операцию: disable_kill_switch: () => true.
        disable_kill_switch: () => true,
        // Выполняем операцию: inject_outlast: () => ({.
        inject_outlast: () => ({
          // Обрабатываем конструкцию: filesModified: ["C:\\zapret\\list-general.txt"].
          filesModified: ["C:\\zapret\\list-general.txt"],
          // Обрабатываем конструкцию: domainsAdded: 2.
          domainsAdded: 2,
          // Обрабатываем конструкцию: ipsAdded: 0.
          ipsAdded: 0,
          // Обрабатываем конструкцию: portsAccepted: 0.
          portsAccepted: 0,
          // Обрабатываем конструкцию: backupsCreated: [].
          backupsCreated: [],
          // Обрабатываем конструкцию: skippedDuplicates: 1.
          skippedDuplicates: 1,
          // Обрабатываем конструкцию: rejectedEntries: 0.
          rejectedEntries: 0,
          // Закрываем текущий блок.
        }),
        // Выполняем операцию: restore_backup: () => 1.
        restore_backup: () => 1,
        // Выполняем операцию: restore_from_backup: (args: unknown) => {.
        restore_from_backup: (args: unknown) => {
          // Выполняем операцию: requireArgs(args, ["strategyPath"]).
          requireArgs(args, ["strategyPath"]);

          // Возвращаем результат: 1.
          return 1;
          // Закрываем текущий блок.
        },
        // Выполняем операцию: list_backups: () => [].
        list_backups: () => [],
        // Выполняем операцию: extract_config_paths: () => [].
        extract_config_paths: () => [],
        // Выполняем операцию: scan_installed_games: async () => {.
        scan_installed_games: async () => {
          // Проверяем условие: if (gamesScanDelayMs > 0) {.
          if (gamesScanDelayMs > 0) {
            // Ожидаем завершение операции: await new Promise<void>((resolve) => {.
            await new Promise<void>((resolve) => {
              // Выполняем операцию: window.setTimeout(resolve, gamesScanDelayMs).
              window.setTimeout(resolve, gamesScanDelayMs);
              // Закрываем текущий блок.
            });
            // Закрываем текущий блок.
          }

          // Проверяем условие: if (emptyGames) {.
          if (emptyGames) {
            // Возвращаем результат: [].
            return [];
            // Закрываем текущий блок.
          }

          // Возвращаем результат: [.
          return [
            // Выводим текстовое содержимое в JSX.
            {
              // Обрабатываем конструкцию: id: "steam-portal".
              id: "steam-portal",
              // Обрабатываем конструкцию: name: "Portal 2".
              name: "Portal 2",
              // Обрабатываем конструкцию: appid: "620".
              appid: "620",
              // Обрабатываем конструкцию: launchArgs: null.
              launchArgs: null,
              // Обрабатываем конструкцию: platform: "steam".
              platform: "steam",
              // Обрабатываем конструкцию: source: "steam".
              source: "steam",
              // Обрабатываем конструкцию: installPath: "C:\\Games\\Portal 2".
              installPath: "C:\\Games\\Portal 2",
              // Обрабатываем конструкцию: executablePath: "C:\\Games\\Portal 2\\portal2.exe".
              executablePath: "C:\\Games\\Portal 2\\portal2.exe",
              // Обрабатываем конструкцию: coverUrl: "620.jpg".
              coverUrl: "620.jpg",
              // Обрабатываем конструкцию: coverPath: null.
              coverPath: null,
              // Обрабатываем конструкцию: gameSettingsId: null.
              gameSettingsId: null,
              // Обрабатываем конструкцию: anticheat: "none".
              anticheat: "none",
              // Обрабатываем конструкцию: lastLaunchedAt: null.
              lastLaunchedAt: null,
              // Обрабатываем конструкцию: launchCount: 0.
              launchCount: 0,
              // Закрываем текущий блок.
            },
            // Выводим текстовое содержимое в JSX.
            {
              // Обрабатываем конструкцию: id: "custom-indie".
              id: "custom-indie",
              // Обрабатываем конструкцию: name: "Indie Game".
              name: "Indie Game",
              // Обрабатываем конструкцию: appid: null.
              appid: null,
              // Обрабатываем конструкцию: platform: "custom".
              platform: "custom",
              // Обрабатываем конструкцию: source: "userFolder".
              source: "userFolder",
              // Обрабатываем конструкцию: installPath: "C:\\Games\\Indie".
              installPath: "C:\\Games\\Indie",
              // Обрабатываем конструкцию: executablePath: "C:\\Games\\Indie\\indie.exe".
              executablePath: "C:\\Games\\Indie\\indie.exe",
              // Обрабатываем конструкцию: launchArgs: null.
              launchArgs: null,
              // Обрабатываем конструкцию: coverUrl: null.
              coverUrl: null,
              // Обрабатываем конструкцию: coverPath: null.
              coverPath: null,
              // Обрабатываем конструкцию: gameSettingsId: null.
              gameSettingsId: null,
              // Обрабатываем конструкцию: anticheat: "battleye".
              anticheat: "battleye",
              // Обрабатываем конструкцию: lastLaunchedAt: null.
              lastLaunchedAt: null,
              // Обрабатываем конструкцию: launchCount: 0.
              launchCount: 0,
              // Закрываем текущий блок.
            },
            // Закрываем массив или коллекцию.
          ];
          // Закрываем текущий блок.
        },
        // Выполняем операцию: game_cover: () => null.
        game_cover: () => null,
        // Выполняем операцию: game_steam_cover: () => null.
        game_steam_cover: () => null,
        // Выполняем операцию: import_game_cover: () => "imported-cover.jpg".
        import_game_cover: () => "imported-cover.jpg",
        // бэкенд отдаёт дерево процессов: лаунчер античит�� может завершиться
        launch_game: (args: unknown) => {
          // Объявляем переменную path .
          const path =
            // Выполняем операцию: (args as { executablePath?: string } | undefined)?.executableP.
            (args as { executablePath?: string } | undefined)?.executablePath ??
            // Выполняем операцию: "".
            "";

          // Проверяем условие: if (path.toLowerCase().includes("missing")) {.
          if (path.toLowerCase().includes("missing")) {
            // Выполняем операцию: throw new Error(`Файл игры не найден: ${path}`).
            throw new Error(`Файл игры не найден: ${path}`);
            // Закрываем текущий блок.
          }

          // Возвращаем результат: [4242, 4243].
          return [4242, 4243];
          // Закрываем текущий блок.
        },
        // Выполняем операцию: hide_main_window: () => null.
        hide_main_window: () => null,
        // Выполняем операцию: is_game_running: () => true.
        is_game_running: () => true,
        // Выполняем операцию: verify_configs: () => ({ total: 0, ok: 0, missing: [] }).
        verify_configs: () => ({ total: 0, ok: 0, missing: [] }),
        // Выполняем операцию: delete_all_backups: () => 0.
        delete_all_backups: () => 0,
        // Выполняем операцию: export_logs_file: () => ({ path: "C:\\temp\\logs.txt", bytes:.
        export_logs_file: () => ({ path: "C:\\temp\\logs.txt", bytes: 128 }),
        // Выполняем операцию: export_settings_file: () => null.
        export_settings_file: () => null,
        // Выполняем операцию: import_settings_file: () => null.
        import_settings_file: () => null,
        // Выполняем операцию: save_monitor_snapshot: () => "C:\\temp\\snapshot.png".
        save_monitor_snapshot: () => "C:\\temp\\snapshot.png",
        // Выполняем операцию: running_games: () => [].
        running_games: () => [],
        // Выполняем операцию: close_game_by_path: (args: unknown) => {.
        close_game_by_path: (args: unknown) => {
          // Выполняем операцию: requireArgs(args, ["executablePath"]).
          requireArgs(args, ["executablePath"]);

          // Возвращаем результат: true.
          return true;
          // Закрываем текущий блок.
        },
        // Выполняем операцию: game_cover_file: () => null.
        game_cover_file: () => null,
        // Выполняем операцию: read_license_text: () => "MIT License".
        read_license_text: () => "MIT License",
        // Выполняем операцию: update_tray_state: () => null.
        update_tray_state: () => null,
        // Выполняем операцию: update_tray_config: () => null.
        update_tray_config: () => null,
        // Выполняем операцию: show_notification: () => null.
        show_notification: () => null,
        // Выполняем операцию: toggle_tray_window: () => null.
        toggle_tray_window: () => null,
        // Выполняем операцию: show_tray_window: () => null.
        show_tray_window: () => null,
        // Выполняем операцию: quit_app: () => null.
        quit_app: () => null,
        // Выполняем операцию: set_minimize_to_tray_cmd: () => true.
        set_minimize_to_tray_cmd: () => true,
        // Выполняем операцию: get_monitor_info: () => ({.
        get_monitor_info: () => ({
          // Обрабатываем конструкцию: name: "Test Monitor".
          name: "Test Monitor",
          // Обрабатываем конструкцию: scaleFactor: 1.
          scaleFactor: 1,
          // Обрабатываем конструкцию: width: 2560.
          width: 2560,
          // Обрабатываем конструкцию: height: 1440.
          height: 1440,
          // Обрабатываем конструкцию: logicalWidth: 2560.
          logicalWidth: 2560,
          // Обрабатываем конструкцию: logicalHeight: 1440.
          logicalHeight: 1440,
          // Обрабатываем конструкцию: x: 0.
          x: 0,
          // Обрабатываем конструкцию: y: 0.
          y: 0,
          // Закрываем текущий блок.
        }),
        // Выполняем операцию: get_current_monitor: () => ({.
        get_current_monitor: () => ({
          // Обрабатываем конструкцию: name: "Test Monitor".
          name: "Test Monitor",
          // Обрабатываем конструкцию: scaleFactor: 1.
          scaleFactor: 1,
          // Обрабатываем конструкцию: width: 2560.
          width: 2560,
          // Обрабатываем конструкцию: height: 1440.
          height: 1440,
          // Обрабатываем конструкцию: logicalWidth: 2560.
          logicalWidth: 2560,
          // Обрабатываем конструкцию: logicalHeight: 1440.
          logicalHeight: 1440,
          // Обрабатываем конструкцию: x: 0.
          x: 0,
          // Обрабатываем конструкцию: y: 0.
          y: 0,
          // Закрываем текущий блок.
        }),
        // Выполняем операцию: available_monitors: () => [].
        available_monitors: () => [],
        // Выполняем операцию: open_external_url: () => null.
        open_external_url: () => null,
        // Выполняем операцию: read_user_text_file: () => "{}".
        read_user_text_file: () => "{}",
        // Выполняем операцию: write_user_text_file: () => null.
        write_user_text_file: () => null,
        // Команды, которые раньше не были смоканы. Формы ответов
        // совпадают с настоящими структурами Rust: расхождение формы
        // должно ломать e2e, а не проходить молча.
        tune_strategy_for_game: (args: unknown) => {
          // Объявляем переменную request .
          const request = (args ?? {}) as {
            // Выполняем операцию: gameId?: string.
            gameId?: string;
            // Выполняем операцию: gameName?: string.
            gameName?: string;
            // Выполняем операцию: basePorts?: number[].
            basePorts?: number[];
            // Закрываем текущий блок.
          };

          // Возвращаем результат: {.
          return {
            // Обрабатываем конструкцию: gameId: request.gameId ?? "game".
            gameId: request.gameId ?? "game",
            // Обрабатываем конструкцию: gameName: request.gameName ?? "Game".
            gameName: request.gameName ?? "Game",
            // Обрабатываем конструкцию: requiresEacTuning: false.
            requiresEacTuning: false,
            // Обрабатываем конструкцию: usesGamelift: false.
            usesGamelift: false,
            // Обрабатываем конструкцию: ports: request.basePorts ?? [].
            ports: request.basePorts ?? [],
            // Обрабатываем конструкцию: addedPorts: [].
            addedPorts: [],
            // Обрабатываем конструкцию: dropUdpFilter: false.
            dropUdpFilter: false,
            // Обрабатываем конструкцию: dropIpset: false.
            dropIpset: false,
            // Обрабатываем конструкцию: notes: [].
            notes: [],
            // Закрываем текущий блок.
          };
          // Закрываем текущий блок.
        },
        // Выполняем операцию: analyze_game_logs: () => ({.
        analyze_game_logs: () => ({
          // Обрабатываем конструкцию: gameId: "game".
          gameId: "game",
          // Обрабатываем конструкцию: code: "no-log".
          code: "no-log",
          // Обрабатываем конструкцию: message: "Лог обхода не найден".
          message: "Лог обхода не найден",
          // Обрабатываем конструкцию: recommendation: "".
          recommendation: "",
          // Обрабатываем конструкцию: logPaths: [].
          logPaths: [],
          // Обрабатываем конструкцию: applied: [].
          applied: [],
          // Закрываем текущий блок.
        }),
        // Выполняем операцию: analyze_traffic: () => ({.
        analyze_traffic: () => ({
          // Обрабатываем конструкцию: ip: "203.0.113.10".
          ip: "203.0.113.10",
          // Обрабатываем конструкцию: port: 27015.
          port: 27015,
          // Обрабатываем конструкцию: outbound: 0.
          outbound: 0,
          // Обрабатываем конструкцию: inbound: 0.
          inbound: 0,
          // Обрабатываем конструкцию: tampered: 0.
          tampered: 0,
          // Обрабатываем конструкцию: dropped: 0.
          dropped: 0,
          // Обрабатываем конструкцию: verdict: "no-log".
          verdict: "no-log",
          // Обрабатываем конструкцию: message: "Лог не найден".
          message: "Лог не найден",
          // Обрабатываем конструкцию: logPath: null.
          logPath: null,
          // Закрываем текущий блок.
        }),
        // Выполняем операцию: check_game_connectivity: () => ({.
        check_game_connectivity: () => ({
          // Обрабатываем конструкцию: dnsOk: true.
          dnsOk: true,
          // Обрабатываем конструкцию: dnsAddress: "203.0.113.10".
          dnsAddress: "203.0.113.10",
          // Обрабатываем конструкцию: dnsError: null.
          dnsError: null,
          // Обрабатываем конструкцию: tcp: [].
          tcp: [],
          // Обрабатываем конструкцию: udpStatus: "unverifiable".
          udpStatus: "unverifiable",
          // Обрабатываем конструкцию: udpNote: "udp-unverifiable".
          udpNote: "udp-unverifiable",
          // Обрабатываем конструкцию: verdict: "tcp-ok".
          verdict: "tcp-ok",
          // Закрываем текущий блок.
        }),
        // Выполняем операцию: check_game_endpoints: () => [].
        check_game_endpoints: () => [],
        // Выполняем операцию: detect_game_endpoints: () => [].
        detect_game_endpoints: () => [],
        // Выполняем операцию: match_known_game: () => null.
        match_known_game: () => null,
        // Выполняем операцию: close_game: () => true.
        close_game: () => true,
        // Выполняем операцию: delete_all_logs: () => 0.
        delete_all_logs: () => 0,
        // Выполняем операцию: prune_logs: () => 0.
        prune_logs: () => 0,
        // Выполняем операцию: full_uninstall: () => null.
        full_uninstall: () => null,
        // Выполняем операцию: open_folder: () => null.
        open_folder: () => null,
        // Выполняем операцию: system_toasts_enabled: () => true.
        system_toasts_enabled: () => true,
        // Выполняем операцию: game_exe_icon: () => null.
        game_exe_icon: () => null,
        // Выполняем операцию: game_folder_cover: () => null.
        game_folder_cover: () => null,
        // Выполняем операцию: game_cover_for: () => null.
        game_cover_for: () => null,
        // Выполняем операцию: write_monitor_snapshot: () => 0.
        write_monitor_snapshot: () => 0,
        // Выполняем операцию: tray_menu_set_height: () => null.
        tray_menu_set_height: () => null,
        // Подписка: снимок без сети, добавление по HTTPS-ссылке,
        // обновление и удаление. Формы совпадают со структурами Rust.
        get_subscription: () => subscriptionInfo(subscription),
        // Выполняем операцию: add_subscription: (args: unknown) => {.
        add_subscription: (args: unknown) => {
          // Объявляем переменную request .
          const request = (args ?? {}) as { url?: string };
          // Объявляем переменную url .
          const url = (request.url ?? "").trim();

          // Проверяем условие: if (!url.startsWith("https://")) {.
          if (!url.startsWith("https://")) {
            // Выполняем операцию: throw new Error("Ссылка должна начинаться с https://").
            throw new Error("Ссылка должна начинаться с https://");
            // Закрываем текущий блок.
          }

          // Backend принимает только подписки Maxima VPS: проверяем так же.
          const host = new URL(url).hostname.toLowerCase();
          // Объявляем переменную maximaHosts .
          const maximaHosts = [
            // Выполняем операцию: "maximavps.cloud".
            "maximavps.cloud",
            // Выполняем операцию: "maximacloud.online".
            "maximacloud.online",
            // Выполняем операцию: "maxima-vps.online".
            "maxima-vps.online",
            // Выполняем операцию: "maxima.run".
            "maxima.run",
            // Закрываем массив или коллекцию.
          ];
          // Объявляем переменную allowed .
          const allowed = maximaHosts.some(
            // Выполняем операцию: (domain) => host === domain || host.endsWith(`.${domain}`).
            (domain) => host === domain || host.endsWith(`.${domain}`)
            // Закрываем выражение или список аргументов.
          );

          // Проверяем условие: if (!allowed) {.
          if (!allowed) {
            // Выполняем операцию: throw new Error("Подписка принимается только от Maxima VPS").
            throw new Error("Подписка принимается только от Maxima VPS");
            // Закрываем текущий блок.
          }

          // Обрабатываем конструкцию: subscription = {.
          subscription = {
            // Выполняем операцию: url.
            url,
            // Обрабатываем конструкцию: title: "Профиль 3 месяца".
            title: "Профиль 3 месяца",
            // Выполняем операцию: trafficUsedBytes: Math.round(45.2 * GB).
            trafficUsedBytes: Math.round(45.2 * GB),
            // Выполняем операцию: trafficLimitBytes: Math.round(100 * GB).
            trafficLimitBytes: Math.round(100 * GB),
            // Выполняем операцию: expiresAt.
            expiresAt,
            // Обрабатываем конструкцию: serverCount: 3.
            serverCount: 3,
            // Обрабатываем конструкцию: updatedAt: 1_798_712_953.
            updatedAt: 1_798_712_953,
            // Закрываем текущий блок.
          };

          // Возвращаем результат: subscriptionInfo(subscription).
          return subscriptionInfo(subscription);
          // Закрываем текущий блок.
        },
        // Выполняем операцию: refresh_subscription: () => {.
        refresh_subscription: () => {
          // Проверяем условие: if (subscription === null) {.
          if (subscription === null) {
            // Выполняем операцию: throw new Error("Подписка не добавлена").
            throw new Error("Подписка не добавлена");
            // Закрываем текущий блок.
          }

          // Обрабатываем конструкцию: subscription = {.
          subscription = {
            // Выполняем операцию: ...subscription.
            ...subscription,
            // Обрабатываем конструкцию: updatedAt: 1_798_730_000.
            updatedAt: 1_798_730_000,
            // Закрываем текущий блок.
          };

          // Возвращаем результат: subscriptionInfo(subscription).
          return subscriptionInfo(subscription);
          // Закрываем текущий блок.
        },
        // Выполняем операцию: prepare_subscription_servers: () => {.
        prepare_subscription_servers: () => {
          // Проверяем условие: if (subscription === null) {.
          if (subscription === null) {
            // Выполняем операцию: throw new Error("Подписка не добавлена").
            throw new Error("Подписка не добавлена");
            // Закрываем текущий блок.
          }

          // Возвращаем результат: subscription.serverCount.
          return subscription.serverCount;
          // Закрываем текущий блок.
        },
        // Выполняем операцию: remove_subscription: () => {.
        remove_subscription: () => {
          // Обрабатываем конструкцию: subscription = null.
          subscription = null;

          // Возвращаем результат: null.
          return null;
          // Закрываем текущий блок.
        },
        // Оплата и личный кабинет открываются в изолированном окне
        // приложения. Заголовок окна передаёт интерфейс («Оплата»,
        // «Личный кабинет»).
        open_payment_window: (args: unknown) => {
          // Выполняем операцию: requireArgs(args, ["url"]).
          requireArgs(args, ["url"]);

          // Возвращаем результат: null.
          return null;
          // Закрываем текущий блок.
        },
        // Заказ создаётся при каждом клике «Оплатить»: ссылка всегда
        // свежая. Мок возвращает стабильный адрес, чтобы тесты
        // сверяли его с аргументом open_payment_window.
        create_payment_order_command: (args: unknown) => {
          // Выполняем операцию: const { plan, devices, email } = requireArgs(args, [.
          const { plan, devices, email } = requireArgs(args, [
            // Выполняем операцию: "plan".
            "plan",
            // Выполняем операцию: "devices".
            "devices",
            // Выполняем операцию: "email".
            "email",
            // Закрываем массив или коллекцию.
          ]) as { plan: string; devices: number; email: string };

          // Проверяем условие: if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email))) {.
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email))) {
            // Выполняем операцию: throw new Error("Укажите корректный email").
            throw new Error("Укажите корректный email");
            // Закрываем текущий блок.
          }

          // Возвращаем результат: {.
          return {
            // Обрабатываем конструкцию: url: `https://maximacloud.online/pay/transactions/mock-${plan}.
            url: `https://maximacloud.online/pay/transactions/mock-${plan}-${devices}`,
            // Обрабатываем конструкцию: guid: `mock-${plan}-${devices}`.
            guid: `mock-${plan}-${devices}`,
            // Обрабатываем конструкцию: amount: 199.
            amount: 199,
            // Закрываем текущий блок.
          };
          // Закрываем текущий блок.
        },
        // Окно оплаты в моке существует ровно на момент открытия:
        // адрес не читается, следилка сразу останавливается.
        payment_window_url: () => null,
        // Автоподхват подписки из кабинета в моке ничего не находит.
        find_subscription_in_maxima_page: () => null,
        // Канал уведомлений («app» или «windows») уходит бэкенду.
        set_notification_channel: (args: unknown) => {
          // Выполняем операцию: requireArgs(args, ["channel"]).
          requireArgs(args, ["channel"]);

          // Возвращаем результат: null.
          return null;
          // Закрываем текущий блок.
        },
        // Рейтинги: список пуст, а после запуска замер отдаёт
        // запись без метрик — карточка показывает состояние «нет данных».
        measure_strategy_rating: (args: unknown) => {
          // Объявляем переменную input .
          const input =
            // Выполняем операцию: (.
            // Закрываем выражение или список аргументов.
            // Выполняем операцию: (args ?? {}) as {.
            // Закрываем выражение или список аргументов.
            // Выполняем операцию: (args ?? {}) as {.
            // Закрываем выражение или список аргументов.
            // Выполняем операцию: (args ?? {}) as {.
            // Закрываем выражение или список аргументов.
            // Выполняем операцию: (args ?? {}) as {.
            // Выполняем операцию: (args ?? {}) as {.
            // Выполняем операцию: (args ?? {}) as {.
            (
              (args ?? {}) as {
                // Выполняем операцию: (args ?? {}) as {.
                // Выполняем операцию: (args ?? {}) as {.
                // Выполняем операцию: (args ?? {}) as {.
                // Выполняем операцию: input?: { strategyId?: string; strategyPath?: string }.
                input?: { strategyId?: string; strategyPath?: string };
                // Закрываем текущий блок.
              }
            ).input ?? {}; // Закрываем выражение или список аргументов.

          // Проверяем условие: if (.
          if (
            // Выполняем операцию: input.strategyId === undefined ||.
            input.strategyId === undefined ||
            // Выполняем операцию: input.strategyPath === undefined.
            input.strategyPath === undefined
            // Закрываем выражение или список аргументов.
          ) {
            // Выполняем операцию: throw new Error("нет аргумента input.strategyId").
            throw new Error("нет аргумента input.strategyId");
            // Закрываем текущий блок.
          }

          // Возвращаем результат: ratingRecord(input).
          return ratingRecord(input);
          // Закрываем текущий блок.
        },
        // Выполняем операцию: get_strategy_ratings: (args: unknown) => {.
        get_strategy_ratings: (args: unknown) => {
          // Выполняем операцию: requireArgs(args, ["strategies"]).
          requireArgs(args, ["strategies"]);

          // Возвращаем результат: [].
          return [];
          // Закрываем текущий блок.
        },
        // Выполняем операцию: reset_strategy_ratings: () => true.
        reset_strategy_ratings: () => true,
        // Выполняем операцию: fetch_tariff_matrix: () => ({.
        fetch_tariff_matrix: () => ({
          // Обрабатываем конструкцию: plans: [.
          plans: [
            // Выводим текстовое содержимое в JSX.
            {
              // Обрабатываем конструкцию: id: "1m".
              id: "1m",
              // Обрабатываем конструкцию: months: 1.
              months: 1,
              // Обрабатываем конструкцию: days: 31.
              days: 31,
              // Обрабатываем конструкцию: basePrice: 199.
              basePrice: 199,
              // Обрабатываем конструкцию: highlight: "none".
              highlight: "none",
              // Закрываем текущий блок.
            },
            // Выводим текстовое содержимое в JSX.
            {
              // Обрабатываем конструкцию: id: "3m".
              id: "3m",
              // Обрабатываем конструкцию: months: 3.
              months: 3,
              // Обрабатываем конструкцию: days: 92.
              days: 92,
              // Обрабатываем конструкцию: basePrice: 399.
              basePrice: 399,
              // Обрабатываем конструкцию: highlight: "popular".
              highlight: "popular",
              // Закрываем текущий блок.
            },
            // Выводим текстовое содержимое в JSX.
            {
              // Обрабатываем конструкцию: id: "6m".
              id: "6m",
              // Обрабатываем конструкцию: months: 6.
              months: 6,
              // Обрабатываем конструкцию: days: 184.
              days: 184,
              // Обрабатываем конструкцию: basePrice: 699.
              basePrice: 699,
              // Обрабатываем конструкцию: highlight: "profitable".
              highlight: "profitable",
              // Закрываем текущий блок.
            },
            // Выводим текстовое содержимое в JSX.
            {
              // Обрабатываем конструкцию: id: "12m".
              id: "12m",
              // Обрабатываем конструкцию: months: 12.
              months: 12,
              // Обрабатываем конструкцию: days: 365.
              days: 365,
              // Обрабатываем конструкцию: basePrice: 1199.
              basePrice: 1199,
              // Обрабатываем конструкцию: highlight: "best".
              highlight: "best",
              // Закрываем текущий блок.
            },
            // Закрываем массив или коллекцию.
          ],
          // Выполняем операцию: prices: buildTariffPrices().
          prices: buildTariffPrices(),
          // Обрабатываем конструкцию: deviceCounts: [1, 3, 5, 7, 10].
          deviceCounts: [1, 3, 5, 7, 10],
          // Закрываем текущий блок.
        }),
        // Серверы теперь берёт сама Rust: подписка скачивается
        // внутри команды, и она же выбирает самый быстрый узел.
        auto_connect_vpn: () => {
          // Обрабатываем конструкцию: vpnConnected = true.
          vpnConnected = true;

          // Возвращаем результат: {.
          return {
            // Обрабатываем конструкцию: serverId: "srv_alpha".
            serverId: "srv_alpha",
            // Обрабатываем конструкцию: serverName: "Alpha".
            serverName: "Alpha",
            // Обрабатываем конструкцию: pingMs: 24.
            pingMs: 24,
            // Обрабатываем конструкцию: status: {.
            status: {
              // Обрабатываем конструкцию: installed: true.
              installed: true,
              // Обрабатываем конструкцию: running: true.
              running: true,
              // Обрабатываем конструкцию: activeServerId: "srv_alpha".
              activeServerId: "srv_alpha",
              // Обрабатываем конструкцию: uptimeSec: 0.
              uptimeSec: 0,
              // Обрабатываем конструкцию: socksPort: 12080.
              socksPort: 12080,
              // Обрабатываем конструкцию: httpPort: 12081.
              httpPort: 12081,
              // Обрабатываем конструкцию: pid: 4242.
              pid: 4242,
              // Закрываем текущий блок.
            },
            // Закрываем текущий блок.
          };
          // Закрываем текущий блок.
        },
        // Закрываем текущий блок.
      };

      // Объявляем переменную coreHandlers .
      const coreHandlers: Record<string, (args: unknown) => unknown> = {
        // Выполняем операцию: "plugin:window|is_maximized": () => false.
        "plugin:window|is_maximized": () => false,
        // Выполняем операцию: "plugin:window|is_fullscreen": () => false.
        "plugin:window|is_fullscreen": () => false,
        // Выполняем операцию: "plugin:window|scale_factor": () => 1.
        "plugin:window|scale_factor": () => 1,
        // Выполняем операцию: "plugin:window|inner_size": () => ({ width: 1280, height: 800.
        "plugin:window|inner_size": () => ({ width: 1280, height: 800 }),
        // Выполняем операцию: "plugin:window|current_monitor": () => null.
        "plugin:window|current_monitor": () => null,
        // Выполняем операцию: "plugin:window|available_monitors": () => [].
        "plugin:window|available_monitors": () => [],

        // Выполняем операцию: "plugin:path|resolve_directory": () => "C:\\Users\\e2e\\AppDat.
        "plugin:path|resolve_directory": () => "C:\\Users\\e2e\\AppData",
        // Выполняем операцию: "plugin:path|resolve_file": () =>.
        "plugin:path|resolve_file": () =>
          // Выполняем операцию: "C:\\Users\\e2e\\AppData\\config.json".
          "C:\\Users\\e2e\\AppData\\config.json",
        // Выполняем операцию: "plugin:fs|read_text_file": () =>.
        "plugin:fs|read_text_file": () =>
          // Выполняем операцию: Array.from(.
          Array.from(
            // Выполняем операцию: new TextEncoder().encode(.
            new TextEncoder().encode(
              // Выполняем операцию: JSON.stringify({ strategiesFolder, strategyUpdates: {} }).
              JSON.stringify({ strategiesFolder, strategyUpdates: {} })
              // Закрываем выражение или список аргументов.
            )
            // Закрываем выражение или список аргументов.
          ),
        // Выполняем операцию: "plugin:fs|write_text_file": () => null.
        "plugin:fs|write_text_file": () => null,
        // Выполняем операцию: "plugin:fs|exists": () => true.
        "plugin:fs|exists": () => true,
        // Выполняем операцию: "plugin:fs|mkdir": () => null.
        "plugin:fs|mkdir": () => null,
        // Выполняем операцию: "plugin:fs|read_dir": () => [].
        "plugin:fs|read_dir": () => [],
        // Выполняем операцию: "plugin:dialog|open": () => null.
        "plugin:dialog|open": () => null,
        // Выполняем операцию: "plugin:dialog|save": () => null.
        "plugin:dialog|save": () => null,
        // Выполняем операцию: "plugin:autostart|is_enabled": () => false.
        "plugin:autostart|is_enabled": () => false,
        // Выполняем операцию: "plugin:autostart|enable": () => null.
        "plugin:autostart|enable": () => null,
        // Выполняем операцию: "plugin:autostart|disable": () => null.
        "plugin:autostart|disable": () => null,
        // Закрываем текущий блок.
      };

      // Выполняем операцию: Object.assign(handlers, coreHandlers).
      Object.assign(handlers, coreHandlers);

      // Объявляем переменную eventApi .
      const eventApi: {
        // Выполняем операцию: listen: (.
        listen: (
          // Обрабатываем конструкцию: event: string.
          event: string,
          // Выполняем операцию: handler: (value: unknown) => void.
          handler: (value: unknown) => void
          // Закрываем выражение или список аргументов.
        ) => Promise<number>;
        // Выполняем операцию: unlisten: (id: number) => Promise<void>.
        unlisten: (id: number) => Promise<void>;
        // Выполняем операцию: unregisterListener: (event: string, id: number) => Promise<voi.
        unregisterListener: (event: string, id: number) => Promise<void>;
        // Выполняем операцию: emit: (event: string, payload?: unknown) => Promise<null>.
        emit: (event: string, payload?: unknown) => Promise<null>;
        // Закрываем текущий блок.
      } = {
        // Выполняем операцию: listen: async (event: string, handler: (value: unknown) => voi.
        listen: async (event: string, handler: (value: unknown) => void) => {
          // Объявляем переменную id .
          const id = nextListenerId;
          // Выполняем операцию: nextListenerId += 1.
          nextListenerId += 1;
          // Выполняем операцию: listeners.set(id, { event, handler }).
          listeners.set(id, { event, handler });

          // Проверяем условие: if (.
          if (
            // Обрабатываем конструкцию: event === "tauri://resize" ||.
            event === "tauri://resize" ||
            // Обрабатываем конструкцию: event === "tauri://scale-factor-changed".
            event === "tauri://scale-factor-changed"
            // Закрываем выражение или список аргументов.
          ) {
            // Выполняем операцию: window.setTimeout(() => {.
            window.setTimeout(() => {
              // Выполняем операцию: handler({ payload: { event, id, windowLabel: "main" } }).
              handler({ payload: { event, id, windowLabel: "main" } });
              // Закрываем текущий блок.
            }, 10);
            // Закрываем текущий блок.
          }

          // Возвращаем результат: id.
          return id;
          // Закрываем текущий блок.
        },
        // Выполняем операцию: unlisten: async (id: number) => {.
        unlisten: async (id: number) => {
          // Выполняем операцию: listeners.delete(id).
          listeners.delete(id);
          // Закрываем текущий блок.
        },
        // Tauri передаёт (event, eventId): первый аргумент — имя события,
        // а не идентификатор подписки. Раньше подписки не снимались вообще,
        // и каждое монтирование добавляло ещё одну.
        unregisterListener: async (_event: string, id: number) => {
          // Выполняем операцию: listeners.delete(id).
          listeners.delete(id);
          // Закрываем текущий блок.
        },
        // Тестам нужно доставлять события во фронтенд так же, как это
        // делает бэкенд Tauri. Раньше emit был заглушкой и события
        // tray-menu-open терялись, поэтому меню в тестах не открывалось.
        emit: async (event: string, payload?: unknown) => {
          // Выполняем операцию: dispatch(event, payload).
          dispatch(event, payload);
          // Возвращаем результат: null.
          return null;
        },
        // Закрываем текущий блок.
      };

      // Раньше plugin:event|listen был заглушкой: подписки не регистрировались,
      // а события рассылались всем слушателям разом. Из-за этого слушатель,
      // подписанный на tray-notify, получал strategy-log и падал на чужом
      // payload, что превращало успешный запуск стратегии в ошибку.
      handlers["plugin:event|listen"] = (args: unknown) => {
        // Выполняем операцию: const { event, handler } = args as {.
        const { event, handler } = args as {
          // Обрабатываем конструкцию: event: string.
          event: string;
          // Обрабатываем конструкцию: handler: number.
          handler: number;
          // Закрываем текущий блок.
        };
        // Объявляем переменную callback .
        const callback = callbacks.get(handler);

        // Проверяем условие: if (callback === undefined) {.
        if (callback === undefined) {
          // Возвращаем результат: 0.
          return 0;
          // Закрываем текущий блок.
        }

        // Возвращаем результат: eventApi.listen(event, callback).
        return eventApi.listen(event, callback);
        // Закрываем текущий блок.
      };

      // Выполняем операцию: handlers["plugin:event|unlisten"] = () => null.
      handlers["plugin:event|unlisten"] = () => null;

      // Выполняем операцию: (.
      // Закрываем выражение или список аргументов.
      // Выполняем операцию: window as unknown as Record<string, unknown>.
      // Закрываем выражение или список аргументов.
      // Выполняем операцию: window as unknown as Record<string, unknown>.
      // Закрываем выражение или список аргументов.
      // Выполняем операцию: window as unknown as Record<string, unknown>.
      // Закрываем выражение или список аргументов.
      // Выполняем операцию: window as unknown as Record<string, unknown>.
      // Выполняем операцию: window as unknown as Record<string, unknown>.
      // Выполняем операцию: window as unknown as Record<string, unknown>.
      // Выполняем операцию: window as unknown as Record<string, unknown>.
      // Выполняем операцию: window as unknown as Record<string, unknown>.
      (
        window as unknown as Record<string, unknown>
      ) // Выполняем операцию: window as unknown as Record<string, unknown>.
      .__TAURI_EVENT_PLUGIN_INTERNALS__ = eventApi; // Закрываем выражение или список аргументов.

      // Объявляем переменную recorded .
      const recorded: { command: string; args?: unknown }[] = [];

      // Выполняем операцию: (window as unknown as Record<string, unknown>).__MOCK_INVOKE_L.
      (window as unknown as Record<string, unknown>).__MOCK_INVOKE_LOG__ =
        // Выполняем операцию: recorded.
        recorded;

      // Выполняем операцию: (window as unknown as Record<string, unknown>).__TAURI_INTERNA.
      (window as unknown as Record<string, unknown>).__TAURI_INTERNALS__ = {
        // Выполняем операцию: invoke: async (command: string, args?: unknown) => {.
        invoke: async (command: string, args?: unknown) => {
          // Выполняем операцию: recorded.push({ command, args }).
          recorded.push({ command, args });

          // Объявляем переменную failures .
          const failures =
            // Закрываем выражение или список аргументов.
            // Выполняем операцию: window as unknown as {.
            // Закрываем выражение или список аргументов.
            // Выполняем операцию: window as unknown as {.
            // Закрываем выражение или список аргументов.
            // Выполняем операцию: window as unknown as {.
            // Закрываем выражение или список аргументов.
            // Выполняем операцию: window as unknown as {.
            // Выполняем операцию: window as unknown as {.
            // Выполняем операцию: window as unknown as {.
            // Выполняем операцию: window as unknown as {.
            // Выполняем операцию: window as unknown as {.
            (
              window as unknown as {
                // Выполняем операцию: window as unknown as {.
                // Выполняем операцию: __MOCK_FAIL_COMMANDS__?: string[] | Record<string, string>.
                __MOCK_FAIL_COMMANDS__?: string[] | Record<string, string>;
                // Закрываем текущий блок.
              }
            ).__MOCK_FAIL_COMMANDS__; // Закрываем выражение или список аргументов.

          // Проверяем условие: if (Array.isArray(failures) && failures.includes(command)) {.
          if (Array.isArray(failures) && failures.includes(command)) {
            // Выполняем операцию: throw new Error("Нет подключения к интернету").
            throw new Error("Нет подключения к интернету");
            // Закрываем текущий блок.
          }

          // Проверяем условие: if (failures !== undefined && !Array.isArray(failures)) {.
          if (failures !== undefined && !Array.isArray(failures)) {
            // Объявляем переменную message .
            const message = failures[command];

            // Проверяем условие: if (typeof message === "string") {.
            if (typeof message === "string") {
              // Выполняем операцию: throw new Error(message).
              throw new Error(message);
              // Закрываем текущий блок.
            }
            // Закрываем текущий блок.
          }

          // Объявляем переменную handler .
          const handler = handlers[command];

          // Проверяем условие: if (handler === undefined) {.
          if (handler === undefined) {
            // Выполняем операцию: throw new Error(`Команда не найдена в моке: ${command}`).
            throw new Error(`Команда не найдена в моке: ${command}`);
            // Закрываем текущий блок.
          }

          // Возвращаем результат: handler(args).
          return handler(args);
          // Закрываем текущий блок.
        },
        // Выполняем операцию: transformCallback: (callback: (value: unknown) => void) => {.
        transformCallback: (callback: (value: unknown) => void) => {
          // Объявляем переменную id .
          const id = nextListenerId;
          // Выполняем операцию: nextListenerId += 1.
          nextListenerId += 1;
          // Выполняем операцию: callbacks.set(id, callback).
          callbacks.set(id, callback);

          // Возвращаем результат: id.
          return id;
          // Закрываем текущий блок.
        },
        // Выполняем операцию: convertFileSrc: (path: string) => path.
        convertFileSrc: (path: string) => path,
        // Обрабатываем конструкцию: metadata: {.
        metadata: {
          // Обрабатываем конструкцию: currentWindow: { label: "main" }.
          currentWindow: { label: "main" },
          // Обрабатываем конструкцию: currentWebview: { label: "main" }.
          currentWebview: { label: "main" },
          // Закрываем текущий блок.
        },
        // Закрываем текущий блок.
      };

      // Объявляем переменную scope .
      const scope = window as unknown as Record<
        // Выполняем операцию: string.
        string,
        // Выполняем операцию: Record<string, unknown>.
        Record<string, unknown>
        // Выполняем операцию: >.
      >;

      // Объявляем переменную internals .
      const internals = scope.__TAURI_INTERNALS__;

      // Проверяем условие: if (internals === undefined) {.
      if (internals === undefined) {
        // Выполняем операцию: throw new Error("mock-tauri: внутренний объект не создан").
        throw new Error("mock-tauri: внутренний объект не создан");
        // Закрываем текущий блок.
      }

      // Выполняем операцию: (window as unknown as Record<string, unknown>).__TAURI__ = {.
      (window as unknown as Record<string, unknown>).__TAURI__ = {
        // Обрабатываем конструкцию: core: {.
        core: {
          // Обрабатываем конструкцию: invoke: internals.invoke.
          invoke: internals.invoke,
          // Закрываем текущий блок.
        },
        // Закрываем текущий блок.
      };
      // Закрываем текущий блок.
    },
    // Выводим текстовое содержимое в JSX.
    {
      // Обрабатываем конструкцию: strategiesFolder: folder.
      strategiesFolder: folder,
      // Обрабатываем конструкцию: updateAvailable: available.
      updateAvailable: available,
      // Обрабатываем конструкцию: wireguard: vpnInstalled.
      wireguard: vpnInstalled,
      // Обрабатываем конструкцию: firstRunFlag: firstRun.
      firstRunFlag: firstRun,
      // Выполняем операцию: networkStats.
      networkStats,
      // Выполняем операцию: subscriptionPresent.
      subscriptionPresent,
      // Выполняем операцию: gamesScanDelayMs.
      gamesScanDelayMs,
      // Выполняем операцию: emptyGames.
      emptyGames,
      // Закрываем текущий блок.
    }
    // Закрываем выражение или список аргументов.
  );
  // Закрываем текущий блок.
}
