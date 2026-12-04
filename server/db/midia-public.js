'use strict';

function listByCase(db, caseId) {
  return db.prepare(`
    SELECT * FROM media
    WHERE case_id = ?
    ORDER BY position ASC, id ASC
  `).all(caseId);
}

function getById(db, caseId, mediaId) {
  return db.prepare(
    'SELECT * FROM media WHERE case_id = ? AND id = ?'
  ).get(caseId, mediaId);
}

module.exports = { listByCase, getById };
