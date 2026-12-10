import { execFileSync } from "node:child_process";
// Импортируем зависимости из модуля node:crypto.
import { createHash } from "node:crypto";
// Выполняем операцию: import {.
import {
  // Подключаем именованный импорт copyFileSync.
  copyFileSync,
  // Подключаем именованный импорт existsSync.
  existsSync,
  // Подключаем именованный импорт mkdirSync.
  mkdirSync,
  // Подключаем именованный импорт readFileSync.
  readFileSync,
  // Подключаем именованный импорт readdirSync.
  readdirSync,
  // Подключаем именованный импорт rmSync.
  rmSync,
  // Подключаем именованный импорт writeFileSync.
  writeFileSync,
  // Закрываем текущий блок.
} from "node:fs";
// Импортируем зависимости из модуля node:path.
import { basename, dirname, join } from "node:path";
// Импортируем зависимости из модуля node:url.
import { fileURLToPath } from "node:url";

// Объявляем переменную scriptDir .
const scriptDir = dirname(fileURLToPath(import.meta.url));
// Объявляем переменную root .
const root = join(scriptDir, "..");
// Объявляем переменную bundleDir .
const bundleDir = join(root, "src-tauri", "target", "release", "bundle");
// Объявляем переменную stageDir .
const stageDir = join(root, "release");

// Объявляем функцию sha256.
function sha256(path) {
  // Возвращаем результат: createHash("sha256").update(readFileSync(path)).digest("hex").
  return createHash("sha256").update(readFileSync(path)).digest("hex");
  // Закрываем текущий блок.
}

// Объявляем функцию collect.
function collect(directory, extension) {
  // Проверяем условие: if (!existsSync(directory)) {.
  if (!existsSync(directory)) {
    // Возвращаем результат: [].
    return [];
    // Закрываем текущий блок.
  }

  // Объявляем переменную found .
  const found = [];

  // Обрабатываем конструкцию: for (const entry of readdirSync(directory, { withFileTypes: tr.
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    // Объявляем переменную full .
    const full = join(directory, entry.name);

    // Проверяем условие: if (entry.isDirectory()) {.
    if (entry.isDirectory()) {
      // Выполняем операцию: found.push(...collect(full, extension)).
      found.push(...collect(full, extension));
      // Закрываем текущий блок.
    } else if (entry.name.endsWith(extension)) {
      // Выполняем операцию: found.push(full).
      found.push(full);
      // Закрываем текущий блок.
    }
    // Закрываем текущий блок.
  }

  // Возвращаем результат: found.
  return found;
  // Закрываем текущий блок.
}

// На Windows встроенный cpSync падает на каталоге с обложками игр,
// поэтому копируем рекурсивно вручную.
function copyDirectory(source, target) {
  // Выполняем операцию: mkdirSync(target, { recursive: true }).
  mkdirSync(target, { recursive: true });

  // Обрабатываем конструкцию: for (const entry of readdirSync(source, { withFileTypes: true.
  for (const entry of readdirSync(source, { withFileTypes: true })) {
    // Объявляем переменную from .
    const from = join(source, entry.name);
    // Объявляем переменную to .
    const to = join(target, entry.name);

    // Проверяем условие: if (entry.isDirectory()) {.
    if (entry.isDirectory()) {
      // Выполняем операцию: copyDirectory(from, to).
      copyDirectory(from, to);
      // Закрываем текущий блок.
    } else {
      // Выполняем операцию: copyFileSync(from, to).
      copyFileSync(from, to);
      // Закрываем текущий блок.
    }
    // Закрываем текущий блок.
  }
  // Закрываем текущий блок.
}

// Объявляем функцию createPortable.
function createPortable(version) {
  // Объявляем переменную releaseDir .
  const releaseDir = join(root, "src-tauri", "target", "release");
  // Объявляем переменную exe .
  const exe = join(releaseDir, "zapret-manager.exe");
  // Объявляем переменную resources .
  const resources = join(releaseDir, "resources");

  // Проверяем условие: if (!existsSync(exe)) {.
  if (!existsSync(exe)) {
    // Выполняем операцию: console.log("portable: бинарь не найден, пропуск").
    console.log("portable: бинарь не найден, пропуск");
    // Возвращаем результат: null.
    return null;
    // Закрываем текущий блок.
  }

  // Проверяем условие: if (!existsSync(resources)) {.
  if (!existsSync(resources)) {
    // Выполняем операцию: console.error(.
    console.error(
      // Выполняем операцию: "portable: каталог resources отсутствует, сборка некорректна".
      "portable: каталог resources отсутствует, сборка некорректна"
      // Закрываем выражение или список аргументов.
    );
    // Выполняем операцию: process.exitCode = 1.
    process.exitCode = 1;
    // Возвращаем результат: null.
    return null;
    // Закрываем текущий блок.
  }

  // Объявляем переменную stage .
  const stage = join(stageDir, "portable");
  // Объявляем переменную zip .
  const zip = join(stageDir, `ZapretManager_${version}_x64_portable.zip`);

  // Выполняем операцию: rmSync(stage, { recursive: true, force: true }).
  rmSync(stage, { recursive: true, force: true });
  // Выполняем операцию: mkdirSync(stage, { recursive: true }).
  mkdirSync(stage, { recursive: true });
  // Выполняем операцию: copyFileSync(exe, join(stage, "zapret-manager.exe")).
  copyFileSync(exe, join(stage, "zapret-manager.exe"));

  // Обрабатываем конструкцию: for (const entry of ["resources", "icons"]) {.
  for (const entry of ["resources", "icons"]) {
    // Объявляем переменную source .
    const source = join(releaseDir, entry);

    // Проверяем условие: if (existsSync(source)) {.
    if (existsSync(source)) {
      // Выполняем операцию: copyDirectory(source, join(stage, entry)).
      copyDirectory(source, join(stage, entry));
      // Закрываем текущий блок.
    }
    // Закрываем текущий блок.
  }

  // Проверяем условие: if (process.platform === "win32") {.
  if (process.platform === "win32") {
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
        // Выполняем операцию: `Compress-Archive -Path '${stage}\\*' -DestinationPath '${zip}.
        `Compress-Archive -Path '${stage}\\*' -DestinationPath '${zip}' -Force`,
        // Закрываем массив или коллекцию.
      ],
      // Выводим текстовое содержимое в JSX.
      { stdio: "ignore" }
      // Закрываем выражение или список аргументов.
    );
    // Закрываем текущий блок.
  } else {
    // Выполняем операцию: execFileSync("zip", ["-qr", zip, "."], { cwd: stage, stdio: "i.
    execFileSync("zip", ["-qr", zip, "."], { cwd: stage, stdio: "ignore" });
    // Закрываем текущий блок.
  }

  // Выполняем операцию: rmSync(stage, { recursive: true, force: true }).
  rmSync(stage, { recursive: true, force: true });

  // Выполняем операцию: console.log(`portable: ${zip} (exe + resources + icons)`).
  console.log(`portable: ${zip} (exe + resources + icons)`);

  // Возвращаем результат: zip.
  return zip;
  // Закрываем текущий блок.
}

// Выполняем операцию: const { version } = JSON.parse(.
const { version } = JSON.parse(
  // Выполняем операцию: readFileSync(join(root, "package.json"), "utf8").
  readFileSync(join(root, "package.json"), "utf8")
  // Закрываем выражение или список аргументов.
);
// Объявляем переменную installers .
const installers = [
  // Выполняем операцию: ...collect(join(bundleDir, "nsis"), ".exe").
  ...collect(join(bundleDir, "nsis"), ".exe"),
  // Выполняем операцию: ...collect(join(bundleDir, "msi"), ".msi").
  ...collect(join(bundleDir, "msi"), ".msi"),
  // Закрываем массив или коллекцию.
].filter((path) => !basename(path).toLowerCase().startsWith("uninstall"));

// Проверяем условие: if (installers.length === 0) {.
if (installers.length === 0) {
  // Выполняем операцию: console.error("Установщики не найдены. Сначала выполните: pnpm.
  console.error("Установщики не найдены. Сначала выполните: pnpm tauri build");
  // Выполняем операцию: process.exit(1).
  process.exit(1);
  // Закрываем текущий блок.
}

// Выполняем операцию: mkdirSync(stageDir, { recursive: true }).
mkdirSync(stageDir, { recursive: true });

// Объявляем переменную staged .
const staged = [];

// Обрабатываем конструкцию: for (const installer of installers) {.
for (const installer of installers) {
  // Объявляем переменную target .
  const target = join(stageDir, basename(installer));
  // Выполняем операцию: copyFileSync(installer, target).
  copyFileSync(installer, target);
  // Выполняем операцию: staged.push(target).
  staged.push(target);
  // Закрываем текущий блок.
}

// Объявляем переменную portable .
const portable = createPortable(version);

// Проверяем условие: if (portable !== null) {.
if (portable !== null) {
  // Выполняем операцию: staged.push(portable).
  staged.push(portable);
  // Закрываем текущий блок.
}

// Объявляем переменную lines .
const lines = staged.map((path) => `${sha256(path)}  ${basename(path)}`);

// Выполняем операцию: writeFileSync(.
writeFileSync(
  // Выполняем операцию: join(stageDir, "SHA256SUMS.txt").
  join(stageDir, "SHA256SUMS.txt"),
  // Выполняем операцию: `${lines.join("\n")}\n`.
  `${lines.join("\n")}\n`,
  // Выполняем операцию: "utf8".
  "utf8"
  // Закрываем выражение или список аргументов.
);

// Выполняем операцию: console.log(`Версия: ${version}`).
console.log(`Версия: ${version}`);
// Обрабатываем конструкцию: for (const line of lines) {.
for (const line of lines) {
  // Выполняем операцию: console.log(`  ${line}`).
  console.log(`  ${line}`);
  // Закрываем текущий блок.
}
// Выполняем операцию: console.log(`Контрольные суммы: ${join(stageDir, "SHA256SUMS.t.
console.log(`Контрольные суммы: ${join(stageDir, "SHA256SUMS.txt")}`);
