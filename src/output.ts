import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

export function writeEntry(text: string): string {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(outputDir, { recursive: true });
  const target = join(outputDir, 'entry.txt');
  writeFileSync(target, text, { encoding: 'utf8', flag: 'w' });
  return target;
}
