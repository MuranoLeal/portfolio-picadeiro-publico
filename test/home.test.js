'use strict';
const test = require('node:test');
const assert = require('node:assert');
const path = require('path');
const { openDb } = require('../server/db');
const Cases = require('../server/db/cases-public');
const { publicSite } = require('../server/site');
const { createApp } = require('../server/app');

const config = { env: 'test', root: path.join(__dirname, '..') };

async function com(site, fn) {
  const db = openDb(':memory:');
  const server = createApp({ config, db, getSite: () => site }).listen(0);
  try { await fn({ db, base: `http://127.0.0.1:${server.address().port}` }); }
  finally { server.close(); db.close(); }
}
const pagina = async (base, p = '/') => { const r = await fetch(base + p); return { r, html: await r.text() }; };
function caso(db, title, category, publicado = true) {
  const slug = String(title).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60) || 'case';
  const r = db.prepare(`INSERT INTO cases (slug, title, description, category, event_date, location, context, objective, planning, experience, execution, results, status)
    VALUES (?, ?, '', ?, '', '', '', '', '', '', '', '', ?)`).run(slug, title, category, publicado ? 'published' : 'draft');
  return db.prepare('SELECT * FROM cases WHERE id = ?').get(r.lastInsertRowid);
}

test('home: estrutura, mensagem principal, CTAs e landmarks', () => com({}, async ({ base }) => {
  const { r, html } = await pagina(base);
  assert.strictEqual(r.status, 200);
  assert.match(html, /<html lang="pt-BR">/);
  assert.match(html, /<h1>Todo mundo entra na roda\.<\/h1>/);
  assert.strictEqual((html.match(/<h1/g) || []).length, 1);
  for (const t of ['Solicitar orçamento', 'Conheça nossos trabalhos', 'Pular para o conteúdo']) assert.ok(html.includes(t), t);
  for (const id of ['servicos', 'portfolio', 'orcamento', 'conteudo']) assert.ok(html.includes(`id="${id}"`), id);
  for (const tag of ['<header', '<nav aria-label="Principal"', '<main', '<footer']) assert.ok(html.includes(tag), tag);
  assert.ok(html.includes('Recreação infantil') && html.includes('Eventos corporativos') && html.includes('Entretenimento e ativações'));
}));

test('home: compatível com a CSP (sem script, estilo ou evento inline, sem recursos externos)', () => com({}, async ({ base }) => {
  const { r, html } = await pagina(base);
  assert.ok(!/<script(?![^>]*\bsrc="\/js\/home\.js")/i.test(html)); assert.strictEqual((await fetch(base + '/js/home.js')).status, 200, '/js/home.js'); assert.ok(!/\sstyle=/i.test(html)); assert.ok(!/\son[a-z]+=/i.test(html));
  assert.ok(!/(src|href)="https?:\/\/(?!wa\.me)/i.test(html));
  const csp = r.headers.get('content-security-policy');
  assert.ok(!/googleapis|gstatic/.test(csp));
  for (const f of ['/css/home.css', '/fonts/bricolage-grotesque-latin-opsz-normal.woff2', '/fonts/figtree-latin-wght-normal.woff2']) {
    assert.strictEqual((await fetch(base + f)).status, 200, f);
  }
}));

test('home: CSS cobre tema escuro, movimento reduzido e paleta aprovada', () => com({}, async ({ base }) => {
  const css = await (await fetch(base + '/css/home.css')).text();
  assert.match(css, /prefers-color-scheme:\s*dark/); assert.match(css, /prefers-reduced-motion:\s*reduce/);
  for (const cor of ['#1b1f5e', '#12154a', '#d6402b', '#f2b632', '#f4f3ef']) assert.ok(css.toLowerCase().includes(cor), cor);
  assert.ok(css.includes('Bricolage Grotesque') && css.includes('Figtree'));
}));

test('portfólio sem cases: estado vazio, sem blocos falsos e sem filtros', () => com({}, async ({ base, db }) => {
  caso(db, 'Rascunho secreto', 'festas', false);
  const { html } = await pagina(base);
  assert.match(html, /Os primeiros projetos chegam em breve/);
  assert.ok(!html.includes('Rascunho secreto')); assert.ok(!html.includes('Imagem ilustrativa'));
  assert.ok(!html.includes('class="card') && !html.includes('Filtrar por categoria'));
}));

test('portfólio: só cases publicados, link correto, escape de HTML e remoção ao despublicar', () => com({}, async ({ base, db }) => {
  const a = caso(db, 'Festa <b>Junina</b>', 'festas');
  caso(db, 'Rascunho', 'festas', false);
  let { html } = await pagina(base);
  assert.ok(html.includes(`href="/portfolio/${a.slug}"`)); assert.ok(html.includes('Festa &lt;b&gt;Junina&lt;/b&gt;'));
  assert.ok(!html.includes('Rascunho')); assert.ok(!html.includes('Os primeiros projetos'));
  assert.strictEqual((await fetch(`${base}/portfolio/${a.slug}`)).status, 200);
  db.prepare("UPDATE cases SET status = 'draft' WHERE id = ?").run(a.id);
  ({ html } = await pagina(base));
  assert.ok(!html.includes(a.slug)); assert.match(html, /Os primeiros projetos/);
}));

test('portfólio: filtros por categoria só com categorias publicadas; categoria inválida mostra tudo', () => com({}, async ({ base, db }) => {
  caso(db, 'Aniversário Um', 'festas'); caso(db, 'Convenção Dois', 'eventos-corporativos'); caso(db, 'Oficina Escondida', 'oficinas', false);
  let { html } = await pagina(base);
  assert.ok(html.includes('Filtrar por categoria') && html.includes('Aniversário Um') && html.includes('Convenção Dois'));
  assert.ok(html.includes('?categoria=festas') && html.includes('?categoria=eventos-corporativos') && !html.includes('?categoria=oficinas'));
  ({ html } = await pagina(base, '/?categoria=festas'));
  assert.ok(html.includes('Aniversário Um') && !html.includes('Convenção Dois'));
  assert.match(html, /aria-current="true">Festas/);
  ({ html } = await pagina(base, '/?categoria=oficinas'));
  assert.ok(html.includes('Aniversário Um') && html.includes('Convenção Dois'));
  ({ html } = await pagina(base, '/?categoria=%3Cscript%3E'));
  assert.ok(!html.includes('<script>') && html.includes('Aniversário Um'));
}));

test('orçamento: usa a URL configurada; sem URL não simula envio', () => com({ orcamento: { formUrl: 'https://forms.gle/exemplo' } }, async ({ base }) => {
  const { html } = await pagina(base);
  assert.match(html, /href="https:\/\/forms\.gle\/exemplo" target="_blank" rel="noopener noreferrer"/);
  assert.ok(!html.includes('estará disponível em breve'));
}).then(() => com({}, async ({ base }) => {
  const { html } = await pagina(base);
  assert.ok(html.includes('aria-disabled="true"') && html.includes('estará disponível em breve'));
  assert.ok(!/<form/i.test(html));
})));

test('configuração: URLs perigosas ou inválidas são descartadas; contatos válidos viram links', () => {
  const s = publicSite({ orcamento: { formUrl: 'javascript:alert(1)' }, contato: { whatsapp: '(11) 91234-5678', email: 'oi@exemplo.com.br', instagram: '@picadeiro.eventos' } });
  assert.strictEqual(s.orcamentoUrl, '');
  assert.strictEqual(s.whatsappUrl, 'https://wa.me/5511912345678');
  assert.strictEqual(s.emailHref, 'mailto:oi@exemplo.com.br');
  assert.strictEqual(s.instagramUrl, 'https://www.instagram.com/picadeiro.eventos/');
  const ruim = publicSite({ orcamento: { formUrl: 'data:text/html,x' }, contato: { whatsapp: '123', email: 'x"<y', instagram: 'https://evil.com/a' } });
  assert.deepStrictEqual([ruim.orcamentoUrl, ruim.whatsappUrl, ruim.emailHref, ruim.instagramUrl], ['', '', '', '']);
  assert.strictEqual(publicSite(null).nome, 'Picadeiro');
});

test('contatos aparecem só quando configurados; rodapé não inventa informações', () => com({}, async ({ base }) => {
  const { html } = await pagina(base);
  assert.ok(!html.includes('wa.me') && !html.includes('mailto:') && !html.includes('instagram.com'));
  assert.match(html, /nome provisório/); assert.ok(!/clientes atendidos|anos de mercado|depoimento de/i.test(html));
}).then(() => com({ avisosPendentes: false, agencia: { nome: 'Nome Final' }, contato: { email: 'oi@exemplo.com.br' } }, async ({ base }) => {
  const { html } = await pagina(base);
  assert.ok(!html.includes('nome provisório') && !html.includes('sujeitas à confirmação'));
  assert.match(html, /© \d{4} Nome Final/); assert.ok(html.includes('mailto:oi@exemplo.com.br'));
})));

test('painel preservado: a home não expõe link do painel e /admin retorna 404', () => com({}, async ({ base }) => {
  const { html } = await pagina(base);
  assert.ok(!html.includes('/admin'));
  const r = await fetch(base + '/admin');
  assert.strictEqual(r.status, 404);
}));
