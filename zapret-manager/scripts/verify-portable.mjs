import {
  // Подключаем именованный импорт existsSync.
  existsSync,
  // Подключаем именованный импорт mkdtempSync.
  mkdtempSync,
  // Подключаем именованный импорт readFileSync.
  readFileSync,
  // Подключаем именованный импорт readdirSync.
  readdirSync,
  // Подключаем именованный импорт rmSync.
  rmSync,
  // Закрываем текущий блок.
} from "node:fs";
// Импортируем зависимости из модуля node:os.
import { tmpdir } from "node:os";
// Импортируем зависимости из модуля node:path.
import { dirname, join } from "node:path";
// Импортируем зависимости из модуля node:child_process.
import { execFileSync } from "node:child_process";
// Импортируем зависимости из модуля node:url.
import { fileURLToPath } from "node:url";

// Объявляем переменную scriptDir .
const scriptDir = dirname(fileURLToPath(import.meta.url));
// Объявляем переменную root .
const root = join(scriptDir, "..");

// Объявляем функцию resolveArchive.
function resolveArchive() {
  // Проверяем условие: if (process.argv[2] !== undefined) {.
  if (process.argv[2] !== undefined) {
    // Возвращаем результат: process.argv[2].
    return process.argv[2];
    // Закрываем текущий блок.
  }

  // Выполняем операцию: const { version } = JSON.parse(.
  const { version } = JSON.parse(
    // Выполняем операцию: readFileSync(join(root, "package.json"), "utf8").
    readFileSync(join(root, "package.json"), "utf8")
    // Закрываем выражение или список аргументов.
  );

  // Возвращаем результат: join(root, "release", `ZapretManager_${version}_x64_portable.z.
  return join(root, "release", `ZapretManager_${version}_x64_portable.zip`);
  // Закрываем текущий блок.
}

// Объявляем переменную zipPath .
const zipPath = resolveArchive();

// Проверяем условие: if (!existsSync(zipPath)) {.
if (!existsSync(zipPath)) {
  // Выполняем операцию: console.error(`portable-архив не найден: ${zipPath}`).
  console.error(`portable-архив не найден: ${zipPath}`);
  // Выполняем операцию: process.exit(1).
  process.exit(1);
  // Закрываем текущий блок.
}

// Объявляем переменную workDir .
const workDir = mkdtempSync(join(tmpdir(), "zapret-portable-"));

// Выполняем операцию: try {.
try {
  // Выполняем операцию: execFileSync(.
  execFileSync(
    // Выполняем операцию: "powershell.exe".
    "powershell.exe",
    // Выполняем операцию: [.
    [
      // Выполняем операцию: "-NoProfile".
      "-NoProfile",
      // Выполняем операцию: "-NonInteractive".
      "-NonInteractive",
      // Выполняем операцию: "-Command".
      "-Command",
      // Выполняем операцию: `Expand-Archive -Path '${zipPath}' -DestinationPath '${workDir.
      `Expand-Archive -Path '${zipPath}' -DestinationPath '${workDir}' -Force`,
      // Закрываем массив или коллекцию.
    ],
    // Выводим текстовое содержимое в JSX.
    { stdio: "inherit" }
    // Закрываем выражение или список аргументов.
  );

  // Объявляем переменную files .
  const files = readdirSync(workDir);
  // Объявляем переменную exe .
  const exe = files.find((name) => name.toLowerCase().endsWith(".exe"));

  // Проверяем условие: if (exe === undefined) {.
  if (exe === undefined) {
    // Выполняем операцию: console.error(`в архиве нет исполняемого файла: ${files.join(".
    console.error(`в архиве нет исполняемого файла: ${files.join(", ")}`);
    // Выполняем операцию: process.exit(1).
    process.exit(1);
    // Закрываем текущий блок.
  }

  // Обрабатываем конструкцию: for (const required of ["resources", "icons"]) {.
  for (const required of ["resources", "icons"]) {
    // Проверяем условие: if (!existsSync(join(workDir, required))) {.
    if (!existsSync(join(workDir, required))) {
      // Выполняем операцию: console.error(`в архиве нет каталога ${required}`).
      console.error(`в архиве нет каталога ${required}`);
      // Выполняем операцию: process.exit(1).
      process.exit(1);
      // Закрываем текущий блок.
    }
    // Закрываем текущий блок.
  }

  // Объявляем переменную exePath .
  const exePath = join(workDir, exe);

  // Выполняем операцию: console.log(`extracted: ${exePath}`).
  console.log(`extracted: ${exePath}`);

  // Объявляем переменную probe .
  const probe = `
$p = Start-Process -FilePath '${exePath}' -PassThru
Start-Sleep -Seconds 18
if ($p.HasExited) {
  Write-Output 'EXITED'
} else {
  Write-Output ('ALIVE ' + $p.Id)
  Stop-Process -Id $p.Id -Force
}
`;

  /**
   * Первый запуск на чистой машине распаковывает ресурсы и может завершиться раньше
   * окна ожидания, поэтому один ранний выход не считается дефектом сборки: попытка
   * повторяется на уже прогретом окружении. Устойчивый повторный выход — дефект.
   */
  let child = "";

  // Обрабатываем конструкцию: for (let attempt = 1; attempt <= 2; attempt += 1) {.
  for (let attempt = 1; attempt <= 2; attempt += 1) {
    // Обрабатываем конструкцию: child = execFileSync(.
    child = execFileSync(
      // Выполняем операцию: "powershell.exe".
      "powershell.exe",
      // Выполняем операцию: ["-NoProfile", "-NonInteractive", "-Command", probe].
      ["-NoProfile", "-NonInteractive", "-Command", probe],
      // Выводим текстовое содержимое в JSX.
      { encoding: "utf8" }
      // Закрываем выражение или список аргументов.
    ).trim();

    // Выполняем операцию: console.log(`попытка ${attempt}: ${child}`).
    console.log(`попытка ${attempt}: ${child}`);

    // Проверяем условие: if (child.includes("ALIVE")) {.
    if (child.includes("ALIVE")) {
      // Выполняем операцию: break.
      break;
      // Закрываем текущий блок.
    }
    // Закрываем текущий блок.
  }

  // Выполняем операцию: console.log(child.trim()).
  console.log(child.trim());

  // Объявляем переменную dataDir .
  const dataDir = join(
    // Выполняем операцию: process.env.APPDATA ?? "".
    process.env.APPDATA ?? "",
    // Выполняем операцию: "com.zapretmanager.app".
    "com.zapretmanager.app",
    // Выполняем операцию: "strategies".
    "strategies"
    // Закрываем выражение или список аргументов.
  );
  // Объявляем переменную strategies .
  const strategies = existsSync(dataDir)
    ? // Продолжаем предыдущую конструкцию.
      // Выполняем операцию: readdirSync(dataDir).filter((name) => name.endsWith(".bat")).
      readdirSync(dataDir).filter((name) => name.endsWith(".bat"))
    : // Продолжаем предыдущую конструкцию.
      // Выполняем операцию: [].
      [];

  // Выполняем операцию: console.log(`распаковано стратегий: ${strategies.length}`).
  console.log(`распаковано стратегий: ${strategies.length}`);

  // Проверяем условие: if (!child.includes("ALIVE")) {.
  if (!child.includes("ALIVE")) {
    // Выполняем операцию: console.error("portable build did not stay running").
    console.error("portable build did not stay running");
    // Выполняем операцию: process.exitCode = 1.
    process.exitCode = 1;
    // Закрываем текущий блок.
  } else if (strategies.length === 0) {
    // Выполняем операцию: console.error("portable build did not unpack bundled strategie.
    console.error("portable build did not unpack bundled strategies");
    // Выполняем операцию: process.exitCode = 1.
    process.exitCode = 1;
    // Закрываем текущий блок.
  } else {
    // Выполняем операцию: console.log("portable check passed").
    console.log("portable check passed");
    // Закрываем текущий блок.
  }
  // Закрываем текущий блок.
} finally {
  // Выполняем операцию: rmSync(workDir, { recursive: true, force: true }).
  rmSync(workDir, { recursive: true, force: true });
  // Закрываем текущий блок.
}
