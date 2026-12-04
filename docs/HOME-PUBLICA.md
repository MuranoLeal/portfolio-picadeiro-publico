# Home pública definitiva

Base: prévia original aprovada (`Picadeiro – prévia da home.html`), sobre a Etapa 2 (v0.2.0, idêntica ao zip enviado).
Os critérios usados vieram da mensagem de pedido. **A Issue #3 e o `docs/REFERENCIA-VISUAL-HOME.md` não foram lidos**
(repositório inacessível a quem implementou): revisar o PR contra eles e apontar divergências.

## O que foi feito
- `views/home.ejs` e `public/css/home.css`: hero com “Todo mundo entra na roda.”, composição circular em SVG e dois CTAs;
  serviços (recreação infantil como especialidade, sem limitar a agência); portfólio; CTA de orçamento; rodapé.
- Portfólio alimentado só por cases **publicados** (`/portfolio/<slug>`); rascunhos nunca aparecem. Filtros por categoria
  mostram só categorias que têm case publicado. Sem cases, aparece um estado vazio (sem blocos ilustrativos falsos).
- CTA de orçamento usa `orcamento.formUrl` de `config/site.config.json` (lido a cada requisição, sem reconstruir). Sem URL,
  o botão fica desabilitado com aviso; nenhum envio é simulado. Só `http(s)` é aceito.
- Contatos (WhatsApp, e-mail, Instagram) aparecem só se configurados e válidos. WhatsApp com 10 ou 11 dígitos recebe o
  código 55 (suposição de número brasileiro).
- Tema escuro automático, `prefers-reduced-motion`, link “Pular para o conteúdo”, landmarks, foco visível, contraste AA
  nas combinações de texto usadas.
- `avisosPendentes` (padrão `true`) em `site.config.json`: mostra “nome provisório”, “pendente de informações” e “modalidades
  sujeitas à confirmação”. Com `false`, esses avisos somem e o rodapé mostra só o nome e o ano.

## Diferenças em relação à prévia (e por quê)
- **Zero JavaScript**: filtros viraram links `/?categoria=...#portfolio` (funcionam sem JS) e o CTA é link/elemento desabilitado.
- **Fontes locais** (Bricolage Grotesque e Figtree, SIL OFL, em `public/fonts/`, licenças em `LICENCAS.md`) no lugar do
  Google Fonts: sem envio de dados a terceiros e CSP mais restrita (`style-src` e `font-src` só `'self'`).
- Conteúdo do hero alinhado à grade da página (na prévia ficava deslocado em telas largas).
- Cards do portfólio sem foto até a Etapa 3 (mídias); usam a composição de anéis. Cor de um dos tons escurecida.
- Cor do foco: azul lona no tema claro (açafrão não tem contraste suficiente sobre giz).
- Nome padrão em `site.config.json` passou de “Picadeiro (nome provisório)” para “Picadeiro” (o aviso vem da flag).
- A página do case ganhou o link “Voltar ao portfólio”.

## Preservado
Painel, autenticação, sessões, CSRF, limite de tentativas e CRUD não foram alterados; os 13 testes anteriores seguem passando.
A home não expõe link para `/admin`.

## Validação real
Linux x64, Node v22.23.5: `npm ci` e `npm test` com **23 de 23** testes (13 anteriores + 10 da home: estrutura, compatibilidade
com a CSP, CSS, estado vazio, publicado/rascunho/despublicar, filtros, escape de HTML, CTA com e sem URL, validação da
configuração, contatos e rodapé). No Chromium (Playwright): sem rolagem horizontal em 390 e 1440 px, fontes locais carregadas,
animação do anel desligada com `reduced-motion`, primeiro Tab foca o link de pular. Capturas em `docs/screenshots/`
(desktop, mobile e tema escuro, vazio e com cases). **Os cases das capturas são exemplos rotulados, gerados em banco temporário:
não existem no projeto.**
Não testado: Windows e macOS nesta etapa, outros navegadores, Lighthouse, leitor de tela, contraste por ferramenta automática.
