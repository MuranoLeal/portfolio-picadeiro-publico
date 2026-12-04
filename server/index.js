'use strict';
const config = require('./config').load();
const { openDb } = require('./db');
const { createApp } = require('./app');

const db = openDb(config.dbPath);
const app = createApp({ config, db });
const server = app.listen(config.port, () => {
  console.log(`Picadeiro em http://localhost:${config.port}`);
});

function stop() {
  server.close(() => {
    db.close();
    process.exit(0);
  });
}

process.on('SIGINT', stop);
process.on('SIGTERM', stop);
