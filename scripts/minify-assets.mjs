import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { transform as minifyCss } from "lightningcss";
import { minify as minifyJavaScript } from "terser";

const root = fileURLToPath(new URL("../", import.meta.url));
const assets = [
  ["css/base.css", "css/base.min.css"],
  ["css/components.css", "css/components.min.css"],
  ["css/sections.css", "css/sections.min.css"],
  ["css/responsive.css", "css/responsive.min.css"],
  ["css/sitemap.css", "css/sitemap.min.css"],
  ["js/data.js", "js/data.min.js"],
  ["js/effects.js", "js/effects.min.js"],
  ["js/app.js", "js/app.min.js"],
];

for (const [source, output] of assets) {
  const sourcePath = join(root, source);
  const outputPath = join(root, output);
  const code = await readFile(sourcePath);

  if (source.endsWith(".css")) {
    const result = minifyCss({ filename: sourcePath, code, minify: true });
    await writeFile(outputPath, result.code);
  } else {
    const result = await minifyJavaScript(code.toString());
    if (!result.code) {
      throw new Error(`JavaScript minification produced no output for ${source}`);
    }
    await writeFile(outputPath, result.code);
  }
}
