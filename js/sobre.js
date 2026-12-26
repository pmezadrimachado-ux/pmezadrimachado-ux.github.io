// O caminho do Pedro desenhado como a montanha do Saldo: cada degrau é uma etapa, e a bandeira marca a escolhida.
import { serra, pinho, NUVEM } from './cena.js';
const ETAPAS = [
  ['Faculdade', 'Faculdade', 'Estudo Publicidade e Propaganda na Cásper Líbero, em São Paulo.'],
  ['Aprendiz', 'Aprendiz', 'Entrei em janeiro de 2025, caí na área comercial e gostei de resolver problema com número.'],
  ['Planejamento', 'Planejamento comercial', 'Virei assistente em outubro de 2025. Trabalho com preço, marketplaces e dashboards.'],
  ['IA', 'Ferramentas com IA', 'Em 2026, comecei a construir com IA as ferramentas que faltavam no meu trabalho.'],
];
const $ = s => document.querySelector(s), box = $('.serra'), passos = $('.passos');
let sel = ETAPAS.length - 1, P = [];
const curva = p => p.map(([x, y], i) => { if (!i) return `M${x} ${y}`; const [a, b] = p[i - 1], m = (a + x) / 2; return `C${m} ${b} ${m} ${y} ${x} ${y}`; }).join('');
box.insertAdjacentHTML('afterbegin', '<svg aria-hidden="true"></svg>');
passos.innerHTML = ETAPAS.map(([r], i) => `<button data-i="${i}">${r}</button>`).join('');

function desenha() {
  const W = box.clientWidth, H = box.clientHeight, larga = matchMedia('(min-width:56.25em)').matches, Y = y => y * H, X = x => x * W;
  P = (larga ? [[.45, .86], [.585, .71], [.735, .55], [.885, .37]] : [[.19, .74], [.4, .55], [.64, .36], [.86, .17]]).map(([x, y]) => [X(x), Y(y)]);
  const base = H + 2, crista = [[-20, larga ? Y(1.02) : Y(.92)], ...(larga ? [[X(.24), Y(.97)]] : []), ...P, [W + (larga ? 160 : 60), Y(larga ? .62 : .42)]], d = curva(crista);
  const mata = (larga ? [[.33, .95, 40], [.375, .925, 28], [.655, .69, 34], [.80, .52, 30], [.965, .46, 44]] : [[.045, .95, 24], [.30, .72, 20], [.52, .54, 22]]).map(([x, y, h], i) => pinho(X(x), Y(y), h, i % 2 ? '#0F4A2F' : '#1B6A43')).join('');
  $('.serra>svg').setAttribute('viewBox', `0 0 ${W} ${H}`);
  $('.serra>svg').innerHTML = `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--m0)"/><stop offset="1" stop-color="var(--m1)"/></linearGradient></defs>
  <circle cx="${X(larga ? .655 : .13)}" cy="${Y(larga ? .2 : .2)}" r="${larga ? 44 : 27}" fill="#FFD93B"/><circle cx="${X(larga ? .655 : .13)}" cy="${Y(.2)}" r="${larga ? 60 : 37}" fill="#FFD93B" opacity=".25"/>
  <g fill="#fff" opacity=".85"><g class="nuv"><path transform="translate(${X(larga ? .7 : .3)} ${Y(larga ? .27 : .12)}) scale(${larga ? 1.3 : .6})" d="${NUVEM}"/></g><g class="nuv"><path transform="translate(${X(larga ? .55 : .02)} ${Y(larga ? .42 : .38)}) scale(${larga ? .9 : .5})" d="${NUVEM}"/></g></g>
  <path fill="var(--nev)" d="${curva([[-10, Y(.62)], [X(.2), Y(larga ? .66 : .5)], [X(.45), Y(.72)], [X(.72), Y(larga ? .5 : .42)], [W + 20, Y(.6)]])}V${base}H-10Z"/>
  <path fill="var(--tras)" d="${curva([[-10, Y(.8)], [X(.16), Y(.74)], [X(.36), Y(.82)], [X(.6), Y(.68)], [W + 20, Y(.76)]])}V${base}H-10Z"/>
  <path fill="url(#g)" d="${d}V${base}H-20Z"/><path d="${d}" transform="translate(0 9)" fill="none" stroke="#E6F5A8" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 10" opacity=".9"/>${mata}
  <g class="band"><path d="M0 2V-46" stroke="#14201A" stroke-width="4" stroke-linecap="round"/><path d="M2-46 38-34 2-21Z" fill="#F0563A"/></g>`;
  passos.querySelectorAll('button').forEach((b, i) => { b.style.left = Math.max(b.offsetWidth / 2 + 12, Math.min(P[i][0], W - b.offsetWidth / 2 - 12)) + 'px'; b.style.top = P[i][1] + 20 + 'px'; });
  marca();
}
function marca() {
  $('.band').style.transform = `translate(${P[sel][0]}px,${P[sel][1]}px)`;
  passos.querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-pressed', i === sel));
  $('.conta b').textContent = ETAPAS[sel][1]; $('.conta p').textContent = ETAPAS[sel][2];
}
passos.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { sel = +b.dataset.i; marca(); $('.conta').scrollIntoView({ block: 'nearest' }); } });
new ResizeObserver(desenha).observe(box); document.fonts?.ready.then(desenha);
// O método: em tela larga, uma trilha que desce à terra onde a IA entra; no celular, uma lista que abre um passo por vez.
const como = $('.como'), passosM = [...como.querySelectorAll('.trilha li')], largo = matchMedia('(min-width:56.25em)');
como.insertAdjacentHTML('afterbegin', '<svg aria-hidden="true"></svg>');
function metodo() {
  passosM.forEach((li, i) => {
    const h = li.querySelector('h3'), p = li.querySelector('p'), t = h.textContent; p.id = 'passo' + i;
    if (largo.matches) { h.textContent = t; p.hidden = false; } else { h.innerHTML = `<button aria-expanded="${!i}" aria-controls="passo${i}">${t}</button>`; p.hidden = !!i; }
  });
  // tela muito baixa: começa tudo fechado, para os seis passos aparecerem juntos
  if (!largo.matches && como.offsetHeight > innerHeight) { passosM[0].querySelector('button').setAttribute('aria-expanded', false); passosM[0].querySelector('p').hidden = true; }
  trilha();
}
function trilha() {
  const s = como.querySelector('svg'); if (!largo.matches) { s.innerHTML = ''; return; }
  const o = como.getBoundingClientRect(), W = o.width, H = o.height, pt = passosM.map(li => { const r = li.querySelector('i').getBoundingClientRect(); return [r.left - o.left + r.width / 2, r.top - o.top + r.height / 2]; });
  const cima = pt[0][1], meio = cima + (pt[2][1] - cima) * .5, linha = curva([[-60, cima + 14], ...pt, [W + 60, cima - 10]]);
  const chao = curva([[-10, meio + 6], [W * .22, meio - 8], [W * .5, meio + 8], [W * .78, meio - 6], [W + 10, meio + 4]]) + `V${H + 2}H-10Z`;
  s.setAttribute('viewBox', `0 0 ${W} ${H}`);
  s.innerHTML = `<clipPath id="terra"><path d="${chao}"/></clipPath><path d="${linha}" fill="none" stroke="var(--ac)" stroke-width="4" stroke-linecap="round" stroke-dasharray=".1 11"/>
  <path d="${chao}" fill="var(--chao)"/><path d="${linha}" clip-path="url(#terra)" fill="none" stroke="var(--am)" stroke-width="4" stroke-linecap="round" stroke-dasharray=".1 11"/>
  ${[[.05, 34], [.075, 22], [.965, 40], [.94, 24]].map(([x, h]) => pinho(W * x, meio + 8, h, '#0E3B25')).join('')}`;
}
como.addEventListener('click', e => { const b = e.target.closest('.trilha button'); if (!b) return; const abre = b.getAttribute('aria-expanded') !== 'true';
  passosM.forEach(li => { const x = li.querySelector('button'), on = x === b && abre; x.setAttribute('aria-expanded', on); li.querySelector('p').hidden = !on; }); });
largo.addEventListener('change', metodo); new ResizeObserver(trilha).observe(como); metodo(); document.fonts?.ready.then(trilha);
$('.fim .fundo').innerHTML = serra(innerWidth < 900 ? 530 : 1050);
