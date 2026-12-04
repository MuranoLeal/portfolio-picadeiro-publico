
'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const {
  whatsappUrl,
  ehLinkAdministrativo,
  validarConfigAdmin,
} = require('../server/site');

test('WhatsApp gera URL com mensagem codificada', () => {
  assert.strictEqual(
    whatsappUrl('55 (11) 99999-9999', 'Olá!'),
    'https://wa.me/5511999999999?text=Ol%C3%A1!'
  );
});

test('WhatsApp rejeita números inválidos', () => {
  assert.strictEqual(whatsappUrl('123'), '');
  assert.strictEqual(whatsappUrl(''), '');
});

test('links administrativos e domínios externos são bloqueados', () => {
  assert.strictEqual(ehLinkAdministrativo('https://exemplo.com/admin'), true);
  assert.strictEqual(ehLinkAdministrativo('https://exemplo.com/login'), true);
  assert.strictEqual(ehLinkAdministrativo('https://docs.google.com/spreadsheets/d/123'), true);
  assert.strictEqual(ehLinkAdministrativo('https://exemplo.com/formulario'), true);
});


test('links públicos do Google Forms são aceitos', () => {
  assert.strictEqual(ehLinkAdministrativo('https://forms.gle/AbCd123'), false);
  assert.strictEqual(
    ehLinkAdministrativo('https://docs.google.com/forms/d/e/123/viewform'),
    false
  );
  assert.strictEqual(
    ehLinkAdministrativo('https://docs.google.com/forms/u/0/d/123/viewform'),
    false
  );
});

test('links de edição e respostas do Forms são bloqueados', () => {
  assert.strictEqual(ehLinkAdministrativo('https://docs.google.com/forms/d/123/edit'), true);
  assert.strictEqual(ehLinkAdministrativo('https://docs.google.com/forms/d/123/viewform/edit'), true);
  assert.strictEqual(ehLinkAdministrativo('https://docs.google.com/forms/d/123/responses'), true);
});

test('links HTTP, malformados e vazios são bloqueados', () => {
  assert.strictEqual(ehLinkAdministrativo('http://forms.gle/AbCd123'), true);
  assert.strictEqual(ehLinkAdministrativo('endereco-invalido'), true);
  assert.strictEqual(ehLinkAdministrativo(''), true);
});

test('configuração válida com Google Forms é aceita', () => {
  const resultado = validarConfigAdmin({
    nome: 'Picadeiro',
    frase: 'Eventos especiais',
    formUrl: 'https://docs.google.com/forms/d/e/123/viewform',
    whatsapp: '5511999999999',
    email: 'contato@picadeiro.com',
    instagram: '@picadeiro',
  });

  assert.deepStrictEqual(resultado.errors, []);
});

test('configuração inválida é rejeitada', () => {
  const resultado = validarConfigAdmin({
    nome: 'x'.repeat(101),
    frase: 'x'.repeat(201),
    formUrl: 'http://exemplo.com/admin',
    whatsapp: '123',
    email: 'email-invalido',
    instagram: 'https://exemplo.com/perfil',
  });

  assert.ok(resultado.errors.length >= 6);
});
