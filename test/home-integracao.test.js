
'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const { openDb } = require('../server/db');
const { createApp } = require('../server/app');

test('home: exibe cases publicados, oculta rascunhos e usa configuração do site', async () => {
  const db = openDb(':memory:');
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'picadeiro-home-'));
  const siteConfigPath = path.join(tempDir, 'site.config.json');
  const uploadDir = path.join(tempDir, 'uploads');
  fs.mkdirSync(uploadDir);

  fs.writeFileSync(siteConfigPath, JSON.stringify({
    agencia: {
      nome: 'Picadeiro Teste',
      frase: 'Eventos com criatividade'
    },
    orcamento: {
      formUrl: 'https://docs.google.com/forms/d/e/teste/viewform'
    },
    contato: {}
  }));

  const config = {
    env: 'test',
    root: path.join(__dirname, '..'),
    uploadDir,
    siteConfigPath,
    sessionSecret: 'segredo-de-teste-com-mais-de-32-caracteres'
  };

  const publicado = db.prepare(`
    INSERT INTO cases (slug, title, category, status, published_at)
    VALUES (?, ?, ?, 'published', datetime('now'))
  `).run('festa-publicada', 'Festa publicada de teste', 'festas');

  const draft = db.prepare(`
    INSERT INTO cases (slug, title, status)
    VALUES (?, ?, 'draft')
  `).run('rascunho-privado', 'Rascunho que não deve aparecer');

  db.prepare(`
    INSERT INTO cases (slug, title, category, status, published_at)
    VALUES ('sem-capa', 'Case sem capa', 'festas', 'published', datetime('now'))
  `).run();

  db.prepare(`
    INSERT INTO media (case_id, kind, filename, alt, is_cover, position)
    VALUES (?, 'image', 'capa-antiga.webp', 'Capa antiga', 0, 0)
  `).run(Number(publicado.lastInsertRowid));
  const capa = db.prepare(`
    INSERT INTO media (case_id, kind, filename, alt, is_cover, position)
    VALUES (?, 'image', 'capa-atual.webp', 'Capa escolhida', 1, 1)
  `).run(Number(publicado.lastInsertRowid));
  const capaRascunho = db.prepare(`
    INSERT INTO media (case_id, kind, filename, alt, is_cover, position)
    VALUES (?, 'image', 'capa-privada.webp', 'Capa privada', 1, 0)
  `).run(Number(draft.lastInsertRowid));
  fs.writeFileSync(path.join(uploadDir, 'capa-atual.webp'), 'conteudo-publico');
  fs.writeFileSync(path.join(uploadDir, 'capa-privada.webp'), 'conteudo-privado');

  const server = createApp({ config, db }).listen(0);
  const base = `http://127.0.0.1:${server.address().port}`;

  try {
    const response = await fetch(base + '/');
    const html = await response.text();

    assert.equal(response.status, 200);
    assert.match(html, /Picadeiro Teste/);
    assert.match(html, /Eventos com criatividade/);
    assert.match(html, /Festa publicada de teste/);
    assert.match(html, /\/portfolio\/festa-publicada/);
    assert.match(
      html,
      new RegExp(`/portfolio/festa-publicada/midias/${capa.lastInsertRowid}/arquivo`)
    );
    assert.match(html, /alt="Capa escolhida"/);
    assert.match(html, /Case sem capa/);
    assert.match(html, /has-motif/);
    assert.match(html, /data-filter="festas"/);
    assert.match(html, /data-category="festas"/);
    assert.doesNotMatch(html, /Rascunho que não deve aparecer/);
    assert.doesNotMatch(html, /Capa privada/);
    assert.match(html, /docs\.google\.com\/forms/);
    assert.match(html, /data-theme-toggle/);
    assert.match(html, /aria-label="Alternar tema claro e escuro"/);
    assert.match(html, /data-theme-icon="light"/);
    assert.match(html, /data-theme-icon="dark"/);
    assert.doesNotMatch(html, /data-theme-label/);
    assert.ok(
      html.indexOf('/js/home.js') < html.indexOf('/css/home.css'),
      'O script de tema deve ser carregado antes da folha de estilos.'
    );

    const capaResponse = await fetch(
      `${base}/portfolio/festa-publicada/midias/${capa.lastInsertRowid}/arquivo`
    );
    assert.equal(capaResponse.status, 200);
    assert.equal(await capaResponse.text(), 'conteudo-publico');

    const caseResponse = await fetch(base + '/portfolio/festa-publicada');
    assert.equal(caseResponse.status, 200);
    const caseHtml = await caseResponse.text();
    assert.match(caseHtml, /href="\/#portfolio">← Voltar aos projetos<\/a>/);

    const draftResponse = await fetch(base + '/portfolio/rascunho-privado');
    assert.equal(draftResponse.status, 404);
    const draftMediaResponse = await fetch(
      `${base}/portfolio/rascunho-privado/midias/${capaRascunho.lastInsertRowid}/arquivo`
    );
    assert.equal(draftMediaResponse.status, 404);
  } finally {
    await new Promise((resolve, reject) => {
      server.close((error) => error ? reject(error) : resolve());
    });

    db.close();
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
});

test('home: mostra estado vazio ilustrado com chamada para orçamento', async () => {
  const db = openDb(':memory:');
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'picadeiro-home-vazia-'));
  const siteConfigPath = path.join(tempDir, 'site.config.json');
  fs.writeFileSync(siteConfigPath, JSON.stringify({ agencia: {}, contato: {} }));

  const config = {
    env: 'test',
    root: path.join(__dirname, '..'),
    siteConfigPath,
    sessionSecret: 'segredo-de-teste-com-mais-de-32-caracteres'
  };

  const server = createApp({ config, db }).listen(0);
  const base = `http://127.0.0.1:${server.address().port}`;

  try {
    const response = await fetch(base + '/');
    const html = await response.text();

    assert.equal(response.status, 200);
    assert.match(html, /class="empty-portfolio"/);
    assert.match(html, /class="empty-art"/);
    assert.match(html, /Solicitar orçamento/);
    assert.doesNotMatch(html, /class="portfolio-card"/);
  } finally {
    await new Promise((resolve, reject) => {
      server.close((error) => error ? reject(error) : resolve());
    });

    db.close();
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
});
