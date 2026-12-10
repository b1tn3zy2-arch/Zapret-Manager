import { createHash } from "node:crypto";
// Выполняем операцию: import {.
import {
  // Подключаем именованный импорт existsSync.
  existsSync,
  // Подключаем именованный импорт readdirSync.
  readdirSync,
  // Подключаем именованный импорт readFileSync.
  readFileSync,
  // Подключаем именованный импорт statSync.
  statSync,
  // Подключаем именованный импорт writeFileSync.
  writeFileSync,
  // Закрываем текущий блок.
} from "node:fs";
// Импортируем зависимости из модуля node:path.
import { dirname, join, relative, resolve, sep } from "node:path";
// Импортируем зависимости из модуля node:url.
import { fileURLToPath } from "node:url";

// Объявляем константу SCRIPT_DIR.
const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
// Объявляем константу ROOT.
const ROOT = resolve(SCRIPT_DIR, "..");
// Объявляем константу RESOURCES_DIR.
const RESOURCES_DIR = join(ROOT, "src-tauri", "resources");
// Объявляем константу MANIFEST_PATH.
const MANIFEST_PATH = join(RESOURCES_DIR, "manifest.json");
// Объявляем константу VERSION_FILE.
const VERSION_FILE = join(RESOURCES_DIR, "zapret", "service.bat");
// Объявляем константу MANIFEST_NAME.
const MANIFEST_NAME = "manifest.json";

// Объявляем константу HASH_PREFIX.
const HASH_PREFIX = "sha256:";
// Объявляем константу SKIP_DIRS.
const SKIP_DIRS = new Set(["backups", "cache"]);
// .lua входит в манифест: это часть движка, и её нужно сверять и обновлять.
const TEXT_EXTENSIONS = new Set([".bat", ".txt", ".md", ".json", ".lua"]);

// Объявляем функцию isTextFile.
function isTextFile(path) {
  // Возвращаем результат: TEXT_EXTENSIONS.has(extname(path)).
  return TEXT_EXTENSIONS.has(extname(path));
  // Закрываем текущий блок.
}

// Объявляем функцию extname.
function extname(path) {
  // Объявляем переменную index .
  const index = path.lastIndexOf(".");

  // Возвращаем результат: index === -1 ? "" : path.slice(index).toLowerCase().
  return index === -1 ? "" : path.slice(index).toLowerCase();
  // Закрываем текущий блок.
}

// Объявляем функцию hashFile.
function hashFile(path) {
  // Возвращаем результат: createHash("sha256").update(readFileSync(path)).digest("hex").
  return createHash("sha256").update(readFileSync(path)).digest("hex");
  // Закрываем текущий блок.
}

// Объявляем функцию readVersion.
function readVersion() {
  // Проверяем условие: if (!existsSync(VERSION_FILE)) {.
  if (!existsSync(VERSION_FILE)) {
    // Выполняем операцию: throw new Error(`Не найден ${VERSION_FILE}`).
    throw new Error(`Не найден ${VERSION_FILE}`);
    // Закрываем текущий блок.
  }

  // Объявляем переменную match .
  const match = readFileSync(VERSION_FILE, "utf8").match(
    // Выполняем операцию: /LOCAL_VERSION=([^\r\n"]+)/.
    /LOCAL_VERSION=([^\r\n"]+)/
  );

  if (match === null || match[1] === undefined) {
    throw new Error("В service.bat нет строки LOCAL_VERSION");
  }

  return match[1].trim();
}

function walk(dir, files) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);

    if (SKIP_DIRS.has(entry)) {
      continue;
    }

    if (statSync(full).isDirectory()) {
      walk(full, files);
      continue;
    }

    files.push(full);
  }
}

function toManifestKey(path) {
  return relative(RESOURCES_DIR, path).split(sep).join("/");
}

function build() {
  if (!existsSync(RESOURCES_DIR)) {
    throw new Error(`Не найдена папка ${RESOURCES_DIR}`);
  }

  const all = [];
  walk(RESOURCES_DIR, all);

  const files = {};
  let skipped = 0;

  for (const path of all) {
    const key = toManifestKey(path);

    if (key === MANIFEST_NAME) {
      continue;
    }

    if (!isTextFile(path)) {
      skipped += 1;
      continue;
    }

    files[key] = `${HASH_PREFIX}${hashFile(path)}`;
  }

  const sorted = {};
  for (const key of Object.keys(files).sort()) {
    sorted[key] = files[key];
  }

  return {
    manifest: {
      version: readVersion(),
      generatedAt: Date.now(),
      files: sorted,
    },
    skipped,
    total: Object.keys(sorted).length,
  };
}

function main() {
  const { manifest, skipped, total } = build();

  writeFileSync(
    MANIFEST_PATH,
    `${JSON.stringify(manifest, null, 2)}\n`,
    "utf8"
  );

  process.stdout.write(
    `manifest.json: версия ${manifest.version}, ${total} файлов, ` +
      `пропущено бинарных ${skipped}\n`
  );
}

main();
