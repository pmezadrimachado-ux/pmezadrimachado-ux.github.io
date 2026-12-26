// Dados INVENTADOS para testar as telas. Só existe nesta cópia, não vai para o app.
// ?demo=meses  6 meses de uso, com cartão · ?demo=novo  app novo + extrato antigo
// ?demo=aperto saldo negativo e fatura vencida
// ?demo=calmo  dentro do normal · ?demo=vazio  acabou de instalar
import * as R from './regras.js';
import * as E from './entradas.js';
import * as P from './parcelas.js';

export function demo(tipo, HOJE = R.hoje()) {
  if (tipo.startsWith('estudo')) { // salário no dia 15 e no último dia útil, com uma compra fora do comum nesta semana
    const st = base(tipo === 'estudoruim' ? 'meses' : 'calmo', HOJE), mes = R.mesKey(HOJE), n = tipo === 'estudoruim';
    st.cfg.entradas = [{ id: 'e1', nome: 'Adiantamento', cat: 'salario', ac: 'corrente', v: 190000, regra: 'antes', dia: 15, desde: R.somaMeses(mes, -6) }, { id: 'e2', nome: 'Salário', cat: 'salario', ac: 'corrente', v: 290000, regra: 'ultimo', dia: 31, desde: R.somaMeses(mes, -7) }];
    const mais = [];
    for (const x of st.tx) if (x.cat === 'salario') { const e = st.cfg.entradas[x.v === 190000 ? 0 : 1], m = e.id === 'e1' ? R.mesKey(x.d) : R.somaMeses(R.mesKey(x.d), -1); x.d = E.caiEm(e, m); x.ent = e.id; x.entm = m; x.pre = x.d < st.cfg.criado; }
    if (!st.tx.some(x => x.ent === 'e1' && x.entm === mes)) mais.push({ ...st.tx.find(x => x.ent === 'e1'), id: 'adi', d: E.caiEm(st.cfg.entradas[0], mes), entm: mes });
    const g = st.tx.find(x => x.t === 'd' && x.ac === 'cartao' && !x.fix); mais.push(R.montarTx(st, { ...g, id: 'tenis', d: R.somaDias(HOJE, -3), v: 38990, desc: 'Centauro', cat: 'compras', comp: undefined }));
    st.tx.push(...mais); st.cfg.ini.corrente += n ? -338000 : 0; st.cfg.criado = R.somaMeses(mes, -6) + '-01'; return st;
  }
  if (tipo === 'rep') { // um gasto de valor fixo (condução) para ver o Repetir com valor
    const st = base('meses', HOJE);
    for (let i = 1; i < 12; i += 2) st.tx.push(R.montarTx(st, { id: 'mt' + i, criado: 1.1e12 - i, d: R.somaDias(HOJE, -i), t: 'd', v: 1040, desc: 'Metrô', cat: 'transporte', ac: 'corrente' }));
    return st;
  }
  return base(tipo, HOJE);
}
function base(tipo, HOJE) {
  let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const pick = a => a[Math.floor(rnd() * a.length)], entre = (a, b) => Math.round(a + rnd() * (b - a));
  const novo = tipo === 'novo', mesHoje = R.mesKey(HOJE), ini = R.somaMeses(mesHoje, -6);
  const cfg = {
    v: 1, criado: novo ? R.somaDias(HOJE, -4) : ini + '-01', ini: { corrente: novo ? 154000 : 40000, reserva: 420000, vale: 18000 },
    cartao: { fecha: 3, vence: 10, limite: 600000 }, faturasIni: novo ? { [R.somaMeses(mesHoje, 1)]: 81240 } : {}, reserva: true, vale: true,
    reembolsoOk: true, ultimoBackup: R.somaDias(HOJE, -5),
    fixas: [
      { id: 'f1', nome: 'Aluguel', cat: 'casa', ac: 'corrente', v: 145000, dia: 5, desde: novo ? R.somaMeses(mesHoje, 1) : ini },
      { id: 'f2', nome: 'Vivo Fibra', cat: 'casa', ac: 'corrente', v: 11990, dia: 23, desde: novo ? mesHoje : ini },
      { id: 'f3', nome: 'Enel', cat: 'casa', ac: 'corrente', v: 11800, dia: 27, varia: true, desde: novo ? mesHoje : ini },
      { id: 'f4', nome: 'Smart Fit', cat: 'saude', ac: 'cartao', v: 11990, dia: 8, desde: novo ? R.somaMeses(mesHoje, 1) : ini },
      { id: 'f5', nome: 'Spotify', cat: 'assinaturas', ac: 'cartao', v: 2390, dia: 14, desde: novo ? R.somaMeses(mesHoje, 1) : ini },
    ],
    orc: tipo === 'vazio' ? undefined : { teto: 420000, cats: { delivery: 40000, mercado: 90000, lazer: 30000, transporte: 35000 } },
  };
  if (tipo === 'vazio') { cfg.criado = HOJE; cfg.fixas = []; return { cfg, tx: [] }; }
  const st = { cfg, tx: [] };
  if (tipo === 'aperto') cfg.ini.corrente -= 790000; // saldo negativo e fatura vencida
  let n = 0;
  const add = x => {
    if (x.d > HOJE) return;
    const pre = novo && x.d < cfg.criado;
    if (pre && (x.ac === 'cartao' || x.ac === 'vale')) return; // o extrato só tem a corrente
    st.tx.push(R.montarTx(st, { id: 'demo' + n, criado: 1e12 + n++, pre, ...x }));
  };
  const GASTOS = [ // [nome, cat, de, até, vezes por mês, contas]
    ['iFood', 'delivery', 3200, 6800, 5, ['cartao']], ['Rappi', 'delivery', 3900, 7600, 1.5, ['cartao']],
    ['Pão de Açúcar', 'mercado', 9000, 23000, 3, ['corrente', 'cartao']], ['Hortifruti da Praça', 'mercado', 2800, 6500, 3, ['corrente']],
    ['Uber', 'transporte', 1400, 3600, 7, ['cartao']], ['Metrô', 'transporte', 1040, 1040, 4, ['corrente']],
    ['Padaria Bella Paulista', 'restaurante', 1800, 4600, 4, ['vale', 'corrente']], ['Spoleto', 'restaurante', 3200, 4400, 4, ['vale']],
    ['Drogasil', 'saude', 2400, 9800, 1.3, ['cartao']], ['Cinemark', 'lazer', 4800, 8600, 1.2, ['cartao']], ['Boteco São Bento', 'lazer', 6000, 11500, 1.5, ['corrente']],
    ['Amazon', 'compras', 4500, 17500, 1.4, ['cartao']],
  ];
  for (let i = -6; i <= 0; i++) {
    const m = R.somaMeses(mesHoje, i), ult = +R.diaNoMes(m, 31).slice(8), D = d => R.diaNoMes(m, d);
    add({ d: D(5), t: 'r', v: 290000, desc: 'Salário', cat: 'salario', ac: 'corrente' });
    add({ d: D(20), t: 'r', v: 190000, desc: 'Adiantamento', cat: 'salario', ac: 'corrente' });
    if (i % 3 === 0) add({ d: D(12), t: 'r', v: 45000, desc: 'Venda na OLX', cat: 'extra', ac: 'corrente' });
    add({ d: D(1), t: 'r', v: 38000, desc: "Recarga do VR", cat: 'recarga', ac: 'vale' });
    add({ d: D(6), t: 't', v: i === -2 ? 20000 : 40000, desc: 'Para a reserva', cat: 'reserva', de: 'corrente', para: 'reserva' });
    for (const f of cfg.fixas) add({ d: D(f.dia), t: 'd', v: f.varia ? entre(9500, 13800) : f.v, desc: f.nome, cat: f.cat, ac: f.ac, ...(m >= f.desde ? { fix: f.id, fixm: m } : {}) });
    for (const [desc, c, a, b, q, acs] of GASTOS) {
      let vezes = Math.floor(q) + (rnd() < q % 1 ? 1 : 0);
      if (i === 0 && tipo !== 'calmo') { if (desc === 'iFood') vezes = 11; if (desc === 'Uber') vezes = 5; if (desc === 'Amazon') vezes = 3; }
      for (let k = 0; k < vezes; k++) add({ d: D(1 + Math.floor((k + rnd()) / vezes * ult)), t: 'd', v: entre(a, b), desc, cat: c, ac: pick(acs) });
    }
    if (i === -3) add({ d: D(17), t: 'd', v: 89900, desc: 'Passagem Azul', cat: 'lazer', ac: 'cartao' });
    // pagamento da fatura no vencimento
    if (novo) add({ d: D(10), t: 't', v: entre(130000, 190000), desc: 'Pagamento de fatura', cat: 'fatura', de: 'corrente', para: 'cartao', comp: m });
    else { const v = R.faturas(st)[m] || 0; if (v > 0 && !(tipo === 'aperto' && i === 0)) add({ d: D(10), t: 't', v, desc: 'Pagamento de fatura', cat: 'fatura', de: 'corrente', para: 'cartao', comp: m }); }
  }
  return st;
}

// ?demo=aviso: uma planilha de mentira com avisos do banco e Apple Pay (textos inventados).
export async function ligaAvisos(DB) {
  const URL0 = 'https://script.google.com/macros/s/demonstracao/exec', st = await DB.carregar();
  st.cfg.caixa = { url: URL0, vistos: [], cartoes: { itau: 'cartao', 'avisos itau': 'cartao' } };
  await DB.substituir(st);
  const d = R.hoje(), av = (id, h, loja) => ({ id, quando: `${d}T${h}`, valor: 'aviso', loja, cartao: 'Itaú' });
  const compras = [
    { id: 'z1', quando: `${d}T08:10:00`, valor: 'R$ 18,40', loja: 'UBER *TRIP', cartao: 'Itaú' }, av('z2', '08:10:04', 'Compra aprovada no crédito: R$ 18,40 em UBER *TRIP'),
    av('z3', '09:30:00', 'Compra aprovada no crédito: R$ 89,90 em AMAZON'), av('z4', '10:05:00', 'Pix enviado: R$ 45,00 para ANA SOUZA'),
    av('z5', '10:40:00', 'Pix agendado para 28/12: R$ 100,00 para CARLOS LIMA'), av('z6', '11:00:00', 'Compra recusada: R$ 50,00 em LOJA'),
  ];
  const f = window.fetch.bind(window);
  window.fetch = (u, o) => (String(u) === URL0 ? Promise.resolve(new Response(JSON.stringify({ app: 'saldo-caixa', versao: 1, compras }))) : f(u, o));
}

// ?demo=rel: o conjunto deste protótipo. Parcelas em andamento e uma conta fixa que subiu.
export function prototipo(tipo, H = R.hoje()) {
  if (tipo !== 'rel') return demo(tipo, H);
  const st = demo('estudo', H), m = R.mesKey(H);
  for (const [i, dia, v, n, desc, cat] of [[-2, 18, 239900, 10, 'Notebook Dell', 'compras'], [-1, 21, 89700, 3, 'Sofá Tok&Stok', 'casa'], [0, 8, 59400, 6, 'Tênis Asics', 'compras']]) st.tx.push(...P.criar(st, { d: `${R.somaMeses(m, i)}-${String(dia).padStart(2, '0')}`, t: 'd', v, desc, cat, ac: 'cartao', criado: 1e12 }, n));
  const x = st.tx.find(x => x.fix === 'f2' && x.fixm === m); if (x) x.v = 13990;
  for (const [k, v] of Object.entries(R.faturas(st))) if (v > 0 && R.vencimentoDe(k, st.cfg.cartao) <= H) st.tx.push(R.montarTx(st, { id: 'pg' + k, criado: 1e12, d: R.vencimentoDe(k, st.cfg.cartao), t: 't', v, desc: 'Pagamento de fatura', cat: 'fatura', de: 'corrente', para: 'cartao', comp: k }));
  return st;
}
