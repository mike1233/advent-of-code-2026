import { existsSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = import.meta.dirname;
const arg = process.argv[2];

if (!arg) {
  const available = readdirSync(root)
    .filter((name) => /^challenge-\d+$/.test(name))
    .map((name) => name.replace('challenge-', ''))
    .sort((a, b) => Number(a) - Number(b));
  console.error('Usage: npm run challenge <number>');
  console.error(`Available: ${available.join(', ') || '(none)'}`);
  process.exit(1);
}

const file = resolve(join(root, `challenge-${arg}`, `challenge-${arg}.ts`));

if (!existsSync(file)) {
  console.error(`Challenge ${arg} not found: ${file}`);
  process.exit(1);
}

await import(pathToFileURL(file).href);
