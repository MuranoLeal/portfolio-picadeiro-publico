'use strict';
const CATEGORIAS = {
  'recreacao-infantil': 'Recreação infantil',
  'festas': 'Festas',
  'eventos-escolares': 'Eventos escolares',
  'eventos-corporativos': 'Eventos corporativos',
  'eventos-tematicos': 'Eventos temáticos',
  'oficinas': 'Oficinas e atividades',
};

const getPublished = (db, slug) => db.prepare("SELECT * FROM cases WHERE slug = ? AND status = 'published'").get(slug);

const listPublished = (db, categoria) => categoria
  ? db.prepare("SELECT * FROM cases WHERE status = 'published' AND category = ? ORDER BY COALESCE(published_at, created_at) DESC, id DESC").all(categoria)
  : db.prepare("SELECT * FROM cases WHERE status = 'published' ORDER BY COALESCE(published_at, created_at) DESC, id DESC").all();

const publishedCategories = (db) => db.prepare("SELECT category, COUNT(*) n FROM cases WHERE status = 'published' AND category IS NOT NULL GROUP BY category").all()
  .filter((r) => CATEGORIAS[r.category])
  .sort((a, b) => Object.keys(CATEGORIAS).indexOf(a.category) - Object.keys(CATEGORIAS).indexOf(b.category));

module.exports = { CATEGORIAS, getPublished, listPublished, publishedCategories };
