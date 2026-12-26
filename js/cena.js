// A serra do Saldo, com o mesmo pinheiro, a mesma nuvem e as mesmas cores do app (js/cena.js).
export const pinho = (x, y, h, c, k = '') => `<path ${k} transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(h / 40).toFixed(3)})" style="fill:${c}" d="M0-42 9-26H5L13-13H7L16 0H2V5H-2V0H-16L-7-13H-13L-5-26H-9Z"/>`;
export const NUVEM = 'M13 24h74a13 13 0 0 0-8-24 21 21 0 0 0-38-5 16 16 0 0 0-26 8 11 11 0 0 0-2 21Z';
// Paisagem de enfeite: ocupa a largura toda e fica presa embaixo. px: onde fica o pico, de 0 a 1440.
export function serra(px = 560, frente = true) {
  const m = `M-40 520C60 470 ${px - 420} 440 ${px - 300} 372S${px - 190} 300 ${px - 130} 262S${px - 62} 96 ${px} 92S${px + 80} 210 ${px + 140} 262S${px + 300} 400 ${px + 420} 432S1400 470 1500 500V620H-40Z`;
  const mata = [[-262, 350, 26], [-214, 318, 34], [-168, 296, 24], [-120, 268, 32], [-74, 200, 20], [96, 240, 26], [146, 282, 34], [204, 330, 24], [262, 372, 36], [330, 408, 26]].map(([d, y, h], i) => pinho(px + d, y + 12, h, i % 2 ? '#0F4A2F' : '#1B6A43')).join('');
  return `<svg viewBox="0 0 1440 600" preserveAspectRatio="xMidYMax slice" width="100%" height="100%" aria-hidden="true"><defs><linearGradient id="mt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--m0)"/><stop offset="1" style="stop-color:var(--m1)"/></linearGradient></defs>
  <path style="fill:var(--nev)" d="M0 330C120 250 210 210 330 240S560 320 700 250S960 90 1100 130S1330 260 1440 220V600H0Z"/>
  <path style="fill:var(--tras)" d="M0 400C140 330 260 350 400 330S640 300 800 340S1060 230 1180 240S1360 330 1440 320V600H0Z"/>
  <path d="${m}" fill="url(#mt)"/>${mata}<path d="M${px} 94V44" stroke="#14201A" stroke-width="4"/><path d="M${px + 2} 44l40 13-40 14Z" fill="#F0563A"/>
  ${frente ? `<path style="fill:var(--chao)" d="M0 500C230 460 420 480 660 506S1180 470 1440 500V600H0Z"/>${[[50, 46], [112, 66], [176, 44], [1230, 62], [1300, 42], [1370, 70]].map(([x, h]) => pinho(x, 496, h, 'var(--chao)')).join('')}` : ''}</svg>`;
}
