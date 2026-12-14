# Orbitar Blog — v0.1.8
Blog do gerenciador de hábitos e tarefas Orbitar.

## Publicação
Extraia o ZIP e copie seu conteúdo (inclusive pastas iniciadas por `_`) para a raiz do clone existente Orbitar-Blog. Preserve a pasta `.git` e eventual LICENSE existente. Faça commit e push pelo GitHub Desktop. Em Settings > Pages, use Deploy from a branch, main, /(root). O GitHub Pages gera o site com Jekyll. Não publique somente o ZIP.

## Artigos
Crie arquivos Markdown em `_posts/AAAA-MM-DD-slug.md`, seguindo o cabeçalho dos exemplos. Os cinco artigos iniciais são datados de 09/12/2026. A página inicial e as categorias são geradas automaticamente. O tutorial usa como referência o aplicativo v1.2.15.

## Identidade
Oito paletas e modo claro/escuro, persistidos localmente em chave própria do blog. Sem bibliotecas externas no cliente, anúncios ou rastreamento próprio. O blog não altera dados do aplicativo.

## Verificação
`node --check assets/theme.js` verifica a sintaxe do JavaScript. Para testar localmente com Jekyll instalado, execute `jekyll serve --baseurl ''`. A compilação Jekyll e o teste visual em navegador ainda precisam ser confirmados após a publicação.

Aplicativo: https://magpe-stack.github.io/Orbitar/
Blog: https://magpe-stack.github.io/Orbitar-Blog/

## v0.1.1
Publicações v1.3.0–v1.3.2 incluídas; metadados padronizados e listagem por data decrescente. Publique o conteúdo do ZIP na raiz do repositório (index.html, _config.yml e _posts), não em uma subpasta. Confira Settings > Pages e o resultado do workflow de publicação.

## v0.1.2 — Revisão visual
- Coluna de leitura uniforme e imagens responsivas.
- Dez ilustrações SVG incorporadas via includes Jekyll, adaptadas à paleta e ao modo claro/escuro.
- Cores semânticas das sete ações preservadas.
- Dez artigos existentes preservados; nenhuma nova publicação.

## v0.1.3 — Correção da publicação
- Publicação imediata dos artigos versionados, inclusive quando o horário editorial é posterior à compilação (`future: true`). Não use datas futuras para agendamento nesta configuração.
- Horários explícitos nos cinco artigos inaugurais, mantendo o dia original.
- Destaque da página inicial acompanha o artigo mais recente; miniatura do Mapear no destaque da v1.6.6.
- Versão do rodapé centralizada em `_config.yml`.
- Pacote cumulativo com 11 artigos e 15 ilustrações incorporadas.
- Após o push, confira Actions e Settings > Pages (main, /(root)); abra o blog com Ctrl+F5.

## v0.1.4 — Sete ferramentas
- Artigo sobre Orbitar v1.6.7–v1.11.13, sete ilustrações SVG originais e destaque na página inicial.
- Onze artigos anteriores preservados.

## v0.1.5 — Autoconhecimento e NetReviews
- Dois artigos sobre as séries 1.12–1.14.2, seis ilustrações SVG originais e destaque atualizado.
- Doze artigos anteriores preservados.

## v0.1.6 — Personalização
- Quatro artigos sobre Orbitar v1.15.1–v1.15.13 e oito ilustrações SVG originais.
- 14 artigos anteriores preservados; destaque atualizado.

## v0.1.7 — 2026-12-14
- Dez artigos sobre Orbitar v1.16–v1.18.44; 28 publicações no total.
- Oito ilustrações vetoriais editoriais e quatro imagens do acervo original.
- Destaque automático com imagem do artigo mais recente.
- Preservados os 18 artigos anteriores.
- Validação estrutural local; compilação Jekyll e publicação remota pendentes.

## v0.1.8 — 2026-12-14
- Dez artigos sobre Orbitar v1.18.45–v1.19.38; 38 publicações no total.
- Seis diagramas do manual, duas novas ilustrações SVG e duas imagens editoriais reutilizadas.
- Preservação dos 28 artigos anteriores.
- Compilação Jekyll e publicação remota pendentes.
