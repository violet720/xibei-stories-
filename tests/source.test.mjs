import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
test('3D island has the three named Madou storefronts', () => {
 for (const [name, kind] of [['麥當勞','mcd'],['星巴克','starbucks'],['丹丹漢堡','dandan']]) {
  assert.ok(html.includes(name), name + ' sign text missing');
  assert.ok(html.includes("madouStore(g,") && html.includes("'"+kind+"');"), kind + ' model call missing');
 }
 assert.match(html,/getStorefronts:function/);
});
test('map overlay is not restricted to selected district', () => {
 assert.match(html,/var show=viewMode==='3d'&&\(!cur\|\|cur.id==='md'\)/);
});
test('inline JavaScript has valid syntax', async () => {
 const scripts=[...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(x=>x[1]).filter(Boolean);
 assert.ok(scripts.length>0);
 for(const code of scripts){
  // Script parsing without evaluating page globals.
  assert.doesNotThrow(()=>new Function(code));
 }
});
