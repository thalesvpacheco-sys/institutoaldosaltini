// Script leve, sempre carregado: menu do celular e cabeçalho que estreita ao rolar.
// O movimento pesado (GSAP + Lenis) só é baixado no desktop e sem "reduzir movimento".

const hd = document.getElementById('hd');
const botao = document.querySelector<HTMLButtonElement>('[data-menu]');

function fecha() {
  if (!hd || !botao) return;
  hd.classList.remove('ab');
  botao.setAttribute('aria-expanded', 'false');
  botao.textContent = 'Menu';
}

if (hd && botao) {
  botao.addEventListener('click', () => {
    const aberto = hd.classList.toggle('ab');
    botao.setAttribute('aria-expanded', String(aberto));
    botao.textContent = aberto ? 'Fechar' : 'Menu';
  });
  hd.querySelectorAll('.hd-m a').forEach((a) => a.addEventListener('click', fecha));
  addEventListener('keydown', (e) => { if (e.key === 'Escape') { fecha(); botao.focus(); } });
}

let pendente = false;
function atualiza() {
  pendente = false;
  hd?.classList.toggle('cp', scrollY > 80);
}
addEventListener('scroll', () => { if (!pendente) { pendente = true; requestAnimationFrame(atualiza); } }, { passive: true });
atualiza();

// O movimento (hero fixo, história, etc.) existe só na home.
const desktopComMovimento = matchMedia('(min-width: 901px) and (prefers-reduced-motion: no-preference)').matches;
if (desktopComMovimento && document.getElementById('hfr')) {
  import('./movimento').catch(() => document.documentElement.classList.remove('mv'));
} else {
  document.documentElement.classList.remove('mv');
}
