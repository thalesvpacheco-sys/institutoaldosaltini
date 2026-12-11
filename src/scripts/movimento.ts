// Movimento do desktop: GSAP + ScrollTrigger + Lenis (todos servidos pelo próprio site).
// Sem este arquivo a página continua completa: o CSS já entrega o estado final de tudo.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);
const q = <T extends Element = HTMLElement>(s: string) => document.querySelector<T>(s);
const qa = <T extends Element = HTMLElement>(s: string) => gsap.utils.toArray<T>(s);

/* rolagem suave + âncoras */
const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((t) => lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);
document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href') ?? '';
    if (id.length < 2) return;
    const alvo = document.querySelector(id);
    if (!alvo) return;
    e.preventDefault();
    const y = alvo.getBoundingClientRect().top + scrollY - (id === '#topo' ? 0 : 68);
    lenis.scrollTo(y, { duration: 1.4 });
  });
});

const hd = q('#hd')!;
const fr = q('#hfr')!;
const im = fr.querySelector('img')!;

/* 1. entrada: cabeçalho e título do hero (estados iniciais aplicados antes de soltar a classe .mv) */
gsap.set(hd, { yPercent: -100, opacity: 1 });
gsap.set('.hd-ln', { scaleX: 0 });
gsap.set('.hd .logo', { opacity: 0, y: -10 });
gsap.set('.hd nav a, .hd-r > *', { opacity: 0, y: -10 });
gsap.set('.hero h1 .mk > span', { yPercent: 110, opacity: 1 });
gsap.set('[data-in]', { opacity: 0, y: 18 });
gsap.set(fr, { '--v': 24 });
gsap.set(im, { scale: 1.22 });
document.documentElement.classList.remove('mv');

gsap.timeline({ defaults: { ease: 'power3.out' } })
  .to(hd, { yPercent: 0, duration: 0.9 })
  .to('.hd-ln', { scaleX: 1, duration: 1.2, ease: 'power2.inOut' }, 0.15)
  .to('.hd .logo', { opacity: 1, y: 0, duration: 0.7 }, 0.45)
  .to('.hd nav a, .hd-r > *', { opacity: 1, y: 0, duration: 0.6, stagger: 0.07 }, 0.55)
  .to('.hero h1 .mk > span', { yPercent: 0, duration: 1.1, stagger: 0.12 }, 0.7)
  .to('[data-in]', { opacity: 1, y: 0, duration: 0.8, stagger: 0.1 }, 0.9);

/* 2. hero fixo: a faixa panorâmica abre até a foto inteira */
gsap.timeline({
  defaults: { ease: 'none' },
  scrollTrigger: { trigger: '.hero', start: 'top top', end: '+=1000', pin: true, scrub: 0.6, anticipatePin: 1 },
})
  .to(fr, { '--v': 0, duration: 1 }, 0)
  .to(im, { scale: 1, duration: 1 }, 0)
  .to('#hint', { opacity: 0, duration: 0.2 }, 0)
  .to('.hero-cap', { opacity: 1, duration: 0.3 }, 0.8)
  .to({}, { duration: 0.25 });

/* 3. manifesto: palavras acendem com a rolagem */
const man = q('#man');
if (man) {
  const texto = man.textContent!.trim();
  man.setAttribute('aria-label', texto);
  man.innerHTML = texto.split(/\s+/).map((w) => `<span class="w" aria-hidden="true">${w} </span>`).join('');
  gsap.fromTo('#man .w', { opacity: 0.14 }, { opacity: 1, ease: 'none', stagger: 0.12, scrollTrigger: { trigger: man, start: 'top 78%', end: 'bottom 52%', scrub: true } });
}

/* 4. números */
qa('[data-n]').forEach((el) => {
  const fim = Number(el.dataset.n);
  const pre = el.dataset.pre ?? '';
  const o = { v: 0 };
  el.textContent = pre + '0';
  ScrollTrigger.create({
    trigger: el, start: 'top 88%', once: true,
    onEnter: () => gsap.to(o, { v: fim, duration: 1.6, ease: 'power2.out', onUpdate: () => { el.textContent = pre + Math.round(o.v); } }),
  });
});
gsap.from('.nums > div', { opacity: 0, y: 30, duration: 0.9, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger: '.nums', start: 'top 85%' } });

/* 5. história: foto fixa que troca a cada passo */
q('.story')?.classList.add('anim');
const imgs = qa('.story-img .fr');
const passos = qa('.step');
const cnt = q('#cnt');
let atual = 0;
let z = 1;
gsap.set(imgs.slice(1), { clipPath: 'inset(100% 0% 0% 0%)' });
function mostra(i: number) {
  if (i === atual) return;
  atual = i; z++;
  passos.forEach((s, k) => s.classList.toggle('on', k === i));
  if (cnt) cnt.textContent = `0${i + 1} / 0${imgs.length}`;
  imgs[i].style.zIndex = String(z);
  gsap.fromTo(imgs[i], { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'power3.inOut', overwrite: true });
  gsap.fromTo(imgs[i].querySelector('img'), { scale: 1.18 }, { scale: 1, duration: 1.4, ease: 'power3.out' });
}
passos.forEach((s, i) => ScrollTrigger.create({ trigger: s, start: 'top 55%', end: 'bottom 55%', onToggle: (self) => { if (self.isActive) mostra(i); } }));

/* 6. tratamentos: filetes se desenham, linhas entram em sequência */
gsap.fromTo('#trat-l .row', { opacity: 0, y: 24, '--s': 0 }, { opacity: 1, y: 0, '--s': 1, duration: 1, stagger: 0.08, ease: 'power3.out', scrollTrigger: { trigger: '#trat-l', start: 'top 82%' } });

/* 7. equipe: retratos se revelam de baixo para cima */
qa('.pf').forEach((f, i) => {
  const moldura = f.querySelector('.fr')!;
  const foto = moldura.querySelector('img')!;
  const st = { trigger: f, start: 'top 85%' };
  gsap.fromTo(moldura, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'power3.inOut', delay: i * 0.1, scrollTrigger: st });
  gsap.fromTo(foto, { scale: 1.25 }, { scale: 1, duration: 1.6, ease: 'power3.out', delay: i * 0.1, scrollTrigger: st });
  gsap.from(f.querySelector('figcaption'), { opacity: 0, y: 16, duration: 0.8, delay: 0.5 + i * 0.1, scrollTrigger: st });
});

/* 8. blocos de texto sobem ao entrar */
qa('.cw-m > div, .ct address, .ft-brand, .ft-c1, .ft-c2, .ft-ct').forEach((el) => {
  gsap.from(el, { opacity: 0, y: 28, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' } });
});

/* 9. banner: abre na vertical e a foto desliza */
gsap.set('#bn', { '--v': 22 });
gsap.to('#bn', { '--v': 0, ease: 'none', scrollTrigger: { trigger: '#bn', start: 'top 92%', end: 'top 35%', scrub: 0.6 } });
gsap.fromTo('.bn-par', { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '#bn', start: 'top bottom', end: 'bottom top', scrub: true } });
gsap.from('.bn-tx > *', { opacity: 0, y: 24, duration: 0.9, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: '#bn', start: 'top 55%' } });

/* 10. palavra grande do rodapé sobe */
gsap.from('.ft-word', { yPercent: 30, opacity: 0, duration: 1.4, ease: 'power3.out', scrollTrigger: { trigger: '.ft-word', start: 'top 105%' } });

addEventListener('load', () => ScrollTrigger.refresh());
