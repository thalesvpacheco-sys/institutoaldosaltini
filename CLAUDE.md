# Instituto Aldo Saltini · site novo

Cliente da Grifo. Clínica odontológica em Goiânia e Aparecida de Goiânia. O site atual é WordPress e será substituído.
Briefing completo: `PROMPT.md`. Copy do cliente: `docs/copy-novo-site.docx` (transcrita em `src/data/copy.ts`). Os dois ficam fora do git: o repositório é público.

## Stack
- Astro 7 + TypeScript, saída 100% estática (`build.format: 'directory'`, `trailingSlash: 'always'`) para a Hostinger (LiteSpeed, lê `.htaccess`).
- CSS puro com variáveis (`src/styles/tokens.css`). Sem framework de CSS.
- Animações em JS puro (`src/scripts/animacoes.ts`). GSAP não entrou porque os protótipos não pedem.
- Fontes auto-hospedadas via @fontsource (Jost títulos, Lato texto). Nada de Google Fonts (LGPD e velocidade).
- Imagens em `src/assets/imagens`, sempre pelo componente `Foto.astro` (AVIF + WebP + tamanhos responsivos, lazy abaixo da dobra).

## Comandos
- `npm run dev`: servidor local.
- `npm run build`: build de produção em `dist/`.
- `npm run build:artefato`: prévia para o claude.ai em `dist-artefato/` (só WebP, pasta `assets/`, caminhos relativos e arquivos sem uso removidos). Publicar com `publish_files` no artefato `e159653d-d29d-4d51-98c0-ab90dd2a499f`.

## Deploy (Hostinger via Git)
- Repositório: github.com/thalesvpacheco-sys/institutoaldosaltini (público). Código na `main`.
- `.github/workflows/deploy.yml`: a cada push na `main` roda `npm run build` e publica o conteúdo de `dist/` no branch `deploy` (gerado, não editar).
- Na Hostinger (hPanel > Avançado > Git): repositório HTTPS acima, branch `deploy`, pasta `public_html` vazia; ativar o deploy automático com o webhook no GitHub.
- `public/.htaccess`: 404, HTTPS sem www, bloqueio da pasta `.git`, cache. Os 301 do site antigo entram nele antes do lançamento.

## Estrutura
- `src/data/`: textos e contatos fora dos componentes (`site.ts`, `copy.ts`, `equipe.ts`).
- `src/components/`: Header (pílula + mega menu de Tratamentos + cartão no celular), Footer, Logo, Foto, Icone; `home/` com as seções.
- `src/layouts/Base.astro`: SEO (title, description, canonical, Open Graph, JSON-LD Dentist com as 2 unidades).

## Regras
- **Referências** (`referencias/`) são de outro cliente: reaproveitar só estrutura, layout, comportamento e animações. Nada de nome, logo, cores, textos ou imagens deles. A pasta está no `.gitignore` e nunca vai para o ar.
- **Não inventar** textos, números, depoimentos, credenciais ou promessas. O que faltar vira `[PENDENTE: ...]` (classe `.pend`).
- Publicidade odontológica (Código de Ética do CFO): nome e CRO visíveis; sem promessa de resultado. "Em um único dia" sempre com "em casos selecionados".
- O gráfico 92%/97%/85% do site antigo não tem fonte e não entra.
- Não copiar PHP, plugins nem scripts do WordPress antigo. Só textos e imagens conferidos.
- Qualidade: mobile first, sem rolagem horizontal, um H1 por página, contraste AA, foco visível, `prefers-reduced-motion`, conteúdo visível sem JS, Lighthouse 90+.
- Formulário, WhatsApp, pixel, analytics e cookies: propor e perguntar os IDs. Nenhuma chave no código.
- Não fazer deploy nem apagar nada no servidor sem autorização. Antes do deploy: lista de URLs antigas e 301 no `.htaccess`.
- Commits: só quando o Thales pedir.

## Decisões tomadas (dez/2026)
- Nome da marca: **Instituto Aldo Saltini** (domínio e site atual). A copy fala "Grupo Salt" e "Co-Working Salt": mantida como escrita, confirmar com o cliente.
- Logo provisório: monograma "AS" do favicon redesenhado em SVG + nome em Jost (`Logo.astro`). Trocar quando vier o vetor.
- Paleta do favicon: degradê #EBBD3E → #FF9765, grafite #5D5D5D, carvão #1C1C1C, papel #FAF7F2. O coral nunca é texto em fundo claro (2,1:1); para isso, cobre #9A4519.
- Header: pílula flutuante do protótipo canvas (vidro sobre o hero, sólida ao rolar). Mega menu virou "Tratamentos".
- Rodapé: 4 colunas do canvas (chamada, navegação, unidades, contato).
- Hero "Pórtico" (foto cheia + Ken Burns). Sistema de larguras e grade de 12 colunas da vitrine.
- Formulário de contato monta a mensagem e abre o WhatsApp (sem servidor, nada é guardado).
- URLs: manter `/contato/` e `/o-instituto-aldo-saltini/` do site antigo; novas `/tratamentos/` e `/coworking/`. Medicina, nutrição e estética ficam fora até haver copy (301).

## Dados do cliente (site atual, lido em 04/12/2026)
- WhatsApp (62) 98243-0770 · Tel. (62) 3097-4440 / 3097-4441 / 98334-1221 · contato@institutoaldosaltini.com.br
- Goiânia: Ed. Santorini, Av. T-13, 711, St. Bueno, 74230-050 · Aparecida: Ed. Manhattan, Av. Rio Verde, s/n, Qd. 3B, S. 36, Cidade Empresarial, 74934-620
- Instagram @aldosaltini · Facebook /institutoaldosaltini
- Pendentes: horário, responsável técnico, inscrição da clínica no CRO-GO, CNPJ, função/registro de Raquel Fróes, CRN da Vitória, fotos do co-working, logo em vetor, política de privacidade.
