'use strict';
const path = require('path');
const express = require('express');
const helmet = require('helmet');
const { loadSite } = require('./config');
const { publicSite } = require('./site');
const Cases = require('./db/cases-public');
const Media = require('./db/midia-public');
const { enviarMidia } = require('./midia/arquivos');

function createApp({ config, db, getSite }) {
  const app = express();
  app.disable('x-powered-by');
  app.set('view engine', 'ejs');
  app.set('views', path.join(config.root, 'views'));
  app.locals.db = db;

  app.use(helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        styleSrc: ["'self'"],
        fontSrc: ["'self'"],
        imgSrc: ["'self'", 'data:'],
        objectSrc: ["'none'"],
        frameAncestors: ["'none'"],
      },
    },
  }));
  app.use(express.urlencoded({ extended: false, limit: '20kb' }));
  app.use(express.static(path.join(config.root, 'public'), { maxAge: config.env === 'production' ? '7d' : 0 }));

  app.get('/saude', (req, res) => {
    db.prepare('SELECT 1').get();
    res.json({ ok: true });
  });

  app.get('/', (req, res) => {
    const rawSite = typeof getSite === 'function'
      ? getSite(config.siteConfigPath)
      : loadSite(config.siteConfigPath);
    const sitePublico = publicSite(rawSite);
    const site = {
      ...(rawSite && typeof rawSite === 'object' ? rawSite : {}),
      agencia: {
        ...((rawSite && rawSite.agencia) || {}),
        nome: sitePublico.nome,
        frase: sitePublico.frase,
      },
      orcamento: {
        ...((rawSite && rawSite.orcamento) || {}),
        formUrl: sitePublico.orcamentoUrl,
      },
      contato: {
        ...((rawSite && rawSite.contato) || {}),
        whatsapp: sitePublico.whatsappUrl ? sitePublico.whatsappUrl.replace('https://wa.me/', '') : '',
        email: sitePublico.email,
        instagram: sitePublico.instagram,
      },
      avisosPendentes: sitePublico.avisosPendentes,
    };

    const todosCases = db.prepare(`
      SELECT
        c.*,
        capa.id AS imagem_id,
        capa.alt AS imagem_alt
      FROM cases c
      LEFT JOIN media capa ON capa.id = (
        SELECT id
        FROM media
        WHERE media.case_id = c.id
          AND kind = 'image'
        ORDER BY is_cover DESC, position ASC, id ASC
        LIMIT 1
      )
      WHERE c.status = 'published'
      ORDER BY c.published_at DESC, c.id DESC
    `).all();

    const categoriasPublicadas = Array.from(
      new Set(todosCases.map((c) => c.category).filter((cat) => cat && Cases.CATEGORIAS[cat]))
    );
    const catParam = typeof req.query.categoria === 'string' ? req.query.categoria.trim() : '';
    const categoriaAtiva = categoriasPublicadas.includes(catParam) ? catParam : '';
    const cases = categoriaAtiva
      ? todosCases.filter((c) => c.category === categoriaAtiva)
      : todosCases;

    res.render('home', {
      site,
      sitePublico,
      cases,
      categoriasPublicadas,
      categoriaAtiva,
      CATEGORIAS: Cases.CATEGORIAS,
      orcamentoUrl: sitePublico.orcamentoUrl,
    });
  });

  app.get('/portfolio/:slug', (req, res, next) => {
    const c = Cases.getPublished(db, req.params.slug);
    return c
      ? res.render('publico/case', {
          c,
          CATEGORIAS: Cases.CATEGORIAS,
          previa: false,
          midias: Media.listByCase(db, c.id),
        })
      : next();
  });

  app.get('/portfolio/:slug/midias/:mediaId/arquivo', (req, res, next) => {
    const c = Cases.getPublished(db, req.params.slug);
    const mediaId = Number(req.params.mediaId);

    if (!c || !Number.isSafeInteger(mediaId) || mediaId < 1) {
      return next();
    }

    const midia = Media.getById(db, c.id, mediaId);
    if (!midia) return next();

    return enviarMidia(
      res,
      config.uploadDir,
      midia.filename,
      'public, max-age=3600'
    ) ? undefined : next();
  });

  app.use((req, res) => res.status(404).render('erro', { codigo: 404, mensagem: 'Página não encontrada.' }));
  // eslint-disable-next-line no-unused-vars
  app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).render('erro', { codigo: 500, mensagem: 'Algo deu errado. Tente novamente em instantes.' });
  });
  return app;
}

module.exports = { createApp };