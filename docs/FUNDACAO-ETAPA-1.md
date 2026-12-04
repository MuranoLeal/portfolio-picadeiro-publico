# Fundação (Etapa 1): estado real

A aplicação vive na pasta `picadeiro-fundacao/`. **Todos os comandos abaixo devem ser executados dentro dela.**
Requer **Node.js 22 ou superior** (exigência do `better-sqlite3@13`).

## Executar
    cd picadeiro-fundacao
    npm ci                 # usa o package-lock.json
    npm run criar-env      # cria o .env com SESSION_SECRET aleatório (não sobrescreve um .env existente)
    npm run criar-admin    # cria o 1º administrador (senha digitada no terminal, mínimo 12 caracteres)
    npm start              # http://localhost:3000
    npm test

Alternativa manual ao `criar-env`: copie `.env.example` (ou `config/env.exemplo`, mesma coisa sem ponto no nome)
para `.env`. Variáveis reconhecidas: `NODE_ENV`, `PORT`, `SESSION_SECRET`, `DB_PATH`.
Em produção o servidor não inicia sem `SESSION_SECRET` de pelo menos 32 caracteres.

## O que existe hoje
- Servidor Express com Helmet/CSP, rota `/saude`, home provisória, páginas 404 e 500.
- Banco SQLite com as tabelas `admins`, `cases`, `media` e `sessions`.
- Script de criação do primeiro administrador (hash bcrypt, sem senha padrão).
- Link do Google Forms e contatos em `config/site.config.json`, lidos a cada requisição.

## O que NÃO existe ainda (não é painel nem site pronto)
- Login, sessões, CSRF e limite de tentativas: Etapa 2. A tabela `sessions` existe, mas **ainda não é usada**.
- CRUD de cases, publicação e despublicação: Etapa 2.
- Uploads e galeria: Etapa 3.
- Site público definitivo (home, serviços, portfólio, cases, contato): Etapa 4. A home atual é só um marcador.

## Decisões técnicas
- `engines.node` = `>=22`, igual ao requisito do `better-sqlite3@13.2.0` registrado no lockfile.
- `.npmrc` do projeto com `ignore-scripts=true`: o `better-sqlite3` já traz binários pré-compilados
  (Linux, macOS e Windows, x64 e arm64). Sem isso, o npm tentou compilar com `node-gyp` e falhou onde o
  download de cabeçalhos do Node é bloqueado. Decisão a validar na auditoria.
  Se o `.npmrc` se perder num upload (arquivos com ponto no nome), use `npm ci --ignore-scripts`.
- `bcryptjs` (JavaScript puro) para as senhas, custo 12.

## Resultados reais de validação
Cópia limpa do projeto (sem `node_modules`), Linux x64, Node v22.23.5, npm 10.9.9:
- `npm ci`: concluído sem erros.
- `npm test`: 4 de 4 testes passaram.
- `npm audit --omit=dev`: 0 vulnerabilidades.
- `npm run criar-env`: gerou `.env` com permissão 600 e recusou sobrescrever um `.env` existente.

Não testado: macOS (o Windows foi validado depois, com Node v26.13.0: npm ci e npm test passaram, 4 de 4); `criar-admin` com digitação real no terminal (só a recusa fora de terminal
interativo e a lógica de criação, nos testes automatizados); Node 20 (não suportado).
