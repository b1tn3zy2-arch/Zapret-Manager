import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
// Импортируем зависимости из модуля node:path.
import { resolve } from "node:path";

// Объявляем переменную output .
const output =
  // Выполняем операцию: process.argv[2] ??.
  process.argv[2] ??
  // Выполняем операцию: resolve(process.cwd(), "src-tauri", "installer", "upstream-tem.
  resolve(process.cwd(), "src-tauri", "installer", "upstream-template.nsi");
// Объявляем переменную pnpmDir .
const pnpmDir = resolve(process.cwd(), "node_modules", ".pnpm");

// Проверяем условие: if (!existsSync(pnpmDir)) {.
if (!existsSync(pnpmDir)) {
  // Выполняем операцию: process.stdout.write(`pnpm store not found: ${pnpmDir}\n`).
  process.stdout.write(`pnpm store not found: ${pnpmDir}\n`);
  // Выполняем операцию: process.exit(1).
  process.exit(1);
  // Закрываем текущий блок.
}

// Объявляем функцию findCliBinary.
function findCliBinary() {
  // Объявляем переменную packages .
  const packages = readdirSync(pnpmDir).filter(
    // Выполняем операцию: (name) =>.
    (name) =>
      // Выполняем операцию: name.startsWith("@tauri-apps+cli-").
      name.startsWith("@tauri-apps+cli-")
    // Закрываем выражение или список аргументов.
  );
  // Обрабатываем конструкцию: for (const pkg of packages) {.
  for (const pkg of packages) {
    // Объявляем переменную base .
    const base = resolve(pnpmDir, pkg, "node_modules");
    // Проверяем условие: if (!existsSync(base)) {.
    if (!existsSync(base)) {
      // Выполняем операцию: continue.
      continue;
      // Закрываем текущий блок.
    }
    // Объявляем переменную stack .
    const stack = [base];
    // Выполняем операцию: while (stack.length > 0) {.
    while (stack.length > 0) {
      // Объявляем переменную dir .
      const dir = stack.pop();
      // Обрабатываем конструкцию: for (const entry of readdirSync(dir, { withFileTypes: true })).
      for (const entry of readdirSync(dir, { withFileTypes: true })) {
        // Объявляем переменную path .
        const path = resolve(dir, entry.name);
        // Проверяем условие: if (entry.isDirectory()) {.
        if (entry.isDirectory()) {
          // Выполняем операцию: stack.push(path).
          stack.push(path);
          // Выполняем операцию: continue.
          continue;
          // Закрываем текущий блок.
        }
        // Проверяем условие: if (entry.name.endsWith(".node") || entry.name.endsWith(".exe".
        if (entry.name.endsWith(".node") || entry.name.endsWith(".exe")) {
          // Возвращаем результат: path.
          return path;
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

// Объявляем функцию extractTemplate.
function extractTemplate(buffer) {
  // Объявляем переменную crlf .
  const crlf = Buffer.from("Unicode true\r\nManifestDPIAware true", "latin1");
  // Объявляем переменную lf .
  const lf = Buffer.from("Unicode true\nManifestDPIAware true", "latin1");

  // Объявляем переменную start .
  let start = buffer.indexOf(crlf);
  // Проверяем условие: if (start === -1) {.
  if (start === -1) {
    // Обрабатываем конструкцию: start = buffer.indexOf(lf).
    start = buffer.indexOf(lf);
    // Закрываем текущий блок.
  }
  // Проверяем условие: if (start === -1) {.
  if (start === -1) {
    // Выполняем операцию: throw new Error(.
    throw new Error(
      // Выполняем операцию: "installer template start marker not found in the CLI binary".
      "installer template start marker not found in the CLI binary"
      // Закрываем выражение или список аргументов.
    );
    // Закрываем текущий блок.
  }

  // Объявляем переменную anchor .
  const anchor = buffer.indexOf(
    // Выполняем операцию: Buffer.from('CreateShortcut "$DESKTOP\\${PRODUCTNAME}.lnk"', ".
    Buffer.from('CreateShortcut "$DESKTOP\\${PRODUCTNAME}.lnk"', "latin1"),
    // Выполняем операцию: start.
    start
    // Закрываем выражение или список аргументов.
  );
  // Проверяем условие: if (anchor === -1) {.
  if (anchor === -1) {
    // Выполняем операцию: throw new Error("desktop shortcut block not found in the CLI b.
    throw new Error("desktop shortcut block not found in the CLI binary");
    // Закрываем текущий блок.
  }

  // Объявляем переменную endMarker .
  const endMarker = buffer.indexOf(
    // Выполняем операцию: Buffer.from("\r\nFunctionEnd", "latin1").
    Buffer.from("\r\nFunctionEnd", "latin1"),
    // Выполняем операцию: anchor.
    anchor
    // Закрываем выражение или список аргументов.
  );
  // Проверяем условие: if (endMarker === -1) {.
  if (endMarker === -1) {
    // Выполняем операцию: throw new Error(.
    throw new Error(
      // Выполняем операцию: "end of the installer template not found in the CLI binary".
      "end of the installer template not found in the CLI binary"
      // Закрываем выражение или список аргументов.
    );
    // Закрываем текущий блок.
  }

  // Возвращаем результат: (.
  return (
    // Выполняем операцию: buffer.
    buffer
      // Выполняем операцию: .subarray(start, endMarker + "\r\nFunctionEnd".length).
      .subarray(start, endMarker + "\r\nFunctionEnd".length)
      // Выполняем операцию: .toString("latin1").
      .toString("latin1")
    // Закрываем выражение или список аргументов.
  );
  // Закрываем текущий блок.
}

// Объявляем переменную binaryPath .
const binaryPath = findCliBinary();
// Проверяем условие: if (binaryPath === "") {.
if (binaryPath === "") {
  // Выполняем операцию: process.stdout.write(.
  process.stdout.write(
    // Выполняем операцию: "Tauri CLI native binary not found under node_modules/.pnpm\n".
    "Tauri CLI native binary not found under node_modules/.pnpm\n"
    // Закрываем выражение или список аргументов.
  );
  // Выполняем операцию: process.exit(1).
  process.exit(1);
  // Закрываем текущий блок.
}

// Объявляем переменную template .
const template = extractTemplate(readFileSync(binaryPath));
// Выполняем операцию: writeFileSync(output, template, "latin1").
writeFileSync(output, template, "latin1");
// Выполняем операцию: process.stdout.write(.
process.stdout.write(
  // Выполняем операцию: `upstream template: ${template.split(/\r\n/).length} lines, ${.
  `upstream template: ${template.split(/\r\n/).length} lines, ${template.length} bytes\n` +
    // Выполняем операцию: `  from ${binaryPath}\n  to   ${output}\n`.
    `  from ${binaryPath}\n  to   ${output}\n`
  // Закрываем выражение или список аргументов.
);
