# Portfólio Picadeiro — Site Público

Site público do portfólio Picadeiro. Node.js 22+, Express, SQLite, EJS. Custo zero.

## Requisitos
- Node.js ≥ 22

## Instalação
```bash
npm install
npm run criar-env
```

Edite `.env` se necessário (porta, banco, pasta de uploads).

## Execução
```bash
npm start
```
O site sobe em `http://localhost:3000`.

## Testes
```bash
npm test
```

## Estrutura
```
portfolio-picadeiro-publico/
├── server/
│   ├── index.js         # entrypoint
│   ├── app.js           # app Express (rotas públicas)
│   ├── config.js        # configuração (sem admin)
│   ├── site.js          # utilitários do site
│   ├── db/
│   │   ├── index.js     # SQLite schema (cases + media)
│   │   ├── cases-public.js
│   │   └── midia-public.js
│   └── midia/
│       └── arquivos.js  # envio de mídia pública
├── views/
│   ├── home.ejs
│   ├── erro.ejs
│   └── publico/
│       └── case.ejs
├── public/
│   ├── css/
│   ├── js/
│   └── fonts/
├── config/
│   ├── site.config.json
│   └── env.exemplo
├── scripts/
│   └── criar-env.js
├── data/
│   └── .gitkeep
└── test/
    ├── fundacao.test.js
    ├── home.test.js
    ├── home-integracao.test.js
    ├── midia.test.js
    └── site.test.js
```

## Rotas públicas
- `GET /` — Home com portfólio
- `GET /portfolio/:slug` — Case publicado
- `GET /portfolio/:slug/midias/:id/arquivo` — Arquivo de mídia
- `GET /saude` — Health check

## Variáveis de ambiente (.env)
```
PORT=3000
DB_PATH=data/picadeiro.db
UPLOAD_DIR=data/uploads
```

## Licença
MIT