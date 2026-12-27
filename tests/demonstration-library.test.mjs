import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { demonstrationLibrary } from '../src/app/pages/demonstration-library.data.ts';
test('demonstrações são únicas, locais e referenciam mídias existentes', () => {
  const studies = demonstrationLibrary.flatMap(category => category.studies);
  const files = studies.flatMap(study => study.items);
  assert.equal(demonstrationLibrary.length, 5);
  assert.equal(files.length, 30);
  assert.equal(new Set(files.map(file => file.src)).size, 30);
  assert.equal(new Set(studies.map(study => study.id)).size, studies.length);
  for (const file of files) {
    assert.ok(file.src.startsWith('/demonstracoes/biblioteca/'));
    assert.ok(existsSync(new URL('../public' + file.src, import.meta.url)), file.src);
    assert.ok(file.width > 0 && file.height > 0);
    if (file.kind === 'video') {
      assert.ok(existsSync(new URL('../public' + file.poster, import.meta.url)), file.poster);
      assert.ok(file.seconds > 0);
    }
  }
});
