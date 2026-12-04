'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SITE_CONFIG_PATH = path.join(ROOT, 'config', 'site.config.json');

// Carrega .env simples. Variáveis já definidas no sistema têm prioridade.
function loadEnv(file) {
  if (!fs.existsSync(file)) return;
  for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !(m[1] in process.env)) {
      process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
    }
  }
}

function load() {
  loadEnv(path.join(ROOT, '.env'));

  const env = process.env.NODE_ENV || 'development';
  const secret = process.env.SESSION_SECRET || '';

  if (env === 'production' && secret.length < 32) {
    throw new Error('SESSION_SECRET ausente ou curto (mínimo 32 caracteres) em produção.');
  }

  return {
    env,
    port: Number(process.env.PORT) || 3000,
    sessionSecret: secret,
    dbPath: path.resolve(ROOT, process.env.DB_PATH || 'data/picadeiro.db'),
    uploadDir: path.resolve(ROOT, process.env.UPLOAD_DIR || 'data/uploads'),
    siteConfigPath: SITE_CONFIG_PATH,
    root: ROOT,
  };
}

// Lê a configuração pública atualizada a cada chamada.
function loadSite(file = SITE_CONFIG_PATH) {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch {
    return { agencia: {}, orcamento: {}, contato: {} };
  }
}

// Salva a configuração preservando uma cópia anterior.
function saveSite(site, file = SITE_CONFIG_PATH) {
  if (!site || typeof site !== 'object' || Array.isArray(site)) {
    throw new TypeError('A configuração do site precisa ser um objeto.');
  }

  const temp = `${file}.tmp-${process.pid}`;

  fs.mkdirSync(path.dirname(file), { recursive: true });

  try {
    if (fs.existsSync(file)) {
      fs.copyFileSync(file, `${file}.bak`);
    }

    fs.writeFileSync(temp, `${JSON.stringify(site, null, 2)}\n`, 'utf8');
    fs.renameSync(temp, file);
  } catch (error) {
    try {
      if (fs.existsSync(temp)) fs.unlinkSync(temp);
    } catch {}
    throw error;
  }
}

module.exports = {
  load,
  loadSite,
  saveSite,
};