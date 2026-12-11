
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parse } from 'parse5';
import { Script } from 'node:vm';

const html = readFileSync(
  new URL('../index.html', import.meta.url),
  'utf8'
);

test('3D island has the three named Madou storefronts', () => {
  for (const [name, kind] of [
    ['麥當勞', 'mcd'],
    ['星巴克', 'starbucks'],
    ['丹丹漢堡', 'dandan']
  ]) {
    assert.ok(html.includes(name), name + ' sign text missing');
    assert.ok(
      html.includes('madouStore(g,') &&
      html.includes("'" + kind + "');"),
      kind + ' model call missing'
    );
  }
  assert.match(html, /getStorefronts:function/);
});

test('map overlay is not restricted to selected district', () => {
  assert.match(
    html,
    /var show=viewMode==='3d'&&\(!cur\|\|cur.id==='md'\)/
  );
});

test('inline JavaScript has valid syntax', () => {
  const document = parse(html);
  const scripts = [];

  function visit(node) {
    if (node.tagName === 'script') {
      const attrs = node.attrs || [];
      const src = attrs.find(attr => attr.name === 'src');
      const type = attrs.find(attr => attr.name === 'type');

      const isJavaScript = !type ||
        ['text/javascript', 'application/javascript', 'module']
          .includes(type.value.toLowerCase().trim());

      if (!src && isJavaScript) {
        const code = (node.childNodes || [])
          .map(child => child.value || '')
          .join('');

        if (code.trim()) scripts.push(code);
      }
    }

    for (const child of node.childNodes || []) {
      visit(child);
    }
  }

  visit(document);

  assert.ok(scripts.length > 0);

  for (const code of scripts) {
    assert.doesNotThrow(() => new Script(code));
  }
});
