# Etapa 2: autenticação e painel (estado real)

Executar como na Etapa 1 (`npm ci`, `npm run criar-env`, `npm run criar-admin`, `npm start`). O painel fica em
`/admin`. Sem dependências novas.

## O que existe
- Login (`/admin/login`), logout e proteção de todas as rotas `/admin/*`.
- Sessão no servidor (tabela `sessions`): cookie `HttpOnly`, `SameSite=Lax`, `Secure` em produção, validade de 8 h.
  O banco guarda só o hash (SHA-256) do identificador. Cada login cria uma sessão nova (sem fixação de sessão).
- CSRF: token por sessão em todo POST do painel e no login; comparação em tempo constante.
- Limite de tentativas de login (tabela `login_attempts`): 5 falhas por IP+usuário ou 15 por IP em 15 minutos
  geram bloqueio 429. Não bloqueia só pelo usuário, para ninguém travar o administrador de fora.
- Painel com totais (cases, publicados, rascunhos) e últimos cadastrados.
- CRUD de cases: criar (sempre rascunho), editar, listar com filtro, pré-visualizar, publicar, despublicar, excluir
  (exclusão pede uma tela de confirmação; ações que mudam estado só por POST com CSRF).
- Validação no servidor: só o título é obrigatório; categoria de uma lista fixa; data válida; limites de tamanho.
- Página pública mínima do case em `/portfolio/<slug>`, só para cases publicados. É a mesma visualização da
  pré-visualização do painel; o desenho definitivo do site público é da Etapa 4.

## O que NÃO existe ainda
- Imagem de capa, galeria e vídeos (Etapa 3). Por isso publicar ainda não exige capa; a regra entra na Etapa 3.
- Site público completo, listagem do portfólio e filtros (Etapa 4).
- Troca ou recuperação de senha e mais de um administrador.
- Atrás de proxy reverso, o limite de tentativas usa o IP que o Express enxerga; será preciso configurar
  `trust proxy` na hospedagem. Em produção, o painel só deve ser servido por HTTPS (cookie `Secure`).

## Decisões que dependem de aprovação
Limites do login (5/15 em 15 min), validade da sessão (8 h) e a regra de capa obrigatória na Etapa 3.

## Resultados reais de validação
Linux x64, Node v22.23.5: `npm test` com 13 de 13 testes passando (4 da fundação e 9 da Etapa 2: login e
rotas protegidas, CSRF, sessão e logout, limite de tentativas, fluxo de publicação, validação, escape de HTML e
slugs únicos). Teste de mutação: com a checagem de CSRF desativada, 2 testes falham; com o limite de tentativas
desativado, 1 falha. Não testado: Windows e macOS para a Etapa 2, navegação manual do painel num navegador real
e acessibilidade das telas do painel.
