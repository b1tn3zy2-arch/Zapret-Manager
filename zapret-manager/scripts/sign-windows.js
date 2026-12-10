import { existsSync, readdirSync } from "node:fs";
// Импортируем зависимости из модуля node:path.
import { resolve } from "node:path";
// Импортируем зависимости из модуля node:child_process.
import { spawnSync } from "node:child_process";

// Объявляем переменную profile .
const profile =
  // Выполняем операцию: process.env.TAURI_PROFILE === undefined.
  process.env.TAURI_PROFILE === undefined
    ? // Продолжаем предыдущую конструкцию.
      // Выполняем операцию: "release".
      "release"
    : // Продолжаем предыдущую конструкцию.
      // Выполняем операцию: process.env.TAURI_PROFILE.
      process.env.TAURI_PROFILE;
// Объявляем переменную bundleDir .
const bundleDir = resolve(
  // Выполняем операцию: process.cwd().
  process.cwd(),
  // Выполняем операцию: "src-tauri".
  "src-tauri",
  // Выполняем операцию: "target".
  "target",
  // Выполняем операцию: profile.
  profile,
  // Выполняем операцию: "bundle".
  "bundle",
  // Выполняем операцию: "nsis".
  "nsis"
  // Закрываем выражение или список аргументов.
);
// Объявляем переменную signingDir .
const signingDir = resolve(process.cwd(), ".signing");

// Объявляем переменную certificate .
const certificate = process.env.CERTIFICATE_PATH ?? "";
// Объявляем переменную password .
const password = process.env.CERTIFICATE_PASSWORD ?? "";
// Объявляем переменную timestampUrl .
const timestampUrl =
  // Выполняем операцию: process.env.CERTIFICATE_TIMESTAMP_URL ?? "http://timestamp.dig.
  process.env.CERTIFICATE_TIMESTAMP_URL ?? "http://timestamp.digicert.com";

// Объявляем переменную signtool .
const signtool = process.env.SIGNTOOL_PATH ?? findSignTool();

// Объявляем функцию findSignTool.
function findSignTool() {
  // Проверяем условие: if (process.platform !== "win32") {.
  if (process.platform !== "win32") {
    // Возвращаем результат: "".
    return "";
    // Закрываем текущий блок.
  }
  // Объявляем переменную roots .
  const roots = [
    // Выполняем операцию: process.env["ProgramFiles(x86)"].
    process.env["ProgramFiles(x86)"],
    // Выполняем операцию: process.env.ProgramFiles.
    process.env.ProgramFiles,
    // Выполняем операцию: process.env.LOCALAPPDATA.
    process.env.LOCALAPPDATA,
    // Закрываем массив или коллекцию.
  ].filter((value) => typeof value === "string" && value !== "");

  // Обрабатываем конструкцию: for (const root of roots) {.
  for (const root of roots) {
    // Объявляем переменную kit .
    const kit = resolve(root, "Windows Kits", "10", "bin");
    // Проверяем условие: if (!existsSync(kit)) {.
    if (!existsSync(kit)) {
      // Выполняем операцию: continue.
      continue;
      // Закрываем текущий блок.
    }
    // Объявляем переменную versions .
    const versions = readdirSync(kit)
      // Выполняем операцию: .filter((name) => /^10\./.test(name)).
      .filter((name) => /^10\./.test(name))
      // Выполняем операцию: .sort().
      .sort()
      // Выполняем операцию: .reverse().
      .reverse();
    // Обрабатываем конструкцию: for (const version of versions) {.
    for (const version of versions) {
      // Обрабатываем конструкцию: for (const arch of ["x64", "x86"]) {.
      for (const arch of ["x64", "x86"]) {
        // Объявляем переменную candidate .
        const candidate = resolve(kit, version, arch, "signtool.exe");
        // Проверяем условие: if (existsSync(candidate)) {.
        if (existsSync(candidate)) {
          // Возвращаем результат: candidate.
          return candidate;
          // Закрываем текущий блок.
        }
        // Закрываем текущий блок.
      }
      // Закрываем текущий блок.
    }
    // Закрываем текущий блок.
  }
  // Возвращаем результат: "".
  return "";
  // Закрываем текущий блок.
}

// Объявляем функцию listArtifacts.
function listArtifacts() {
  // Проверяем условие: if (!existsSync(bundleDir)) {.
  if (!existsSync(bundleDir)) {
    // Возвращаем результат: [].
    return [];
    // Закрываем текущий блок.
  }
  // Возвращаем результат: readdirSync(bundleDir).
  return (
    // Выполняем операцию: readdirSync(bundleDir).
    readdirSync(bundleDir)
      // Выполняем операцию: .filter((name) => name.toLowerCase().endsWith(".exe")).
      .filter((name) => name.toLowerCase().endsWith(".exe"))
      // Выполняем операцию: .map((name) => resolve(bundleDir, name)).
      .map((name) => resolve(bundleDir, name))
    // Закрываем выражение или список аргументов.
  );
  // Закрываем текущий блок.
}

// Проверяем условие: if (!existsSync(bundleDir)) {.
if (!existsSync(bundleDir)) {
  // Выполняем операцию: process.stdout.write(.
  process.stdout.write(
    // Выполняем операцию: `bundle directory not found: ${bundleDir}\nrun \`pnpm tauri bu.
    `bundle directory not found: ${bundleDir}\nrun \`pnpm tauri build\` first\n`
    // Закрываем выражение или список аргументов.
  );
  // Выполняем операцию: process.exit(1).
  process.exit(1);
  // Закрываем текущий блок.
}

// Объявляем переменную artifacts .
const artifacts = listArtifacts();
// Проверяем условие: if (artifacts.length === 0) {.
if (artifacts.length === 0) {
  // Выполняем операцию: process.stdout.write(`no .exe artifacts in ${bundleDir}\n`).
  process.stdout.write(`no .exe artifacts in ${bundleDir}\n`);
  // Выполняем операцию: process.exit(1).
  process.exit(1);
  // Закрываем текущий блок.
}

// Проверяем условие: if (certificate === "" || !existsSync(certificate)) {.
if (certificate === "" || !existsSync(certificate)) {
  // Выполняем операцию: process.stdout.write("certificate not provided, nothing to sig.
  process.stdout.write("certificate not provided, nothing to sign\n");
  // Выполняем операцию: process.stdout.write(.
  process.stdout.write(
    // Выполняем операцию: "set CERTIFICATE_PATH and CERTIFICATE_PASSWORD to sign the ins.
    "set CERTIFICATE_PATH and CERTIFICATE_PASSWORD to sign the installer\n"
    // Закрываем выражение или список аргументов.
  );
  // Выполняем операцию: process.stdout.write(.
  process.stdout.write(
    // Выполняем операцию: `expected certificate path: ${resolve(signingDir, "certificate.
    `expected certificate path: ${resolve(signingDir, "certificate.pfx")}\n`
    // Закрываем выражение или список аргументов.
  );
  // Обрабатываем конструкцию: for (const artifact of artifacts) {.
  for (const artifact of artifacts) {
    // Выполняем операцию: process.stdout.write(`  unsigned: ${artifact}\n`).
    process.stdout.write(`  unsigned: ${artifact}\n`);
    // Закрываем текущий блок.
  }
  // Выполняем операцию: process.exit(0).
  process.exit(0);
  // Закрываем текущий блок.
}

// Проверяем условие: if (signtool === "") {.
if (signtool === "") {
  // Выполняем операцию: process.stdout.write("signtool.exe not found, install the Wind.
  process.stdout.write("signtool.exe not found, install the Windows SDK\n");
  // Выполняем операцию: process.exit(1).
  process.exit(1);
  // Закрываем текущий блок.
}

// Объявляем переменную failed .
let failed = false;
// Обрабатываем конструкцию: for (const artifact of artifacts) {.
for (const artifact of artifacts) {
  // Выполняем операцию: process.stdout.write(`signing ${artifact}\n`).
  process.stdout.write(`signing ${artifact}\n`);
  // Объявляем переменную args .
  const args = [
    // Выполняем операцию: "sign".
    "sign",
    // Выполняем операцию: "/fd".
    "/fd",
    // Выполняем операцию: "SHA256".
    "SHA256",
    // Выполняем операцию: "/tr".
    "/tr",
    // Выполняем операцию: timestampUrl.
    timestampUrl,
    // Выполняем операцию: "/td".
    "/td",
    // Выполняем операцию: "SHA256".
    "SHA256",
    // Выполняем операцию: "/f".
    "/f",
    // Выполняем операцию: certificate.
    certificate,
    // Выполняем операцию: ...(password === "" ? [] : ["/p", password]).
    ...(password === "" ? [] : ["/p", password]),
    // Выполняем операцию: artifact.
    artifact,
    // Закрываем массив или коллекцию.
  ];
  // Объявляем переменную result .
  const result = spawnSync(signtool, args, { stdio: "inherit", shell: false });
  // Проверяем условие: if (result.status !== 0) {.
  if (result.status !== 0) {
    // Обрабатываем конструкцию: failed = true.
    failed = true;
    // Выполняем операцию: continue.
    continue;
    // Закрываем текущий блок.
  }

  // Объявляем переменную verify .
  const verify = spawnSync(signtool, ["verify", "/pa", artifact], {
    // Обрабатываем конструкцию: stdio: "inherit".
    stdio: "inherit",
    // Обрабатываем конструкцию: shell: false.
    shell: false,
    // Закрываем текущий блок.
  });
  // Выполняем операцию: process.stdout.write(`verified: ${artifact} (exit ${verify.sta.
  process.stdout.write(`verified: ${artifact} (exit ${verify.status ?? 1})\n`);
  // Проверяем условие: if (verify.status !== 0) {.
  if (verify.status !== 0) {
    // Обрабатываем конструкцию: failed = true.
    failed = true;
    // Закрываем текущий блок.
  }
  // Закрываем текущий блок.
}

// Выполняем операцию: process.exit(failed ? 1 : 0).
process.exit(failed ? 1 : 0);
