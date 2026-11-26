/**
 * Dev-утилита: сверка RU и EN словарей в src/i18n/index.ts.
 * Проверяет: (1) все ключи RU есть в EN; (2) все ключи EN есть в RU;
 * (3) все места использования t('...') в app/ и components/ имеют ключ в обоих словарях.
 * Запуск: npx tsx scripts/check-i18n.ts
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const problems: string[] = [];

/* --- 1. Словари: регэкспом вытащим все 'ключ': 'значение' из блоков ru/en --- */
const dictSource = readFileSync(join(root, 'src', 'i18n', 'index.ts'), 'utf8');
const ruStart = dictSource.indexOf('const ru');
const enStart = dictSource.indexOf('const en');
const ruBlock = dictSource.slice(ruStart, enStart);
const enBlock = dictSource.slice(enStart);
const keyRe = /'([a-zA-Z][\w.]*)'\s*:/g;

function keysOf(block: string): Set<string> {
  const keys = new Set<string>();
  let match: RegExpExecArray | null;
  while ((match = keyRe.exec(block)) !== null) keys.add(match[1]);
  return keys;
}

const ruKeys = keysOf(ruBlock);
const enKeys = keysOf(enBlock);

for (const key of ruKeys) if (!enKeys.has(key)) problems.push(`RU-only key: ${key}`);
for (const key of enKeys) if (!ruKeys.has(key)) problems.push(`EN-only key: ${key}`);

/* --- 2. Использование t('...') по исходникам --- */
function walk(dir: string): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) out.push(...walk(full));
    else if (/\.(tsx?|ts)$/.test(entry)) out.push(full);
  }
  return out;
}

const usageRe = /\bt\(\s*'([a-zA-Z][\w.]*)'/g;
const files = [...walk(join(root, 'app')), ...walk(join(root, 'components'))];
let usages = 0;
for (const file of files) {
  const source = readFileSync(file, 'utf8');
  let match: RegExpExecArray | null;
  while ((match = usageRe.exec(source)) !== null) {
    usages++;
    const key = match[1];
    if (!ruKeys.has(key)) problems.push(`${file}: t('${key}') missing in RU dict`);
    if (!enKeys.has(key)) problems.push(`${file}: t('${key}') missing in EN dict`);
  }
}

console.log(`RU keys: ${ruKeys.size}, EN keys: ${enKeys.size}, t() usages checked: ${usages}`);
if (problems.length === 0) console.log('All i18n checks passed.');
else {
  console.log('PROBLEMS:');
  for (const problem of problems) console.log(`  ${problem}`);
  process.exitCode = 1;
}
