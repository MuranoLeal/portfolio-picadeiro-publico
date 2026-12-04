'use strict';
// Uso: npm run criar-env   Cria o .env a partir do modelo, com SESSION_SECRET aleatório. Não sobrescreve.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const root = path.join(__dirname, '..');
const alvo = path.join(root, '.env');
if (fs.existsSync(alvo)) { console.error('.env já existe. Nada foi alterado.'); process.exit(1); }
const modelo = fs.readFileSync(path.join(root, 'config', 'env.exemplo'), 'utf8')
  .replace(/^SESSION_SECRET=.*$/m, 'SESSION_SECRET=' + crypto.randomBytes(48).toString('hex'));
fs.writeFileSync(alvo, modelo, { mode: 0o600 });
console.log('.env criado (permissão restrita). Não envie este arquivo ao GitHub.');
