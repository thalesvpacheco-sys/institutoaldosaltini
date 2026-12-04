// Prévia no claude.ai: o artefato é servido fora da raiz do domínio, então
// troca caminhos absolutos ("/_astro/...", "/favicon.png", "/") por relativos.
// Uso: node scripts/relativizar.mjs dist-artefato
import { readdir, readFile, writeFile, rm } from 'node:fs/promises';
import { join, relative, sep, extname, basename } from 'node:path';

const raiz = process.argv[2];
if (!raiz) throw new Error('Informe a pasta do build.');

async function* arquivos(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* arquivos(p); else yield p;
  }
}

for await (const arq of arquivos(raiz)) {
  const ext = extname(arq);
  const prof = relative(raiz, arq).split(sep).length - 1;
  const pre = prof === 0 ? './' : '../'.repeat(prof);
  let s = await readFile(arq, 'utf8').catch(() => null);
  if (s === null || !['.html', '.css', '.js'].includes(ext)) continue;
  const antes = s;
  if (ext === '.html') {
    // href/src="/" e "/pasta/" viram arquivos index.html relativos
    s = s.replace(/(href|src|action)="\/(?!\/)([^"#?]*)/g, (_, a, cam) => {
      const alvo = cam === '' || cam.endsWith('/') ? `${cam}index.html` : cam;
      return `${a}="${pre}${alvo}`;
    });
    s = s.replace(/srcset="([^"]+)"/g, (_, v) => `srcset="${v.replace(/(^|,\s*)\/(?!\/)/g, `$1${pre}`)}"`);
  } else {
    // css/js ficam dentro da pasta de assets
    s = s.replace(/(["'(])\/(_astro|assets)\//g, '$1./');
  }
  if (s !== antes) await writeFile(arq, s);
}

// Remove o que a prévia não usa: originais não referenciados, sitemap e robots.
let texto = '';
for await (const arq of arquivos(raiz)) {
  if (['.html', '.css'].includes(extname(arq))) texto += await readFile(arq, 'utf8');
}
let removidos = 0;
for await (const arq of arquivos(raiz)) {
  const nome = basename(arq);
  const emAssets = relative(raiz, arq).startsWith('assets' + sep);
  if ((emAssets && extname(arq) !== '.css' && !texto.includes(nome)) || /^(sitemap.*\.xml|robots\.txt|\.htaccess)$/.test(nome)) {
    await rm(arq); removidos++;
  }
}
console.log('Caminhos relativizados em', raiz, '·', removidos, 'arquivos sem uso removidos');
