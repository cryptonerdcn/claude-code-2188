import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('web demo page includes footer links for X and GitHub repo', async () => {
  const html = await readFile(
    new URL('./index.html', import.meta.url),
    'utf8',
  );

  assert.match(html, /https:\/\/x\.com\/cryptonerdcn/);
  assert.match(html, /https:\/\/github\.com\/cryptonerdcn\/claude-code-2188/);
  assert.match(html, /<footer[\s\S]*<\/footer>/);
});

test('root README documents the live demo and links', async () => {
  const readme = await readFile(
    new URL('../../../README.md', import.meta.url),
    'utf8',
  );

  assert.match(readme, /Buddy TUI Demo/i);
  assert.match(readme, /https:\/\/cc2188\.vercel\.app/);
  assert.match(readme, /https:\/\/x\.com\/cryptonerdcn/);
  assert.match(readme, /https:\/\/github\.com\/cryptonerdcn\/claude-code-2188/);
});
