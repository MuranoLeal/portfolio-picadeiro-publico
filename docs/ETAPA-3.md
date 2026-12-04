# Etapa 3: galeria de mídias (estado real)

## O que existe

- Upload administrativo de JPEG, PNG e WebP até 10 MB.
- Upload administrativo de MP4 e WebM até 100 MB.
- Validação da assinatura do conteúdo e nomes internos aleatórios.
- Associação obrigatória da mídia ao case informado na URL.
- Primeira imagem enviada como capa automática.
- Galeria na tela de edição com preview, escolha de capa, reordenação e exclusão.
- Pré-visualização administrativa de cases em rascunho.
- Galeria pública apenas em cases publicados.
- Exclusão física da mídia e exclusão dos arquivos físicos ao excluir um case.
- Mídias não são servidas por diretório estático.

## Segurança

- Todas as rotas administrativas exigem login e todas as ações POST exigem CSRF.
- Os arquivos são entregues por rotas controladas, com validação do case e da mídia.
- Rotas públicas verificam o status `published` antes de entregar conteúdo.
- Nomes externos não são usados no disco; nomes internos seguem um padrão seguro.
- Falhas de banco ou disco são registradas e impedem a conclusão inválida da operação.

## Validação

Use `npm test` para executar a suíte completa. A implementação da Etapa 3 inclui testes para:

- CSRF e autenticação.
- Associação da mídia ao case correto.
- Definição de capa e reordenação.
- Remoção física de arquivos.
- Exclusão física dos arquivos ao excluir um case.
- Bloqueio público de rascunhos e de mídias de outros cases.
