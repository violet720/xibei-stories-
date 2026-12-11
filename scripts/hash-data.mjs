import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
export const DATA_FILES = Object.freeze([
  'data/districts.json',
  'data/attractions.json',
  'data/stories.json',
  'data/district-relations.json'
]);

export function sha256(bytes) {
  return createHash('sha256').update(bytes).digest('hex');
}

export function hashProjectData() {
  return DATA_FILES.map((file) => {
    const raw = readFileSync(resolve(root, file));
    return { file, sha256: sha256(raw) };
  });
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  for (const item of hashProjectData()) {
    console.log(item.sha256 + '  ' + item.file);
  }
}
