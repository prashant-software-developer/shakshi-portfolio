import { readFile } from "node:fs/promises";
import { join } from "node:path";

/** Inter Tight files for ImageResponse (Satori needs .woff/.ttf, not .woff2). */
async function loadFonts() {
  const dir = join(process.cwd(), "src/assets/fonts");
  const [light, regular, medium] = await Promise.all(
    ["300", "400", "500"].map((w) => readFile(join(dir, `InterTight-${w}.woff`))),
  );
  return [
    { name: "Inter Tight", data: light, weight: 300 as const, style: "normal" as const },
    { name: "Inter Tight", data: regular, weight: 400 as const, style: "normal" as const },
    { name: "Inter Tight", data: medium, weight: 500 as const, style: "normal" as const },
  ];
}

// Read once at module load so the image routes stay static (prerendered at build).
export const fonts = await loadFonts();
