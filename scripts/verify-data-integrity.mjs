import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { sha256 } from './hash-data.mjs';

const projectRoot = fileURLToPath(new URL('../', import.meta.url));
const manifestPath = resolve(projectRoot, 'security/data-integrity.json');

export function compareDigest(bytes, expected) {
  const actual = sha256(bytes);
  return { actual, expected, matches: actual === expected };
}

export function verifyManifest(manifest, root = projectRoot) {
  if (!manifest || typeof manifest.files !== 'object' || !manifest.files) {
    throw new Error('Invalid SHA-256 baseline manifest');
  }
  const entries = Object.entries(manifest.files);
  if (!entries.length) throw new Error('No SHA-256 baselines configured');
  return entries.map(([path, expected]) => {
    if (!/^data\/[a-z0-9-]+\.json$/.test(path) || !/^[a-f0-9]{64}$/.test(expected)) {
      throw new Error('Invalid baseline entry: ' + path);
    }
    const result = compareDigest(readFileSync(resolve(root, path)), expected);
    return { path, ...result };
  });
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
  const results = verifyManifest(manifest);
  for (const result of results) {
    console.log((result.matches ? 'PASS' : 'FAIL') + '  ' + result.path);
    if (!result.matches) console.error('Expected: ' + result.expected + '\nActual:   ' + result.actual);
  }
  if (results.some(result => !result.matches)) process.exitCode = 1;
}
