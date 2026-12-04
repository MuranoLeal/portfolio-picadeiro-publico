'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { openDb } = require('../server/db');
const { createApp } = require('../server/app');
const path = require('path');

const config = { env: 'test', root: path.join(__dirname, '..') };

test('esquema: case nasce como rascunho e status inválido é recusado', () => {
  const db = openDb(':memory:');
  db.prepare("INSERT INTO cases (slug, title) VALUES ('a','A')").run();
  assert.strictEqual(db.prepare("SELECT status FROM cases WHERE slug='a'").get().status, 'draft');
  assert.throws(() => db.prepare("INSERT INTO cases (slug,title,status) VALUES ('b','B','auto')").run());
});

test('esquema: apagar case remove suas mídias', () => {
  const db = openDb(':memory:');
  db.prepare("INSERT INTO cases (id,slug,title) VALUES (1,'a','A')").run();
  db.prepare("INSERT INTO media (case_id,kind,filename) VALUES (1,'image','x.webp')").run();
  db.prepare('DELETE FROM cases WHERE id=1').run();
  assert.strictEqual(db.prepare('SELECT COUNT(*) n FROM media').get().n, 0);
});

test('servidor: /saude, home, 404 sem vazar detalhes, cabeçalhos de segurança', async () => {
  const db = openDb(':memory:');
  const server = createApp({ config, db }).listen(0);
  const base = `http://127.0.0.1:${server.address().port}`;
  try {
    assert.deepStrictEqual(await (await fetch(base + '/saude')).json(), { ok: true });
    const home = await fetch(base + '/');
    assert.strictEqual(home.status, 200);
    assert.ok(home.headers.get('content-security-policy'));
    assert.strictEqual(home.headers.get('x-powered-by'), null);
    const nf = await fetch(base + '/nao-existe');
    assert.strictEqual(nf.status, 404);
    assert.ok(!(await nf.text()).includes('node_modules'));
  } finally { server.close(); db.close(); }
});
