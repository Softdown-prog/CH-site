import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdir, mkdtemp, readFile, writeFile, rm, access } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { galleryRouteEntries } from '../src/app/pages/demonstration-library.data.ts';
import { prepareStaticRoutes, publicRoutes } from '../scripts/prepare-static-routes.mjs';

test('static route entry points use the built Angular shell without touching media', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'softdown-routes-'));
  try {
    const html = '<html><head><base href="/"></head><body><sd-root></sd-root><script src="main-ABC.js"></script></body></html>';
    await writeFile(join(dir, 'index.html'), html);
    await mkdir(join(dir, 'demonstracoes'));
    await writeFile(join(dir, 'demonstracoes', 'preserved.txt'), 'media');
    await prepareStaticRoutes(dir);
    const routes = await readFile(new URL('../src/app/app.routes.ts', import.meta.url), 'utf8');
    assert.equal(publicRoutes.length, 8 + galleryRouteEntries.length);
    assert.match(routes,/galleryRouteEntries\.map/);
    for (const route of publicRoutes) {
      assert.ok(routes.includes("path:'" + route + "'") || galleryRouteEntries.some(entry => entry.path === route));
      assert.equal(await readFile(join(dir, route + '.html'), 'utf8'), html);
    }
    assert.equal(await readFile(join(dir, 'demonstracoes', 'preserved.txt'), 'utf8'), 'media');
    await assert.rejects(access(join(dir, 'cliente.html')));
    await assert.rejects(access(join(dir, 'checkout.html')));
  } finally { await rm(dir, { recursive: true, force: true }); }
});

test('unexpected build output fails instead of publishing invalid routes', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'softdown-routes-'));
  try {
    await writeFile(join(dir, 'index.html'), '<html>wrong build</html>');
    await assert.rejects(prepareStaticRoutes(dir), /Expected the built Angular index/);
  } finally { await rm(dir, { recursive: true, force: true }); }
});
