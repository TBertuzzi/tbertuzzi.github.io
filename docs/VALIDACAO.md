# Validação — dezembro de 2026

## Verificações realizadas

- JavaScript: `node --check` aprovado para `theme.js`, `portfolio.js` e `devto-feed.js`.
- HTML: um único H1, IDs únicos, âncoras internas válidas, texto alternativo na fotografia e atributos adequados para links externos.
- Todos os recursos locais referenciados pelo HTML e CSS existem; JSON-LD e sitemap XML são válidos.
- Comparação binária com o ZIP de origem: todos os arquivos originais permanecem idênticos, com exceção do `index.html` substituído. As mudanças adicionais são arquivos novos.
- `CNAME` preservado: `bertuzzi.com.br`.
- Navegador Chromium: fontes e fotografia carregadas; ausência de rolagem horizontal na largura desktop observada.
- Tema claro e escuro: alternância funcional e preferência mantida após recarregamento.
- Projetos: filtro Games exibe Loadout Pilot e DKMentor; Segurança exibe PerfomanceSecurity; Todos restaura os seis cartões. O resultado é anunciado para tecnologias assistivas.
- Trajetória: expansão nativa das funções históricas na NESS funciona.
- Simulação responsiva em iframes de 320, 390, 768 e 1024 px: sem overflow horizontal. O viewport útil desconta a barra de rolagem do navegador.
- Em 390 px: menu abre, leva à seção escolhida e fecha; filtro funciona; nome, cargo e cartão de reconhecimento não se sobrepõem.
- Sem JavaScript em 390 px: navegação e seis projetos permanecem disponíveis; controles que dependem de scripts são ocultados.
- Revisão visual das seções de abertura, trajetória, projetos e artigos em desktop, e da abertura/projetos em tela estreita.
- A fotografia da home foi substituída pelo novo WebP fornecido pelo proprietário (767 × 785 px, 55.468 bytes). O arquivo é idêntico ao enviado; o recorte visual é definido por CSS.
- A nova fotografia foi conferida em desktop e no viewport estreito de 390 px. Dimensões naturais confirmadas no navegador; sem overflow horizontal.
- A API pública do DEV.to respondeu com os quatro artigos do perfil. Em Chromium, a seção passou para o estado `live`, exibiu as datas e colocou “Codex vs Claude Code no .NET: minha experiência usando os dois” em destaque. Revisão visual da seção em desktop e carregamento confirmado em 390 px.
- Testes `node --test tests/devto-feed.test.cjs`: 11 verificações aprovadas. Cobertura de nova publicação na próxima carga, ordenação, duplicatas, limite de quatro cartões, rede indisponível, HTTP 429/503, JSON inválido, resposta vazia, autor/URL/data inválidos, resposta parcial, conteúdo inserido como texto, cancelamento após oito segundos e ausência de `fetch`.

- Prévia portátil regenerada com foto, fontes, CSS e JavaScript incorporados; no navegador, a foto carregou em 767 × 785 px e o DEV.to atualizou os artigos. Sem JavaScript, os quatro artigos editoriais permaneceram disponíveis.
- ZIP e prévia contêm a fotografia com os mesmos bytes do arquivo recebido. Integridade do ZIP verificada.

## Limites

Esta verificação não equivale a certificação de acessibilidade ou teste em todos os navegadores e celulares físicos. Não houve execução em Safari/iOS ou Firefox. Os destinos externos foram obtidos de fontes públicas e dos perfis do proprietário; sua disponibilidade futura depende dos respectivos serviços.

As páginas antigas dentro de `Apps/` foram preservadas, não modernizadas nem testadas funcionalmente. Não foi realizado push para o GitHub nem publicado conteúdo no domínio.
