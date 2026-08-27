import { copyFile, mkdir, rm } from "node:fs/promises";
import { resolve } from "node:path";

const root = resolve(".");
const out = resolve(root, "public");
const files = ["index.html", "styles.css", "script.js", "favicon.svg", "og.png"];

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });

for (const file of files) {
  await copyFile(resolve(root, file), resolve(out, file));
}

console.log(`Build concluído: ${files.length} arquivos copiados para public/.`);
