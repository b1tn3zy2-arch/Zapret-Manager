import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
// Импортируем зависимости из модуля node:path.
import { dirname, resolve } from "node:path";
// Импортируем зависимости из модуля node:url.
import { fileURLToPath } from "node:url";

// Объявляем переменную scriptDir .
const scriptDir = dirname(fileURLToPath(import.meta.url));
// Объявляем переменную installerDir .
const installerDir = resolve(scriptDir, "..", "src-tauri", "installer");
// Объявляем переменную bitmapsDir .
const bitmapsDir = resolve(installerDir, "bitmaps");

// Объявляем константу BRAND_BG.
const BRAND_BG = [0x0a, 0x0a, 0x0f];
// Объявляем константу BRAND_BG_ALT.
const BRAND_BG_ALT = [0x1c, 0x1c, 0x26];
// Объявляем константу ACCENT.
const ACCENT = [0x00, 0xff, 0x88];
// Объявляем константу MUTED.
const MUTED = [0x8a, 0x8a, 0x9c];

// Объявляем константу GLYPHS.
const GLYPHS = {
  // Обрабатываем конструкцию: A: ".###./#...#/#...#/#####/#...#/#...#/#...#".
  A: ".###./#...#/#...#/#####/#...#/#...#/#...#",
  // Обрабатываем конструкцию: B: "####./#...#/#...#/####./#...#/#...#/####.".
  B: "####./#...#/#...#/####./#...#/#...#/####.",
  // Обрабатываем конструкцию: C: ".####/#..../#..../#..../#..../#..../.####".
  C: ".####/#..../#..../#..../#..../#..../.####",
  // Обрабатываем конструкцию: D: "####./#...#/#...#/#...#/#...#/#...#/####.".
  D: "####./#...#/#...#/#...#/#...#/#...#/####.",
  // Обрабатываем конструкцию: E: "#####/#..../#..../####./#..../#..../#####".
  E: "#####/#..../#..../####./#..../#..../#####",
  // Обрабатываем конструкцию: F: "#####/#..../#..../####./#..../#..../#....".
  F: "#####/#..../#..../####./#..../#..../#....",
  // Обрабатываем конструкцию: G: ".###./#...#/#..../#..##/#...#/#...#/.###.".
  G: ".###./#...#/#..../#..##/#...#/#...#/.###.",
  // Обрабатываем конструкцию: H: "#...#/#...#/#...#/#####/#...#/#...#/#...#".
  H: "#...#/#...#/#...#/#####/#...#/#...#/#...#",
  // Обрабатываем конструкцию: I: "#####/..#../..#../..#../..#../..#../#####".
  I: "#####/..#../..#../..#../..#../..#../#####",
  // Обрабатываем конструкцию: J: "..###/...#./...#./...#./...#./#..#./.##..".
  J: "..###/...#./...#./...#./...#./#..#./.##..",
  // Обрабатываем конструкцию: K: "#...#/#..#./#.#../##.../#.#../#..#./#...#".
  K: "#...#/#..#./#.#../##.../#.#../#..#./#...#",
  // Обрабатываем конструкцию: L: "#..../#..../#..../#..../#..../#..../#####".
  L: "#..../#..../#..../#..../#..../#..../#####",
  // Обрабатываем конструкцию: M: "#...#/##.##/#.#.#/#...#/#...#/#...#/#...#".
  M: "#...#/##.##/#.#.#/#...#/#...#/#...#/#...#",
  // Обрабатываем конструкцию: N: "#...#/##..#/#.#.#/#..##/#...#/#...#/#...#".
  N: "#...#/##..#/#.#.#/#..##/#...#/#...#/#...#",
  // Обрабатываем конструкцию: O: ".###./#...#/#...#/#...#/#...#/#...#/.###.".
  O: ".###./#...#/#...#/#...#/#...#/#...#/.###.",
  // Обрабатываем конструкцию: P: "####./#...#/#...#/####./#..../#..../#....".
  P: "####./#...#/#...#/####./#..../#..../#....",
  // Обрабатываем конструкцию: Q: ".###./#...#/#...#/#...#/#.#.#/#..#./.##.#".
  Q: ".###./#...#/#...#/#...#/#.#.#/#..#./.##.#",
  // Обрабатываем конструкцию: R: "####./#...#/#...#/####./#.#../#..#./#...#".
  R: "####./#...#/#...#/####./#.#../#..#./#...#",
  // Обрабатываем конструкцию: S: ".####/#..../#..../.###./....#/....#/####.".
  S: ".####/#..../#..../.###./....#/....#/####.",
  // Обрабатываем конструкцию: T: "#####/..#../..#../..#../..#../..#../..#..".
  T: "#####/..#../..#../..#../..#../..#../..#..",
  // Обрабатываем конструкцию: U: "#...#/#...#/#...#/#...#/#...#/#...#/.###.".
  U: "#...#/#...#/#...#/#...#/#...#/#...#/.###.",
  // Обрабатываем конструкцию: V: "#...#/#...#/#...#/#...#/#...#/.#.#./..#..".
  V: "#...#/#...#/#...#/#...#/#...#/.#.#./..#..",
  // Обрабатываем конструкцию: W: "#...#/#...#/#...#/#...#/#.#.#/##.##/#...#".
  W: "#...#/#...#/#...#/#...#/#.#.#/##.##/#...#",
  // Обрабатываем конструкцию: X: "#...#/#...#/.#.#./..#../.#.#./#...#/#...#".
  X: "#...#/#...#/.#.#./..#../.#.#./#...#/#...#",
  // Обрабатываем конструкцию: Y: "#...#/#...#/.#.#./..#../..#../..#../..#..".
  Y: "#...#/#...#/.#.#./..#../..#../..#../..#..",
  // Обрабатываем конструкцию: Z: "#####/....#/...#./..#../.#.../#..../#####".
  Z: "#####/....#/...#./..#../.#.../#..../#####",
  // Обрабатываем конструкцию: 0: ".###./#...#/#..##/#.#.#/##..#/#...#/.###.".
  0: ".###./#...#/#..##/#.#.#/##..#/#...#/.###.",
  // Обрабатываем конструкцию: 1: "..#../.##../..#../..#../..#../..#../.###.".
  1: "..#../.##../..#../..#../..#../..#../.###.",
  // Обрабатываем конструкцию: 2: ".###./#...#/....#/...#./..#../.#.../#####".
  2: ".###./#...#/....#/...#./..#../.#.../#####",
  // Обрабатываем конструкцию: 3: "#####/...#./..#../...#./....#/#...#/.###.".
  3: "#####/...#./..#../...#./....#/#...#/.###.",
  // Обрабатываем конструкцию: 4: "...#./..##./.#.#./#..#./#####/...#./...#.".
  4: "...#./..##./.#.#./#..#./#####/...#./...#.",
  // Обрабатываем конструкцию: 5: "#####/#..../####./....#/....#/#...#/.###.".
  5: "#####/#..../####./....#/....#/#...#/.###.",
  // Обрабатываем конструкцию: 6: "..##./.#.../#..../####./#...#/#...#/.###.".
  6: "..##./.#.../#..../####./#...#/#...#/.###.",
  // Обрабатываем конструкцию: 7: "#####/....#/...#./..#../.#.../.#.../.#...".
  7: "#####/....#/...#./..#../.#.../.#.../.#...",
  // Обрабатываем конструкцию: 8: ".###./#...#/#...#/.###./#...#/#...#/.###.".
  8: ".###./#...#/#...#/.###./#...#/#...#/.###.",
  // Обрабатываем конструкцию: 9: ".###./#...#/#...#/.####/....#/...#./.##..".
  9: ".###./#...#/#...#/.####/....#/...#./.##..",
  // Выполняем операцию: " ": "...../...../...../...../...../...../.....".
  " ": "...../...../...../...../...../...../.....",
  // Выполняем операцию: ".": "...../...../...../...../...../.##../.##..".
  ".": "...../...../...../...../...../.##../.##..",
  // Выполняем операцию: "-": "...../...../...../#####/...../...../.....".
  "-": "...../...../...../#####/...../...../.....",
  // Выполняем операцию: ":": "...../.##../.##../...../.##../.##../.....".
  ":": "...../.##../.##../...../.##../.##../.....",
  // Выполняем операцию: "/": "....#/....#/...#./..#../.#.../#..../#....".
  "/": "....#/....#/...#./..#../.#.../#..../#....",
  // Выполняем операцию: "!": "..#../..#../..#../..#../..#../...../..#..".
  "!": "..#../..#../..#../..#../..#../...../..#..",
  // Выполняем операцию: "+": "...../..#../..#../#####/..#../..#../.....".
  "+": "...../..#../..#../#####/..#../..#../.....",
  // Выполняем операцию: ",": "...../...../...../...../.##../.##../.#...".
  ",": "...../...../...../...../.##../.##../.#...",
  // Выполняем операцию: "(": "..##./.#.../#..../#..../#..../.#.../..##.".
  "(": "..##./.#.../#..../#..../#..../.#.../..##.",
  // Выполняем операцию: ")": ".##../...#./....#/....#/....#/...#./.##..".
  ")": ".##../...#./....#/....#/....#/...#./.##..",
  // Кириллица для строки «ИГРЫ» в боковой панели установщика.
  И: "#...#/#...#/#..##/#.#.#/##..#/#...#/#...#",
  // Выполняем операцию: Г: "#####/#..../#..../#..../#..../#..../#....".
  Г: "#####/#..../#..../#..../#..../#..../#....",
  // Выполняем операцию: Р: "####./#...#/#...#/####./#..../#..../#....".
  Р: "####./#...#/#...#/####./#..../#..../#....",
  // Выполняем операцию: Ы: "#....#/#....#/#....#/#....#/#....#/#....#/####.#".
  Ы: "#....#/#....#/#....#/#....#/#....#/#....#/####.#",
  // Закрываем текущий блок.
};

// Объявляем константу GLYPH_HEIGHT.
const GLYPH_HEIGHT = 7;

// Объявляем функцию glyphRows.
function glyphRows(character) {
  // Объявляем переменную key .
  const key = character.toUpperCase();
  // Объявляем переменную source .
  const source = GLYPHS[key];
  // Проверяем условие: if (!source) {.
  if (!source) {
    // Выполняем операцию: throw new Error(`glyph not found: ${JSON.stringify(character)}.
    throw new Error(`glyph not found: ${JSON.stringify(character)}`);
    // Закрываем текущий блок.
  }
  // Возвращаем результат: source.split("/").
  return source.split("/");
  // Закрываем текущий блок.
}

// «Ы» шире остальных глифов, поэтому ширина считается по самой строке.
function glyphWidth(character) {
  // Возвращаем результат: glyphRows(character)[0].length.
  return glyphRows(character)[0].length;
  // Закрываем текущий блок.
}

// Выполняем операцию: class Canvas {.
class Canvas {
  // Выполняем операцию: constructor(width, height) {.
  constructor(width, height) {
    // Выполняем операцию: this.width = width.
    this.width = width;
    // Выполняем операцию: this.height = height.
    this.height = height;
    // Выполняем операцию: this.pixels = new Uint8Array(width * height * 3).
    this.pixels = new Uint8Array(width * height * 3);
    // Закрываем текущий блок.
  }

  // Выполняем операцию: set(x, y, [r, g, b]) {.
  set(x, y, [r, g, b]) {
    // Проверяем условие: if (x < 0 || y < 0 || x >= this.width || y >= this.height) {.
    if (x < 0 || y < 0 || x >= this.width || y >= this.height) {
      // Возвращаем результат: .
      return;
      // Закрываем текущий блок.
    }
    // Объявляем переменную offset .
    const offset = (y * this.width + x) * 3;
    // Выполняем операцию: this.pixels[offset] = b.
    this.pixels[offset] = b;
    // Выполняем операцию: this.pixels[offset + 1] = g.
    this.pixels[offset + 1] = g;
    // Выполняем операцию: this.pixels[offset + 2] = r.
    this.pixels[offset + 2] = r;
    // Закрываем текущий блок.
  }

  // Выполняем операцию: blend(x, y, [r, g, b], alpha) {.
  blend(x, y, [r, g, b], alpha) {
    // Проверяем условие: if (x < 0 || y < 0 || x >= this.width || y >= this.height || a.
    if (x < 0 || y < 0 || x >= this.width || y >= this.height || alpha <= 0) {
      // Возвращаем результат: .
      return;
      // Закрываем текущий блок.
    }
    // Объявляем переменную offset .
    const offset = (y * this.width + x) * 3;
    // Выполняем операцию: this.pixels[offset] = Math.round(.
    this.pixels[offset] = Math.round(
      // Выполняем операцию: this.pixels[offset] * (1 - alpha) + b * alpha.
      this.pixels[offset] * (1 - alpha) + b * alpha
      // Закрываем выражение или список аргументов.
    );
    // Выполняем операцию: this.pixels[offset + 1] = Math.round(.
    this.pixels[offset + 1] = Math.round(
      // Выполняем операцию: this.pixels[offset + 1] * (1 - alpha) + g * alpha.
      this.pixels[offset + 1] * (1 - alpha) + g * alpha
      // Закрываем выражение или список аргументов.
    );
    // Выполняем операцию: this.pixels[offset + 2] = Math.round(.
    this.pixels[offset + 2] = Math.round(
      // Выполняем операцию: this.pixels[offset + 2] * (1 - alpha) + r * alpha.
      this.pixels[offset + 2] * (1 - alpha) + r * alpha
      // Закрываем выражение или список аргументов.
    );
    // Закрываем текущий блок.
  }

  // Выполняем операцию: fillVerticalGradient(from, to) {.
  fillVerticalGradient(from, to) {
    // Обрабатываем конструкцию: for (let y = 0; y < this.height; y += 1) {.
    for (let y = 0; y < this.height; y += 1) {
      // Объявляем переменную t .
      const t = this.height === 1 ? 0 : y / (this.height - 1);
      // Объявляем переменную color .
      const color = from.map(
        // Выполняем операцию: (value, index) =>.
        (value, index) =>
          // Выполняем операцию: Math.round(value + (to[index] - value) * t).
          Math.round(value + (to[index] - value) * t)
        // Закрываем выражение или список аргументов.
      );
      // Обрабатываем конструкцию: for (let x = 0; x < this.width; x += 1) {.
      for (let x = 0; x < this.width; x += 1) {
        // Выполняем операцию: this.set(x, y, color).
        this.set(x, y, color);
        // Закрываем текущий блок.
      }
      // Закрываем текущий блок.
    }
    // Закрываем текущий блок.
  }

  // Выполняем операцию: fillHorizontalGradient(from, to) {.
  fillHorizontalGradient(from, to) {
    // Обрабатываем конструкцию: for (let x = 0; x < this.width; x += 1) {.
    for (let x = 0; x < this.width; x += 1) {
      // Объявляем переменную t .
      const t = this.width === 1 ? 0 : x / (this.width - 1);
      // Объявляем переменную color .
      const color = from.map(
        // Выполняем операцию: (value, index) =>.
        (value, index) =>
          // Выполняем операцию: Math.round(value + (to[index] - value) * t).
          Math.round(value + (to[index] - value) * t)
        // Закрываем выражение или список аргументов.
      );
      // Обрабатываем конструкцию: for (let y = 0; y < this.height; y += 1) {.
      for (let y = 0; y < this.height; y += 1) {
        // Выполняем операцию: this.set(x, y, color).
        this.set(x, y, color);
        // Закрываем текущий блок.
      }
      // Закрываем текущий блок.
    }
    // Закрываем текущий блок.
  }

  // Выполняем операцию: fillRect(x, y, width, height, color, alpha = 1) {.
  fillRect(x, y, width, height, color, alpha = 1) {
    // Обрабатываем конструкцию: for (let dy = 0; dy < height; dy += 1) {.
    for (let dy = 0; dy < height; dy += 1) {
      // Обрабатываем конструкцию: for (let dx = 0; dx < width; dx += 1) {.
      for (let dx = 0; dx < width; dx += 1) {
        // Выполняем операцию: this.blend(x + dx, y + dy, color, alpha).
        this.blend(x + dx, y + dy, color, alpha);
        // Закрываем текущий блок.
      }
      // Закрываем текущий блок.
    }
    // Закрываем текущий блок.
  }

  // Выполняем операцию: strokeRect(x, y, width, height, color, alpha = 1) {.
  strokeRect(x, y, width, height, color, alpha = 1) {
    // Обрабатываем конструкцию: for (let dx = 0; dx < width; dx += 1) {.
    for (let dx = 0; dx < width; dx += 1) {
      // Выполняем операцию: this.blend(x + dx, y, color, alpha).
      this.blend(x + dx, y, color, alpha);
      // Выполняем операцию: this.blend(x + dx, y + height - 1, color, alpha).
      this.blend(x + dx, y + height - 1, color, alpha);
      // Закрываем текущий блок.
    }
    // Обрабатываем конструкцию: for (let dy = 0; dy < height; dy += 1) {.
    for (let dy = 0; dy < height; dy += 1) {
      // Выполняем операцию: this.blend(x, y + dy, color, alpha).
      this.blend(x, y + dy, color, alpha);
      // Выполняем операцию: this.blend(x + width - 1, y + dy, color, alpha).
      this.blend(x + width - 1, y + dy, color, alpha);
      // Закрываем текущий блок.
    }
    // Закрываем текущий блок.
  }

  // Выполняем операцию: textWidth(text, scale, tracking = 1) {.
  textWidth(text, scale, tracking = 1) {
    // Проверяем условие: if (text.length === 0) {.
    if (text.length === 0) {
      // Возвращаем результат: 0.
      return 0;
      // Закрываем текущий блок.
    }
    // Объявляем переменную width .
    let width = 0;
    // Обрабатываем конструкцию: for (const character of text) {.
    for (const character of text) {
      // Выполняем операцию: width += glyphWidth(character) * scale + tracking.
      width += glyphWidth(character) * scale + tracking;
      // Закрываем текущий блок.
    }
    // Возвращаем результат: width - tracking.
    return width - tracking;
    // Закрываем текущий блок.
  }

  // Выполняем операцию: text(x, y, value, scale, color, tracking = 1) {.
  text(x, y, value, scale, color, tracking = 1) {
    // Объявляем переменную cursor .
    let cursor = x;
    // Обрабатываем конструкцию: for (const character of value) {.
    for (const character of value) {
      // Объявляем переменную rows .
      const rows = glyphRows(character);
      // Объявляем переменную width .
      const width = rows[0].length;
      // Обрабатываем конструкцию: for (let row = 0; row < GLYPH_HEIGHT; row += 1) {.
      for (let row = 0; row < GLYPH_HEIGHT; row += 1) {
        // Обрабатываем конструкцию: for (let column = 0; column < width; column += 1) {.
        for (let column = 0; column < width; column += 1) {
          // Проверяем условие: if (rows[row][column] !== "#") {.
          if (rows[row][column] !== "#") {
            // Выполняем операцию: continue.
            continue;
            // Закрываем текущий блок.
          }
          // Выполняем операцию: this.fillRect(.
          this.fillRect(
            // Выполняем операцию: cursor + column * scale.
            cursor + column * scale,
            // Выполняем операцию: y + row * scale.
            y + row * scale,
            // Выполняем операцию: scale.
            scale,
            // Выполняем операцию: scale.
            scale,
            // Выполняем операцию: color.
            color
            // Закрываем выражение или список аргументов.
          );
          // Закрываем текущий блок.
        }
        // Закрываем текущий блок.
      }
      // Выполняем операцию: cursor += width * scale + tracking.
      cursor += width * scale + tracking;
      // Закрываем текущий блок.
    }
    // Возвращаем результат: cursor.
    return cursor;
    // Закрываем текущий блок.
  }

  // Выполняем операцию: textCentered(y, value, scale, color, tracking = 1) {.
  textCentered(y, value, scale, color, tracking = 1) {
    // Объявляем переменную x .
    const x = Math.round(
      // Выполняем операцию: (this.width - this.textWidth(value, scale, tracking)) / 2.
      (this.width - this.textWidth(value, scale, tracking)) / 2
      // Закрываем выражение или список аргументов.
    );
    // Возвращаем результат: this.text(x, y, value, scale, color, tracking).
    return this.text(x, y, value, scale, color, tracking);
    // Закрываем текущий блок.
  }

  // Выполняем операцию: logoMark(centerX, centerY, size) {.
  logoMark(centerX, centerY, size) {
    // Объявляем переменную left .
    const left = Math.round(centerX - size / 2);
    // Объявляем переменную top .
    const top = Math.round(centerY - size / 2);
    // Выполняем операцию: this.fillRect(left, top, size, size, [0x11, 0x22, 0x1a], 1).
    this.fillRect(left, top, size, size, [0x11, 0x22, 0x1a], 1);
    // Выполняем операцию: this.strokeRect(left, top, size, size, ACCENT, 1).
    this.strokeRect(left, top, size, size, ACCENT, 1);
    // Выполняем операцию: this.fillRect(left + 1, top + 1, size - 2, 1, ACCENT, 0.35).
    this.fillRect(left + 1, top + 1, size - 2, 1, ACCENT, 0.35);

    // Объявляем переменную inner .
    const inner = size - 8;
    // Объявляем переменную barHeight .
    const barHeight = Math.max(2, Math.floor(inner / 8));
    // Объявляем переменную gap .
    const gap = Math.max(2, Math.floor(inner / 10));
    // Объявляем переменную widths .
    const widths = [1, 0.72, 0.46];
    // Объявляем переменную blockHeight .
    const blockHeight = widths.length * barHeight + (widths.length - 1) * gap;
    // Объявляем переменную startY .
    const startY = Math.round(centerY - blockHeight / 2);
    // Объявляем переменную startX .
    const startX = left + 4;
    // Выполняем операцию: widths.forEach((ratio, index) => {.
    widths.forEach((ratio, index) => {
      // Выполняем операцию: this.fillRect(.
      this.fillRect(
        // Выполняем операцию: startX.
        startX,
        // Выполняем операцию: startY + index * (barHeight + gap).
        startY + index * (barHeight + gap),
        // Выполняем операцию: Math.round(inner * ratio).
        Math.round(inner * ratio),
        // Выполняем операцию: barHeight.
        barHeight,
        // Выполняем операцию: ACCENT.
        ACCENT
        // Закрываем выражение или список аргументов.
      );
      // Закрываем текущий блок.
    });
    // Закрываем текущий блок.
  }

  // Выполняем операцию: toBmp() {.
  toBmp() {
    // Выполняем операцию: const { width, height, pixels } = this.
    const { width, height, pixels } = this;
    // Объявляем переменную rowSize .
    const rowSize = Math.floor((24 * width + 31) / 32) * 4;
    // Объявляем переменную rowBytes .
    const rowBytes = 3 * width;
    // Объявляем переменную padding .
    const padding = rowSize - rowBytes;
    // Объявляем переменную dataSize .
    const dataSize = rowSize * height;
    // Объявляем переменную headerSize .
    const headerSize = 14;
    // Объявляем переменную infoSize .
    const infoSize = 40;
    // Объявляем переменную buffer .
    const buffer = Buffer.alloc(headerSize + infoSize + dataSize);

    // Выполняем операцию: buffer.write("BM", 0, "ascii").
    buffer.write("BM", 0, "ascii");
    // Выполняем операцию: buffer.writeUInt32LE(buffer.length, 2).
    buffer.writeUInt32LE(buffer.length, 2);
    // Выполняем операцию: buffer.writeUInt32LE(headerSize + infoSize, 10).
    buffer.writeUInt32LE(headerSize + infoSize, 10);
    // Выполняем операцию: buffer.writeUInt32LE(40, 14).
    buffer.writeUInt32LE(40, 14);
    // Выполняем операцию: buffer.writeInt32LE(width, 18).
    buffer.writeInt32LE(width, 18);
    // Выполняем операцию: buffer.writeInt32LE(height, 22).
    buffer.writeInt32LE(height, 22);
    // Выполняем операцию: buffer.writeUInt16LE(1, 26).
    buffer.writeUInt16LE(1, 26);
    // Выполняем операцию: buffer.writeUInt16LE(24, 28).
    buffer.writeUInt16LE(24, 28);
    // Выполняем операцию: buffer.writeUInt32LE(0, 30).
    buffer.writeUInt32LE(0, 30);
    // Выполняем операцию: buffer.writeUInt32LE(dataSize, 34).
    buffer.writeUInt32LE(dataSize, 34);
    // Выполняем операцию: buffer.writeInt32LE(2835, 38).
    buffer.writeInt32LE(2835, 38);
    // Выполняем операцию: buffer.writeInt32LE(2835, 42).
    buffer.writeInt32LE(2835, 42);

    // Объявляем переменную cursor .
    let cursor = headerSize + infoSize;
    // Обрабатываем конструкцию: for (let y = height - 1; y >= 0; y -= 1) {.
    for (let y = height - 1; y >= 0; y -= 1) {
      // Объявляем переменную row .
      const row = pixels.subarray(y * width * 3, (y + 1) * width * 3);
      // Выполняем операцию: buffer.set(row, cursor).
      buffer.set(row, cursor);
      // Выполняем операцию: cursor += rowBytes.
      cursor += rowBytes;
      // Проверяем условие: if (padding > 0) {.
      if (padding > 0) {
        // Выполняем операцию: cursor += padding.
        cursor += padding;
        // Закрываем текущий блок.
      }
      // Закрываем текущий блок.
    }

    // Возвращаем результат: buffer.
    return buffer;
    // Закрываем текущий блок.
  }
  // Закрываем текущий блок.
}

// Объявляем функцию buildWelcome.
function buildWelcome() {
  // Объявляем переменную canvas .
  const canvas = new Canvas(164, 314);
  // Выполняем операцию: canvas.fillVerticalGradient(BRAND_BG, [0x10, 0x10, 0x17]).
  canvas.fillVerticalGradient(BRAND_BG, [0x10, 0x10, 0x17]);

  // Обрабатываем конструкцию: for (let y = 0; y < canvas.height; y += 1) {.
  for (let y = 0; y < canvas.height; y += 1) {
    // Обрабатываем конструкцию: for (let x = 0; x < canvas.width; x += 1) {.
    for (let x = 0; x < canvas.width; x += 1) {
      // Объявляем переменную distance .
      const distance =
        // Выполняем операцию: Math.sqrt((x - canvas.width / 2) ** 2 + (y - 92) ** 2) / 150.
        Math.sqrt((x - canvas.width / 2) ** 2 + (y - 92) ** 2) / 150;
      // Выполняем операцию: canvas.blend(x, y, ACCENT, Math.max(0, 0.16 * (1 - distance))).
      canvas.blend(x, y, ACCENT, Math.max(0, 0.16 * (1 - distance)));
      // Закрываем текущий блок.
    }
    // Закрываем текущий блок.
  }

  // Выполняем операцию: canvas.strokeRect(0, 0, canvas.width, canvas.height, ACCENT, 0.
  canvas.strokeRect(0, 0, canvas.width, canvas.height, ACCENT, 0.55);
  // Выполняем операцию: canvas.logoMark(canvas.width / 2, 96, 84).
  canvas.logoMark(canvas.width / 2, 96, 84);

  // Выполняем операцию: canvas.textCentered(150, "ZAPRET", 3, [0xff, 0xff, 0xff], 2).
  canvas.textCentered(150, "ZAPRET", 3, [0xff, 0xff, 0xff], 2);
  // Выполняем операцию: canvas.textCentered(176, "MANAGER", 3, ACCENT, 2).
  canvas.textCentered(176, "MANAGER", 3, ACCENT, 2);

  // Выполняем операцию: canvas.fillRect(24, 212, canvas.width - 48, 1, ACCENT, 0.35).
  canvas.fillRect(24, 212, canvas.width - 48, 1, ACCENT, 0.35);

  // Объявляем переменную features .
  const features = ["DISCORD", "YOUTUBE", "ИГРЫ"];
  // Объявляем переменную featureY .
  let featureY = 226;
  // Обрабатываем конструкцию: for (const feature of features) {.
  for (const feature of features) {
    // Выполняем операцию: canvas.text(18, featureY, feature, 1, MUTED, 1).
    canvas.text(18, featureY, feature, 1, MUTED, 1);
    // Выполняем операцию: featureY += 12.
    featureY += 12;
    // Закрываем текущий блок.
  }

  // Выполняем операцию: canvas.fillRect(18, 276, canvas.width - 36, 1, [0x2a, 0x2a, 0x.
  canvas.fillRect(18, 276, canvas.width - 36, 1, [0x2a, 0x2a, 0x36], 1);
  // Выполняем операцию: canvas.text(18, 284, "VERSION 1.1.0", 1, ACCENT, 1).
  canvas.text(18, 284, "VERSION 1.0.2", 1, ACCENT, 1);
  // Выполняем операцию: canvas.text(18, 296, "WIN10+ X64", 1, MUTED, 1).
  canvas.text(18, 296, "WIN10+ X64", 1, MUTED, 1);

  // Возвращаем результат: canvas.
  return canvas;
  // Закрываем текущий блок.
}

// Объявляем функцию buildHeader.
function buildHeader() {
  // Объявляем переменную canvas .
  const canvas = new Canvas(150, 57);
  // Выполняем операцию: canvas.fillHorizontalGradient(BRAND_BG, BRAND_BG_ALT).
  canvas.fillHorizontalGradient(BRAND_BG, BRAND_BG_ALT);
  // Выполняем операцию: canvas.fillRect(0, 0, canvas.width, 1, ACCENT, 0.6).
  canvas.fillRect(0, 0, canvas.width, 1, ACCENT, 0.6);
  // Выполняем операцию: canvas.fillRect(.
  canvas.fillRect(
    // Выполняем операцию: 0.
    0,
    // Выполняем операцию: canvas.height - 1.
    canvas.height - 1,
    // Выполняем операцию: canvas.width.
    canvas.width,
    // Выполняем операцию: 1.
    1,
    // Выполняем операцию: [0x00, 0xff, 0x88].
    [0x00, 0xff, 0x88],
    // Выполняем операцию: 0.15.
    0.15
    // Закрываем выражение или список аргументов.
  );

  // Выполняем операцию: canvas.logoMark(26, 28, 30).
  canvas.logoMark(26, 28, 30);
  // Выполняем операцию: canvas.text(50, 14, "ZAPRET", 2, [0xff, 0xff, 0xff], 1).
  canvas.text(50, 14, "ZAPRET", 2, [0xff, 0xff, 0xff], 1);
  // Выполняем операцию: canvas.text(50, 32, "MANAGER", 2, ACCENT, 1).
  canvas.text(50, 32, "MANAGER", 2, ACCENT, 1);
  // Выполняем операцию: canvas.text(50, 47, "DPI BYPASS 1.1.0", 1, MUTED, 1).
  canvas.text(50, 47, "DPI BYPASS 1.0.2", 1, MUTED, 1);

  // Возвращаем результат: canvas.
  return canvas;
  // Закрываем текущий блок.
}

// Объявляем функцию verifyInstallerIcon.
function verifyInstallerIcon() {
  // Объявляем переменную iconPath .
  const iconPath = resolve(installerDir, "..", "icons", "icon.ico");
  // Объявляем переменную buffer .
  const buffer = readFileSync(iconPath);
  // Объявляем переменную count .
  const count = buffer.readUInt16LE(4);
  // Объявляем переменную sizes .
  const sizes = [];
  // Обрабатываем конструкцию: for (let index = 0; index < count; index += 1) {.
  for (let index = 0; index < count; index += 1) {
    // Объявляем переменную offset .
    const offset = 6 + index * 16;
    // Объявляем переменную width .
    const width = buffer[offset] === 0 ? 256 : buffer[offset];
    // Объявляем переменную height .
    const height = buffer[offset + 1] === 0 ? 256 : buffer[offset + 1];
    // Выполняем операцию: sizes.push(`${width}x${height}`).
    sizes.push(`${width}x${height}`);
    // Закрываем текущий блок.
  }
  // Возвращаем результат: { path: iconPath, sizes }.
  return { path: iconPath, sizes };
  // Закрываем текущий блок.
}

// Выполняем операцию: mkdirSync(bitmapsDir, { recursive: true }).
mkdirSync(bitmapsDir, { recursive: true });

// Объявляем переменную targets .
const targets = [
  // Выводим текстовое содержимое в JSX.
  { name: "welcome.bmp", canvas: buildWelcome() },
  // Выводим текстовое содержимое в JSX.
  { name: "header.bmp", canvas: buildHeader() },
  // Закрываем массив или коллекцию.
];

// Обрабатываем конструкцию: for (const target of targets) {.
for (const target of targets) {
  // Объявляем переменную buffer .
  const buffer = target.canvas.toBmp();
  // Объявляем переменную path .
  const path = resolve(bitmapsDir, target.name);
  // Выполняем операцию: writeFileSync(path, buffer).
  writeFileSync(path, buffer);
  // Выполняем операцию: process.stdout.write(.
  process.stdout.write(
    // Выполняем операцию: `${target.name}: ${target.canvas.width}x${target.canvas.height.
    `${target.name}: ${target.canvas.width}x${target.canvas.height} 24-bit, ${buffer.length} bytes -> ${path}\n`
    // Закрываем выражение или список аргументов.
  );
  // Закрываем текущий блок.
}

// Объявляем переменную icon .
const icon = verifyInstallerIcon();
// Выполняем операцию: process.stdout.write(.
process.stdout.write(
  // Выполняем операцию: `installer icon: ${icon.sizes.join(", ")} (${icon.path})\n`.
  `installer icon: ${icon.sizes.join(", ")} (${icon.path})\n`
  // Закрываем выражение или список аргументов.
);
