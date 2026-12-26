const KEY = 'mustara-crm';
const $ = id => document.getElementById(id);

function soma() {
  const tupu = { customers: [], products: [], sales: [] };
  try { return { ...tupu, ...JSON.parse(localStorage.getItem(KEY)) }; }
  catch { return tupu; }
}
const tsh = n => 'TSh ' + Math.round(n).toLocaleString('en-US');

function orodha(id, mistari, tupu) {
  $(id).replaceChildren(...(mistari.length ? mistari : [tupu]).map(t => {
    const li = document.createElement('li');
    li.textContent = t;
    return li;
  }));
}

function onyeshaDashibodi() {
  const d = soma();
  $('mapato').textContent = tsh(d.sales.reduce((s, m) => s + m.total, 0));
  $('faida').textContent = tsh(d.sales.reduce((s, m) => s + m.profit, 0));
  $('wateja').textContent = d.customers.length;
  $('bidhaa').textContent = d.products.length;
  $('stock').textContent = d.products.reduce((s, p) => s + p.qty, 0);
  $('mauzo').textContent = d.sales.length;
  orodha('chache', d.products.filter(p => p.qty <= (p.min ?? 5)).map(p => `${p.name}: zimebaki ${p.qty}`), 'Hakuna bidhaa inayokaribia kuisha.');
  orodha('karibuni', d.sales.slice(-5).reverse().map(m => `${m.date}: ${tsh(m.total)}`), 'Bado hakuna mauzo.');
}

document.querySelectorAll('nav button').forEach(b => b.onclick = () => {
  document.querySelectorAll('nav button').forEach(x => x.removeAttribute('aria-current'));
  b.setAttribute('aria-current', 'page');
  const nyumbani = b.dataset.p === 'dashibodi';
  $('dashibodi').hidden = !nyumbani;
  $('sehemu').hidden = nyumbani;
  $('kichwa').textContent = b.dataset.p;
});

onyeshaDashibodi();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
