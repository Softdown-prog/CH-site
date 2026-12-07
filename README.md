# Softdown Assets

Catálogo estático de assets originais da Softdown, construído com Astro e preparado para hospedagem no Cloudflare Pages.

> Para retomar este projeto em outro chat, leia primeiro [CONTINUATION.md](./CONTINUATION.md).

## Desenvolvimento

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Saída: `dist/`.

## Publicação de assets

Cada asset publicado possui um JSON em `src/data/assets/`. O campo `published` precisa ser `true` para aparecer no site.

Arquivos de preview ficam em `public/previews/` e pacotes de download em `public/downloads/`.

O arquivo `src/data/assets/_example.json` documenta o formato mínimo e permanece como rascunho.

## Cloudflare Pages

- Build command: `npm run build`
- Output directory: `dist`
- Node: 24 (24.15 ou mais recente)

O repositório é propositalmente estático nesta primeira fase: sem banco, login ou backend.

## Games — jogos HTML5 no mesmo domínio

A rota `/games/` reúne os cards. Cada jogo possui sua página; o Lan House Simulator usa `/games/lan-house-simulator/` e o HTML5 compilado fica em `/play/lan-house-simulator/`.

O jogo é desenvolvido no repositório independente `Softdown-prog/Lan-House-Simulator`. Antes de compilar o Astro, `npm run sync:games` obtém um checkout temporário da raiz desse repositório, instala as dependências travadas (`npm ci`), compila o jogo e copia `dist/` para `public/play/lan-house-simulator/`. O caminho público, o iframe e os saves locais no mesmo domínio não mudam.

O build precisa de Git, Node 24.15 ou mais recente da série 24 e acesso de leitura ao novo repositório, além de HTTPS para npm. O CH-site só incorpora alterações do jogo em seu próximo build. Em produção, fixe um commit validado com `LHS_GAME_REF` (SHA completo de 40 caracteres) e confira o SHA registrado no log. Sem essa variável, o script usa a `main`; branch ou tag também são aceitas para desenvolvimento. O código-fonte TypeScript não é copiado para o site.

Antes do corte, anote o ID do último deploy verde, o SHA anterior do jogo e os valores de build do CH-site no Cloudflare. Valide no preview as duas rotas acima, o JavaScript/CSS/arte sob o caminho público e um save descartável após recarregar. Compare os arquivos publicados pelo candidato com o build do jogo do SHA validado. Para rollback, restaure o deploy anterior no Pages; para republicar um ponto seguro do novo repositório, ajuste `LHS_GAME_REF` para o SHA verde anterior. Preserve o A7 e o antigo pipeline até validar o corte; não limpe o armazenamento do navegador.
