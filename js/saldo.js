// A demonstração é uma cópia do Saldo com dados inventados e banco próprio (ver ../montar_demo.py).
import { pinho } from './cena.js';
const $ = s => document.querySelector(s), vidro = $('.vidro'), tela = $('.vidro iframe'), bts = [...document.querySelectorAll('.faz button')];
// colinas baixas: a montanha de verdade está dentro do app
$('.app .fundo').innerHTML = `<svg viewBox="0 0 1440 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path fill="var(--nev)" d="M-900 150C-300 40 100 30 420 110S1000 170 1440 60 2100 90 2400 120V330H-900Z"/><path fill="var(--tras)" d="M-900 200C-200 120 260 230 620 190S1200 110 1500 170 2200 200 2400 170V330H-900Z"/><path fill="var(--chao)" d="M-900 290C-100 240 500 270 800 280S1500 250 2400 280V330H-900Z"/>${[[60, 270, 44], [110, 268, 64], [165, 268, 38], [930, 280, 40], [975, 280, 58], [1400, 268, 60], [1450, 268, 42]].map(([x, y, h]) => pinho(x, y, h, '#0E3B25')).join('')}</svg>`;
const ajusta = () => { const k = vidro.clientWidth / 375; tela.style.transform = `scale(${k})`; tela.style.borderRadius = 36 / k + 'px'; tela.style.height = vidro.clientHeight / vidro.clientWidth * 375 + 'px'; };
new ResizeObserver(ajusta).observe(vidro);
const espera = (f, n = 60) => new Promise(ok => { const t = () => { const r = f(); if (r || !n--) ok(r); else setTimeout(t, 50); }; t(); });
// Enquanto não abre, avisa; se passar de 10 s, oferece o app de verdade e continua tentando.
const aviso = $('p.espera[role]'), abrindo = setTimeout(() => { aviso.textContent = 'Abrindo a demonstração…'; aviso.hidden = false; }, 1200);
const falhou = setTimeout(() => { aviso.innerHTML = 'A demonstração não abriu. <a href="https://pmezadrimachado-ux.github.io/saldo/" target="_blank" rel="noopener">Abrir o Saldo</a>'; aviso.hidden = false; $('.faz').hidden = $('.diz').hidden = true; }, 10000);
const pronto = espera(() => { const d = tela.contentDocument; return d?.querySelector('#tabs') && !d.querySelector('#tabs').hidden && d.querySelector('#view')?.children.length; }, 2400).then(ok => {
  if (!ok) return new Promise(() => {}); // não abriu: os botões ficam fora da tela
  clearTimeout(abrindo); clearTimeout(falhou); aviso.hidden = true; $('.faz').hidden = $('.diz').hidden = false; tela.classList.add('on');
});
let vez = 0;
async function mostra(f) {
  const eu = ++vez; await pronto; const w = tela.contentWindow, d = tela.contentDocument;
  if (d.querySelector('#sheet').getAttribute('aria-hidden') === 'false' && f !== 'lancar') { d.querySelector('#sheet [data-act="close"]').click(); await espera(() => !w.history.state?.camada, 30); } // o app volta uma página sozinho ao fechar a folha
  if (eu !== vez) return;
  w.location.replace(new URL(f === 'sem' || f === 'mes' ? '#relatorios' : '#inicio', w.location.href)); // replace: o Voltar do navegador sai da página
  if (f === 'saldo') w.scrollTo({ top: 0, behavior: 'smooth' });
  if (f === 'lancar' && d.querySelector('#sheet').getAttribute('aria-hidden') !== 'false') { await new Promise(r => setTimeout(r, 120)); d.querySelector('#plus').click(); }
  if (f === 'sem' || f === 'mes') { const b = await espera(() => [...d.querySelectorAll('#relSeg button')].find(x => x.textContent.trim() === (f === 'sem' ? 'Semana' : 'Meses'))); if (eu === vez) { b?.click(); w.scrollTo(0, 0); } }
}
bts.forEach(b => b.onclick = () => {
  bts.forEach(x => x.setAttribute('aria-pressed', x === b)); $('.diz').textContent = b.querySelector('span').textContent; mostra(b.dataset.f);
  if (!matchMedia('(min-width:56.25em)').matches) $('.vivo').scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
});
