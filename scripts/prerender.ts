import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

interface ServerEntry {
  prerender(template: string): { file: string; content: string }[];
}

const dist = resolve("dist");
const serverEntry = resolve("dist-ssr/entry-server.js");

const entry = (await import(pathToFileURL(serverEntry).href)) as ServerEntry;
const template = await readFile(join(dist, "index.html"), "utf-8");

for (const { file, content } of entry.prerender(template)) {
  const target = join(dist, file);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, content);
  console.log(`prerendered ${file}`);
}
