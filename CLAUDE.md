# Instituto Aldo Saltini · site novo

Cliente da Grifo. Clínica odontológica em Goiânia e Aparecida de Goiânia. O site atual é WordPress e será substituído.
Briefing completo: `PROMPT.md`. Copy do cliente: `docs/copy-novo-site.docx` (transcrita em `src/data/copy.ts`). Os dois ficam fora do git: o repositório é público.

## Stack
- Astro 7 + TypeScript, saída 100% estática (`build.format: 'directory'`, `trailingSlash: 'always'`) para a HostGator (cPanel, Apache, lê `.htaccess`).
- CSS puro com variáveis (`src/styles/site.css`, tudo num arquivo). Sem framework de CSS.
- Movimento: GSAP + ScrollTrigger + Lenis, pelo npm (nada de CDN). `src/scripts/base.ts` (menu e cabeçalho, sempre) só baixa `movimento.ts` no desktop sem "reduzir movimento". No celular não há GSAP: o CSS entrega o estado final.
- Fonte única: Manrope (variável, @fontsource-variable). Nada de Google Fonts (LGPD e velocidade).
- Imagens em `src/assets/imagens`, sempre pelo componente `Foto.astro` (AVIF + WebP + tamanhos responsivos, lazy abaixo da dobra). O glob do `Foto.astro` empacota tudo o que está nessa pasta, então ali só fica o que está no ar. Fotos guardadas para depois (Raquel, Vitória, Adriana, banners de medicina/estética/nutrição etc.) ficam em `src/assets/acervo/`: para usar, mover de volta.

## Comandos
- `npm run dev`: servidor local.
- `npm run build`: build de produção em `dist/`.
- `npm run build:artefato`: prévia para o claude.ai em `dist-artefato/` (só WebP e um tamanho por foto do blog, sem og:image por post, pasta `assets/`, caminhos relativos e arquivos sem uso removidos; cerca de 217 arquivos, cabe num `publish_files` com `mode: replace`). Publicar com `publish_files` no artefato `e159653d-d29d-4d51-98c0-ab90dd2a499f`.

## Deploy (HostGator via Git)
- Repositório: github.com/thalesvpacheco-sys/institutoaldosaltini (público). Código na `main`.
- `.github/workflows/deploy.yml`: a cada push na `main` roda `npm run build` e publica o conteúdo de `dist/` no branch `deploy` (gerado, não editar).
- No ar desde 11/12/2026. Na HostGator (conta `inst2203`, cPanel > Git Version Control): o repositório fica em `~/repositories/institutoaldosaltini`, na branch `deploy`. O `.cpanel.yml` (gerado pelo workflow) só **copia** o build por cima da `public_html`, sem apagar nada, porque a `public_html` também é a raiz dos domínios adicionais (spabeautysalt, saltcafebistro, checkupemumdia, checkupemumdianobrasil) e do subdomínio campanha. Para atualizar o site: push na `main`, esperar o Action terminar, e no cPanel Manage > Pull or Deploy > Update from Remote e depois Deploy HEAD Commit. O workflow empilha um commit por build no `deploy` (sem push -f) para o pull do cPanel funcionar. Arquivo removido do build não some do servidor: apagar à mão na `public_html`.
- O WordPress antigo (arquivos e o `.htaccess` dele) está em `~/wordpress-antigo`, fora da `public_html`; o banco não foi apagado. O `wp-content` tem arquivos suspeitos (`.sc_*`, `9a02692f.zip`): não restaurar sem limpeza.
- `public/.htaccess`: vale para a `public_html` inteira, então tudo é limitado ao host do Instituto e o `DirectoryIndex` mantém o `index.php` (para os outros domínios). Faz 404, HTTPS sem www, bloqueio da pasta `.git`, cache e os 301 do site antigo.

## Estrutura
- Páginas: `/` (home), `/tratamentos/`, `/o-instituto-aldo-saltini/`, `/coworking/`, `/contato/`, `/blog/` (paginado, 12 por página) e `404`. Cada uma em `src/pages/<nome>/index.astro`, com title, description, trilha (BreadcrumbList) e JSON-LD próprios via `Base.astro` (props `trilha` e `ld`). A home linka para todas; o menu e o rodapé também.
- **Blog**: 51 artigos migrados do WordPress (API JSON, 10/12/2026) para `src/content/blog/<slug>.md` (coleção em `src/content.config.ts`); imagens de destaque em `src/assets/blog/`. O nome do arquivo é a URL (`/<slug>/`, igual à do site antigo, por isso a rota `src/pages/[slug].astro`). Novo artigo = novo .md com titulo, descricao, data, atualizado, categorias e imagem. Textos migrados sem reescrita, só sem o rodapé padrão de redes; links de WhatsApp trocados pelo número oficial; o depoimento de paciente do artigo de turismo odontológico foi retirado. Em 11/12/2026 saiu tudo o que tinha risco jurídico (gratuidade, promessa de resultado, prazo sem "em casos selecionados", superlativos, pioneirismo, celebridades, Spa Beauty Salt, nutrição, benefícios de estadia, números sem fonte) e 3 artigos fora da odontologia (botox, peeling, fios: 301 para /blog/). Registro: `docs/revisao-blog.md`; originais em `docs/blog-retirado/` (fora do git). Artigo novo ou editado segue as mesmas regras.
- Topo das internas: `PageHead.astro` (trilha visível + rótulo + H1 + lead). Fecho: `CtaFinal.astro`.
- `src/data/`: textos e contatos fora dos componentes (`site.ts`, `copy.ts` com os recortes da home em `RECORTES`, `equipe.ts`).
- `src/components/`: Header, Footer, Logo, Foto; `home/` com Hero, Manifesto, Historia, Tratamentos, Equipe, Coworking, Banner, Contato.
- `src/layouts/Base.astro`: SEO (title, description, canonical, Open Graph, JSON-LD Dentist com as 2 unidades).

## Regras
- **Referências** (`referencias/`) são de outro cliente: reaproveitar só estrutura, layout, comportamento e animações. Nada de nome, logo, cores, textos ou imagens deles. A pasta está no `.gitignore` e nunca vai para o ar.
- **Não inventar** textos, números, depoimentos, credenciais ou promessas. O que faltar **não aparece no site** (nada de `[PENDENTE]` na tela); a lista fica em "Pendências do cliente", abaixo.
- Publicidade odontológica (Código de Ética do CFO): nome e CRO visíveis; sem promessa de resultado. "Em um único dia" sempre com "em casos selecionados".
- O gráfico 92%/97%/85% do site antigo não tem fonte e não entra.
- Não copiar PHP, plugins nem scripts do WordPress antigo. Só textos e imagens conferidos.
- Qualidade: mobile first, sem rolagem horizontal, um H1 por página, contraste AA, foco visível, `prefers-reduced-motion`, conteúdo visível sem JS, Lighthouse 90+.
- Formulário, WhatsApp, pixel, analytics e cookies: propor e perguntar os IDs. Nenhuma chave no código.
- Não fazer deploy nem apagar nada no servidor sem autorização. Antes do deploy: lista de URLs antigas e 301 no `.htaccess`.
- Commits: só quando o Thales pedir.

## Decisões tomadas (dez/2026)
- Nome da marca: **Instituto Aldo Saltini**. A copy fala "Grupo Salt" e "Co-Working Salt": mantida como escrita, confirmar com o cliente.
- Logo provisório: monograma "AS" do favicon em SVG + nome (`Logo.astro`). Trocar quando vier o vetor.
- Direção visual (revisão do Nalbert, 10/12): alto padrão, cantos retos, grade de 6 colunas, respiro de 128–160 px, nada colado nas bordas, Manrope Light. Paleta: papel #FAF7F2, areia #F0EAE0, carvão #1C1C1C, grafite #5D5D5D, cobre #9A4519 (rótulos em fundo claro), ouro #EBBD3E (só em fundo escuro).
- Páginas internas: só usam texto do cliente (`copy.ts`). Não existem páginas por tratamento porque não há copy (ver "Pendências"). Revelação ao rolar em CSS puro (`.rv`, scroll-driven animations).
- Home: cabeçalho que entra animado e estreita ao rolar; hero tipográfico com faixa panorâmica que abre ao rolar (pin); manifesto com palavras que acendem; números; história em 3 passos com foto fixa que troca; tratamentos numerados (cada linha abre o WhatsApp com a mensagem pronta); equipe; co-working; banner de respiro; contato; rodapé.
- Formulário: não há. Todos os CTAs abrem o WhatsApp (sem servidor, nada é guardado, sem cookies nem analytics por enquanto). Toda mensagem pronta começa com "Olá! Vi o site e..." para o cliente identificar a origem do lead (pedido do cliente, 18/12).
- Revisão do cliente (18/12/2026, PDF): CRO sempre com ponto (CRO-GO 6.655); rótulo laranja do topo das internas nunca repete a trilha (sai em contato, co-working e blog; tratamentos usa "O que fazemos de melhor"); "Odontologia de alto nível" no lugar de "Uma nova experiência em odontologia"; "em todas as etapas" no lugar de "em cada detalhe" (menos no H1 da home); "Conheça nossos profissionais"; rodapé com ano mínimo 2027. Posts sem imagem receberam fotos de banco do acervo (recepção e consultório).
- Horário: seg a sex 8h–18h, sáb e dom fechado, só da unidade Goiânia (ficha do Google, Ed. Santorini, passada pelo Thales em 10/12). Aparecida: não informado, não aparece.
- Equipe no ar: só Dr. Aldo, Dra. Camilla e Dra. Kallita (nome + função + CRO). Raquel Fróes, Vitória (CRN) e Adriana ficam fora até haver dados.
- 301 (em `public/.htaccess`): /contato/ e /o-instituto-aldo-saltini/ mantêm o endereço; /odontologia/ e /servicos-odontologicos-goiania/ → /tratamentos/; medicina, estética e loja → home; /category/*, /tag/* e /blog/page/* → /blog/. Conferido contra o wp-sitemap do site antigo (199 URLs) em 11/12/2026: todas cobertas. Os artigos do blog mantêm o endereço.

## Pendências do cliente (fora do site até chegarem)
- **Obrigatórios na publicidade odontológica (CFO)**: inscrição da clínica no CRO-GO, responsável técnico e CNPJ/razão social. O rodapé hoje mostra só "Responsável: Dr. Aldo Saltini, CRO-GO 6655".
- Política de privacidade (sem link no rodapé; o site não coleta dados nem usa cookies).
- Horário de Aparecida; função e registro de Raquel Fróes; CRN da Vitória; dados da Adriana.
- Fotos do co-working; logo em vetor; fotos da equipe em maior resolução (as atuais têm 600×900).
- Blog: os trechos de risco jurídico já saíram (ver `docs/revisao-blog.md`). Confirmar com o cliente se o "pioneiro em odontologia digital em Goiás" da copy nova tem comprovação.
- Páginas por tratamento: ainda sem copy própria.
- Onde fica o Co-Working Salt (a copy não diz a unidade): a página /coworking/ não cita cidade.

## Dados do cliente (site atual, lido em 04/12/2026)
- WhatsApp (62) 98243-0770 · Tel. (62) 3097-4440 / 3097-4441 / 98334-1221 · contato@institutoaldosaltini.com.br
- Goiânia: Ed. Santorini, Av. T-13, 711, St. Bueno, 74230-050 · Aparecida: Ed. Manhattan, Av. Rio Verde, s/n, Qd. 3B, S. 36, Cidade Empresarial, 74934-620
- Instagram @gruposaltini (corrigido pelo cliente em 18/12/2026; o link no site não mostra o @) · Facebook /institutoaldosaltini
