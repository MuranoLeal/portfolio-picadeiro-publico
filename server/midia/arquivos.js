'use strict';

const fs = require('fs');
const path = require('path');

const MIME_POR_EXTENSAO = {
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
  mp4: 'video/mp4',
  webm: 'video/webm',
};

function mimeDe(filename) {
  if (typeof filename !== 'string') return null;
  if (!/^[-a-zA-Z0-9_]+\.(jpg|jpeg|png|webp|mp4|webm)$/i.test(filename)) return null;
  const extensao = filename.split('.').pop().toLowerCase();
  return MIME_POR_EXTENSAO[extensao] || null;
}

function caminhoSeguro(uploadDir, filename) {
  if (typeof uploadDir !== 'string' || typeof filename !== 'string') return null;
  if (!mimeDe(filename)) return null;

  const diretorio = path.resolve(uploadDir);
  const arquivo = path.resolve(diretorio, filename);

  return path.dirname(arquivo) === diretorio ? arquivo : null;
}

function removerArquivo(uploadDir, filename) {
  const arquivo = caminhoSeguro(uploadDir, filename);
  if (!arquivo) throw new Error('Nome de arquivo inválido.');

  if (fs.existsSync(arquivo)) {
    fs.unlinkSync(arquivo);
  }
}

function enviarMidia(res, uploadDir, filename, cacheControl) {
  const arquivo = caminhoSeguro(uploadDir, filename);
  const mime = mimeDe(filename);

  if (!arquivo || !mime) return false;

  res.set('Cache-Control', cacheControl);
  res.type(mime);

  res.sendFile(arquivo, (erro) => {
    if (erro && !res.headersSent) res.sendStatus(404);
  });

  return true;
}

module.exports = {
  mimeDe,
  caminhoSeguro,
  removerArquivo,
  enviarMidia,
};
