# Thiago Bertuzzi — site pessoal

Versão de dezembro de 2026 do portfólio em **https://bertuzzi.com.br**, preparada para o repositório `TBertuzzi/tbertuzzi.github.io`.

Site estático em HTML, CSS e JavaScript, sem instalação de pacotes, servidor de aplicação ou etapa de build. Os textos e links estão no HTML e continuam disponíveis sem JavaScript.

## O que mudou

- Identidade visual com fundo escuro, destaque verde, fonte Manrope local e nova fotografia em WebP.
- Tema claro opcional, com preferência salva somente no navegador.
- Perfil atualizado para Head of Technology na NESS, Software & Security Architect, AppSec, SSDLC e .NET.
- Destaque para o 8º Microsoft MVP em 2026, .NET / Developer Security e APIsec University Ambassador desde 2025.
- Trajetória profissional, formação, conteúdos recentes, comunidades e seis projetos públicos com filtros.
- Os quatro artigos mais recentes do DEV.to são carregados automaticamente a cada abertura da página; a seleção do HTML permanece disponível se a consulta falhar.
- Menu para celular, navegação por teclado, estados de foco, anúncio dos filtros e respeito à preferência por movimento reduzido.
- Metadados para mecanismos de busca e compartilhamento, dados estruturados Person, sitemap, favicon e página 404.
- A home deixou de carregar Bootstrap, jQuery, LESS, widgets externos e o código antigo do Universal Analytics. Os arquivos legados foram mantidos para compatibilidade.
- As páginas de NSCalendar e PocketCampRotation em `Apps/` e o domínio no `CNAME` foram preservados.

## Conferir no computador

Extraia o ZIP e abra `index.html` no navegador. A página inicial funciona diretamente como arquivo local, inclusive as fontes, a fotografia e os filtros. A persistência de tema em arquivos locais depende das regras de armazenamento do navegador.

Para reproduzir o ambiente HTTP do GitHub Pages, na pasta do site execute:

```bash
python -m http.server 8000
```

Acesse `http://localhost:8000/`. A página `404.html` usa caminhos a partir da raiz, como no domínio de produção; sua apresentação deve ser conferida por HTTP.

## Atualizar no GitHub Pages

1. Abra uma cópia local atualizada do repositório `TBertuzzi/tbertuzzi.github.io`.
2. Copie o **conteúdo** da pasta `bertuzzi-site-2026` do ZIP para a raiz do repositório, substituindo os arquivos correspondentes. Não coloque essa pasta inteira dentro do repositório e não exclua arquivos que só existam na versão online.
3. Mantenha `CNAME` com `bertuzzi.com.br`. O arquivo `.nojekyll` identifica este conteúdo como site estático.
4. Revise o diff e faça commit/push na branch configurada em **Settings → Pages**. Se a publicação já parte da raiz dessa branch, não é necessário alterar a configuração nem instalar nada.
5. Aguarde a publicação do GitHub Pages e confira o domínio e os links.

Este pacote não executa commit, push ou publicação automaticamente. Se o repositório online tiver mudanças posteriores ao ZIP de origem, concilie o diff antes de substituir arquivos.

Sugestão de commit:

```text
feat: modernize portfolio and update architecture and security career profile
```

## Onde editar

| Arquivo | Conteúdo |
| --- | --- |
| `index.html` | Biografia, experiências, projetos, artigos, comunidades, links e metadados |
| `assets/css/portfolio.css` | Cores, tipografia, componentes, responsividade e impressão |
| `assets/js/theme.js` | Recuperação da preferência de tema antes da primeira pintura |
| `assets/js/portfolio.js` | Tema, menu, filtros e destaque da navegação |
| `assets/js/devto-feed.js` | Consulta pública dos artigos mais recentes do DEV.to e tratamento de falhas |
| `assets/images/thiago-bertuzzi.webp` | Nova foto enviada em 09/12/2026, com enquadramento responsivo via CSS |
| `assets/fonts/` | Manrope regular/negrito e licença SIL OFL |
| `404.html`, `robots.txt`, `sitemap.xml` | Erros de navegação e indexação |
| `docs/FONTES.md` | Origem dos dados utilizados nesta atualização |
| `docs/VALIDACAO.md` | Verificações realizadas e limites |
| `tests/devto-feed.test.cjs` | Testes da atualização dos artigos, respostas inválidas e indisponibilidade |

Para adicionar um projeto, duplique um `article.project-card`, preencha o link, texto e tags, e defina `data-category` com uma ou mais categorias: `security`, `dotnet`, `mobile`, `games`. O botão Todos inclui todos os cartões automaticamente.

Biografia, contagem de MVP, experiências e projetos continuam editoriais: precisam ser revisados quando houver novidades. A seção de artigos é atualizada automaticamente pelo DEV.to.

## Como os artigos se atualizam

Ao abrir ou recarregar a página, `devto-feed.js` consulta `https://dev.to/api/articles?username=tbertuzzi&per_page=4` e exibe até quatro publicações, da mais recente para a mais antiga. O primeiro artigo recebe o destaque maior. A consulta usa a API pública do DEV.to/Forem, sem chave, backend ou etapa de build.

Depois de publicar este pacote no GitHub Pages, novos artigos aparecem nas próximas visitas assim que a API do DEV.to os disponibilizar. Não é necessário fazer outro commit para cada artigo. A página já aberta não recebe notificações em tempo real: recarregue para consultar novamente. A consulta não utiliza o cache local do navegador, mas pode depender do tempo de atualização do próprio DEV.to.

Se a rede ou a API falhar, demorar mais de oito segundos ou retornar dados inválidos, a seleção editorial do `index.html` continua aparecendo, acompanhada do link para todas as publicações. Essa seleção também funciona sem JavaScript. Mantenha esses quatro exemplos no HTML ao editar o conteúdo. A prévia portátil usa o mesmo comportamento: a aparência funciona offline; a consulta dos artigos depende de conexão.

Para executar os testes, usando Node.js 18 ou superior:

```bash
node --test tests/devto-feed.test.cjs
```

## Privacidade e dependências

A nova home faz uma consulta à API pública do DEV.to para os artigos, sem enviar credenciais nem o endereço de origem da página. Não inclui analytics, embeds, CDNs ou cookies próprios. Apenas a escolha de tema é salva no `localStorage`. Fontes, fotografia, ícones, CSS e scripts são locais. Links externos abrem com `noopener noreferrer`. As páginas antigas em `Apps/` continuam com seu comportamento original.

Não foi criado formulário de contato nem backend fictício; o contato leva ao LinkedIn público.

## Créditos

O novo layout foi escrito para este portfólio. Manrope é distribuída sob a licença SIL Open Font License, incluída em `assets/fonts/Manrope-OFL.txt`.

Arquivos do template anterior Orbit, de Xiaoying Riley / 3rd Wave Media, e bibliotecas antigas permanecem com seus avisos originais, embora não sejam carregados pela nova home. As páginas em `Apps/` conservam suas licenças originais. Fotografia da home fornecida separadamente pelo proprietário em 09/12/2026.
