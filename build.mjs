import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { extname, resolve } from "node:path";

const root = resolve(".");
const out = resolve(root, "dist", "server");
const files = ["index.html", "styles.css", "script.js", "favicon.svg", "og.png"];
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png"
};

await rm(resolve(root, "dist"), { recursive: true, force: true });
await mkdir(out, { recursive: true });

const assets = {};
for (const file of files) {
  const body = await readFile(resolve(root, file));
  const route = file === "index.html" ? "/" : `/${file}`;
  assets[route] = { body: body.toString("base64"), type: types[extname(file)] };
}

const worker = `const assets=${JSON.stringify(assets)};
function decode(value){const raw=atob(value);const out=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)out[i]=raw.charCodeAt(i);return out}
export default {async fetch(request){const url=new URL(request.url);const path=url.pathname.replace(/\\/$/,"")||"/";const asset=assets[path];if(asset)return new Response(decode(asset.body),{headers:{"content-type":asset.type,"cache-control":path==="/"?"no-cache":"public, max-age=86400","x-content-type-options":"nosniff"}});return new Response("Página não encontrada",{status:404,headers:{"content-type":"text/plain; charset=utf-8"}})}};`;

await writeFile(resolve(out, "index.js"), worker);
console.log(`Build concluído: ${files.length} arquivos incorporados.`);
