'use strict';

const test = require('node:test');
const assert = require('node:assert');
const { openDb } = require('../server/db');
const Media = require('../server/db/midia-public');

function preparar() {
  const db = openDb(':memory:');
  db.prepare("INSERT INTO cases (id, slug, title) VALUES (1, 'case-a', 'Case A')").run();
  db.prepare("INSERT INTO cases (id, slug, title) VALUES (2, 'case-b', 'Case B')").run();
  return db;
}

test('mídia pública: listByCase retorna mídias do case', () => {
  const db = preparar();
  try {
    db.prepare("INSERT INTO media (id, case_id, kind, filename, alt, is_cover, position) VALUES (1, 1, 'image', 'img1.webp', 'Alt 1', 1, 0)").run();
    db.prepare("INSERT INTO media (id, case_id, kind, filename, alt, is_cover, position) VALUES (2, 1, 'video', 'vid1.mp4', 'Alt 2', 0, 1)").run();
    db.prepare("INSERT INTO media (id, case_id, kind, filename, alt, is_cover, position) VALUES (3, 2, 'image', 'img2.webp', 'Alt 3', 0, 0)").run();

    const itens = Media.listByCase(db, 1);
    assert.strictEqual(itens.length, 2);
    assert.strictEqual(itens[0].id, 1);
    assert.strictEqual(itens[1].id, 2);
    assert.strictEqual(itens[0].is_cover, 1);
    assert.strictEqual(itens[1].is_cover, 0);
  } finally {
    db.close();
  }
});

test('mídia pública: getById retorna mídia específica', () => {
  const db = preparar();
  try {
    db.prepare("INSERT INTO media (id, case_id, kind, filename, alt, is_cover, position) VALUES (1, 1, 'image', 'img1.webp', 'Alt 1', 1, 0)").run();
    db.prepare("INSERT INTO media (id, case_id, kind, filename, alt, is_cover, position) VALUES (2, 1, 'video', 'vid1.mp4', 'Alt 2', 0, 1)").run();

    const midia = Media.getById(db, 1, 2);
    assert.ok(midia);
    assert.strictEqual(midia.id, 2);
    assert.strictEqual(midia.filename, 'vid1.mp4');

    const naoExiste = Media.getById(db, 1, 999);
    assert.strictEqual(naoExiste, undefined);

    const outroCase = Media.getById(db, 2, 1);
    assert.strictEqual(outroCase, undefined);
  } finally {
    db.close();
  }
});

test('mídia pública: listByCase retorna vazio para case sem mídias', () => {
  const db = preparar();
  try {
    const itens = Media.listByCase(db, 1);
    assert.strictEqual(itens.length, 0);
  } finally {
    db.close();
  }
});
