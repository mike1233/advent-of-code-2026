import { existsSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const root = import.meta.dirname;
const arg = process.argv[2];
console.log(arg);

// "2" → challenge-2/challenge-2.ts, "2b" → challenge-2/challenge-2b.ts
const match = arg?.match(/^(\d+)([a-z]?)$/);

if (!match) {
  const available = readdirSync(root)
    .filter((name) => /^challenge-\d+$/.test(name))
    .flatMap((dir) =>
      readdirSync(join(root, dir))
        .map((file) => file.match(/^challenge-(\d+[a-z]?)\.ts$/)?.[1])
        .filter((name) => name !== undefined),
    )
    .sort((a, b) => parseInt(a) - parseInt(b) || a.localeCompare(b));
  console.error("Usage: npm run challenge <number>[letter], e.g. 2 or 2b");
  console.error(`Available: ${available.join(", ") || "(none)"}`);
  process.exit(1);
}

const [, day, part] = match;
const file = resolve(join(root, `challenge-${day}`, `challenge-${day}${part}.ts`));

if (!existsSync(file)) {
  console.error(`Challenge ${arg} not found: ${file}`);
  process.exit(1);
}

await import(pathToFileURL(file).href);
