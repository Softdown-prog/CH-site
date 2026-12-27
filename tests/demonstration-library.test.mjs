import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { demonstrationLibrary, galleryCategories, galleryRouteEntries } from '../src/app/pages/demonstration-library.data.ts';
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

test('galeria completa: seis categorias, 17 estudos e 42 mídias sem duplicação', () => {
  const studies = galleryCategories.flatMap(category => category.studies);
  const media = studies.flatMap(study => study.items);
  assert.equal(galleryCategories.length, 6);
  assert.equal(studies.length, 17);
  assert.equal(media.length, 42);
  assert.equal(new Set(media.map(item => item.src)).size, media.length);
  assert.equal(galleryRouteEntries.length, 23);
  assert.equal(new Set(galleryRouteEntries.map(entry => entry.path)).size, 23);
  for (const category of galleryCategories) {
    assert.ok(galleryRouteEntries.some(entry => entry.path === 'demonstracoes/' + category.id));
    for (const study of category.studies) {
      assert.ok(galleryRouteEntries.some(entry => entry.path === 'demonstracoes/' + category.id + '/' + study.id));
      assert.ok(study.items.length > 0);
    }
  }
});
test('toda a mídia e capas da galeria apontam para arquivos locais', () => {
  for (const category of galleryCategories) {
    assert.ok(existsSync(new URL('../public' + category.cover, import.meta.url)), category.cover);
    for (const media of category.studies.flatMap(study => study.items)) {
      for (const source of [media.src, media.poster].filter(Boolean)) {
        assert.match(source, /^\/demonstracoes\//);
        assert.ok(existsSync(new URL('../public' + source, import.meta.url)), source);
      }
    }
  }
});
