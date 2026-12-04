// Animações da home, portadas da vitrine (sem GSAP: o protótipo não usa).
// Regras: conteúdo visível sem JS; nada roda com prefers-reduced-motion.

const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;

// 1. Revelação por clip-path (edições)
const revelaObs = new IntersectionObserver(
  (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('visto'); revelaObs.unobserve(e.target); } }),
  { rootMargin: '0px 0px -12% 0px' },
);
document.querySelectorAll('[data-revela]').forEach((el) => (reduz ? el.classList.add('visto') : revelaObs.observe(el)));

// 2. Contadores: o HTML já traz o número final; a animação só conta até ele.
if (!reduz) {
  const contaObs = new IntersectionObserver(
    (es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      contaObs.unobserve(e.target);
      const el = e.target as HTMLElement;
      const fim = Number(el.dataset.conta);
      if (fim < 3) return;
      const t0 = performance.now();
      const passo = (agora: number) => {
        const p = Math.min(1, (agora - t0) / 1400);
        el.textContent = String(Math.round(fim * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(passo);
      };
      requestAnimationFrame(passo);
    }),
    { threshold: 0.6 },
  );
  document.querySelectorAll('[data-conta]').forEach((el) => contaObs.observe(el));
}

// 3. Manifesto: palavras acendem com a rolagem
const frase = document.querySelector<HTMLElement>('[data-palavras]');
let palavras: HTMLElement[] = [];
if (frase && !reduz) {
  const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  frase.innerHTML = (frase.textContent ?? '').trim().split(/\s+/).map((w) => `<span class="w">${esc(w)}</span>`).join(' ');
  palavras = [...frase.querySelectorAll<HTMLElement>('.w')];
}

// 4. Parallax leve nas figuras marcadas
const par = [...document.querySelectorAll<HTMLElement>('[data-par]')];

let pendente = false;
function rola() {
  pendente = false;
  const vh = innerHeight;
  par.forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.bottom < 0 || r.top > vh) return;
    const c = (r.top + r.height / 2 - vh / 2) / vh;
    el.style.setProperty('--py', `${(c * -36).toFixed(1)}px`);
  });
  if (frase && palavras.length) {
    const r = frase.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
    palavras.forEach((w, i) => {
      const a = Math.min(1, Math.max(0, p * palavras.length * 1.15 - i));
      w.style.setProperty('--o', (0.16 + 0.84 * a).toFixed(2));
    });
  }
}
if (!reduz) {
  addEventListener('scroll', () => { if (!pendente) { pendente = true; requestAnimationFrame(rola); } }, { passive: true });
  addEventListener('resize', rola);
  rola();
}

// 5. Reel arrastável: setas, teclado e arraste com mouse (toque já é nativo)
document.querySelectorAll<HTMLElement>('[data-reel]').forEach((reel) => {
  const passo = () => reel.clientWidth * 0.6;
  const vai = (d: number) => reel.scrollBy({ left: d * passo(), behavior: reduz ? 'auto' : 'smooth' });
  reel.closest('section')?.querySelectorAll<HTMLButtonElement>('[data-reel-dir]').forEach((b) =>
    b.addEventListener('click', () => vai(Number(b.dataset.reelDir))),
  );
  reel.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); vai(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); vai(-1); }
  });
  let x0: number | null = null, s0 = 0;
  reel.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse') return;
    x0 = e.clientX; s0 = reel.scrollLeft; reel.classList.add('arrasta');
  });
  addEventListener('pointermove', (e) => { if (x0 !== null) reel.scrollLeft = s0 - (e.clientX - x0); });
  addEventListener('pointerup', () => { if (x0 === null) return; x0 = null; reel.classList.remove('arrasta'); });
});

// 6. Formulário → WhatsApp com mensagem montada. O envio continua nativo (GET para wa.me),
// só trocamos o campo "text" pela mensagem completa.
document.querySelectorAll<HTMLFormElement>('[data-form-whats]').forEach((f) => {
  const area = f.querySelector<HTMLTextAreaElement>('#f-msg');
  const oculto = document.createElement('input');
  oculto.type = 'hidden';
  f.append(oculto);
  area?.removeAttribute('name');
  oculto.name = 'text';
  f.addEventListener('submit', () => {
    const nome = (f.querySelector<HTMLInputElement>('#f-nome')?.value ?? '').trim();
    const assunto = f.querySelector<HTMLSelectElement>('#f-int')?.value ?? '';
    const msg = (f.querySelector<HTMLTextAreaElement>('#f-msg')?.value ?? '').trim();
    const texto = ['Olá!', nome && `Meu nome é ${nome}.`, assunto && `Assunto: ${assunto}.`, msg].filter(Boolean).join(' ');
    oculto.value = texto;
  });
});
