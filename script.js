const KEY='mustara-crm', $=id=>document.getElementById(id);
let haribika=false, sasa='dashibodi', kikapu=[];
function soma(){
  const tupu={customers:[],products:[],sales:[],log:[],expenses:[]};
  try{return {...tupu,...JSON.parse(localStorage.getItem(KEY))}}catch{haribika=true;return tupu}
}
let D=soma();
function hifadhi(){
  if(haribika){alert('Data iliyopo haisomeki. Haijabadilishwa.');return false}
  try{localStorage.setItem(KEY,JSON.stringify(D));return true}catch{alert('Imeshindikana kuhifadhi. Nafasi imejaa?');D=soma();return false}
}
const E=v=>String(v??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const tsh=n=>'TSh '+Math.round(n).toLocaleString('en-US');
const siku=(d=new Date())=>new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const jumla=(a,k)=>a.reduce((s,x)=>s+x[k],0);
const za=id=>D.sales.filter(s=>s.cid===id);

const MTEJA=[['name','Jina kamili','req'],['phone','Namba ya simu','req'],['region','Mkoa'],['district','Wilaya'],['area','Eneo'],['date','Tarehe ya usajili','date'],
['skin','Aina ya ngozi',['','Kawaida','Mafuta','Kavu','Mchanganyiko','Nyeti']],['hair','Aina ya nywele',['','Asili','Zenye dawa','Kavu','Zenye mafuta','Locs','Nyingine']],
['skinC','Changamoto za ngozi',{m:['Acne','Chunusi','Madoa meusi','Hyperpigmentation','Ngozi ya mafuta','Ngozi kavu','Ngozi nyeti','Rangi isiyo sawa']}],['skinX','Changamoto nyingine za ngozi'],
['hairC','Changamoto za nywele',{m:['Kukatika','Mba','Ukavu','Kutokua','Muwasho']}],['hairX','Changamoto nyingine za nywele'],
['pref','Mapendeleo ya bidhaa','area'],['ask','Alichoulizia (bidhaa au huduma)'],['group','Kundi la mteja'],['follow','Mawasiliano na ufuatiliaji','area'],['notes','Maelezo ya ziada','area']];
const BIDHAA=[['name','Jina la bidhaa','req'],['brand','Brand'],['cat','Kundi'],['buy','Bei ya kununulia','num'],['supplier','Niliponunua (duka/msambazaji na mahali)'],['sell','Bei ya kuuza','num'],['qty','Idadi iliyopo','num'],['min','Tahadhari ikifika','num'],['desc','Maelezo','area']];

function fomu(F,o){
  return F.map(([k,l,t])=>{
    const v=o[k]??(t==='date'?siku():k==='min'?5:'');
    if(t?.m)return `<fieldset><legend>${l}</legend>${t.m.map(x=>`<label class="c"><input type="checkbox" name="${k}" value="${x}" ${(v||[]).includes(x)?'checked':''}> ${x}</label>`).join('')}</fieldset>`;
    let i;
    if(Array.isArray(t))i=`<select name="${k}">${t.map(x=>`<option ${x===v?'selected':''}>${x}</option>`).join('')}</select>`;
    else if(t==='area')i=`<textarea name="${k}">${E(v)}</textarea>`;
    else i=`<input name="${k}" value="${E(v)}" ${t==='num'?'type="number" min="0" step="1" required':t==='date'?'type="date" required':t==='req'?'required':''}>`;
    return `<label>${l}${i}</label>`}).join('');
}
function hariri(aina,id){
  const F=aina==='customers'?MTEJA:BIDHAA, o=D[aina].find(x=>x.id===id)||{};
  onyesha(`<form id="f">${fomu(F,o)}<button>Hifadhi</button></form>`);
  $('f').onsubmit=e=>{
    e.preventDefault();
    const fd=new FormData(e.target), n={id:o.id||uid()};
    F.forEach(([k,,t])=>n[k]=t?.m?fd.getAll(k):t==='num'?Number(fd.get(k)):fd.get(k).trim());
    if(!n.name||(aina==='customers'&&!n.phone))return alert('Jaza jina na simu.');
    if(aina==='customers'&&D.customers.some(c=>c.id!==n.id&&c.phone===n.phone))return alert('Namba hii imeshasajiliwa.');
    if(aina==='products'&&n.qty!==(o.qty??0))D.log.push({date:siku(),pid:n.id,change:n.qty-(o.qty??0),why:'Marekebisho'});
    const i=D[aina].findIndex(x=>x.id===n.id);
    i<0?D[aina].push(n):D[aina][i]=n;
    if(hifadhi())fungua(sasa);
  };
}
function futa(aina,id){
  if(!confirm('Futa kabisa? Mauzo ya zamani yatabaki.'))return;
  D[aina]=D[aina].filter(x=>x.id!==id); if(hifadhi())fungua(sasa);
}
const deni=x=>x.total-(x.paid??x.total);
const historia=S=>S.slice().reverse().map(s=>`<li>${s.date} · ${E(s.cname)}<br>${s.items.map(i=>`${E(i.name)} × ${i.n}`).join(', ')} = <b>${tsh(s.total)}</b><br>${E(s.method||'Taslimu')}${s.discount?' · Punguzo '+tsh(s.discount):''}${deni(s)?' · <b>Deni '+tsh(deni(s))+'</b>':''}<br><button onclick="risiti('${s.id}')">Risiti WhatsApp</button></li>`).join('')||'<li>Hakuna mauzo.</li>';
function risiti(id){
  const s=D.sales.find(x=>x.id===id), c=D.customers.find(x=>x.id===s.cid);
  let simu=(c?.phone||'').replace(/\D/g,''); if(simu[0]==='0')simu='255'+simu.slice(1);
  const t=['*MUSTARA* - Rooted in Beauty','Risiti: '+s.id.slice(-6).toUpperCase(),'Tarehe: '+s.date,'Mteja: '+s.cname,'',...s.items.map(i=>`${i.name} x ${i.n} = ${tsh(i.n*i.sell)}`),'',...(s.discount?['Punguzo: '+tsh(s.discount)]:[]),'Jumla: '+tsh(s.total),'Imelipwa: '+tsh(s.total-deni(s)),'Deni: '+tsh(deni(s)),'Njia: '+(s.method||'Taslimu'),'','Asante kwa kununua!'].join('\n');
  window.open(`https://wa.me/${simu}?text=${encodeURIComponent(t)}`,'_blank');
}
function lipa(id){
  const s=D.sales.find(x=>x.id===id), n=Number(prompt('Kiasi alicholipa (deni '+tsh(deni(s))+')'));
  if(!n)return;
  if(!(n>0&&n<=deni(s)))return alert('Kiasi si sahihi.');
  (s.payments||=[]).push({date:siku(),amount:n}); s.paid+=n; if(hifadhi())fungua('Ripoti');
}

function wasifu(id){
  const c=D.customers.find(x=>x.id===id), S=za(id), mwisho=S.map(s=>s.date).sort().pop();
  const hali=[S.length>1&&'Mteja anayerudia',mwisho&&Date.now()-new Date(mwisho)>60*864e5&&'Hajanunua zaidi ya siku 60'].filter(Boolean).join(' · ');
  onyesha(`<h2>${E(c.name)}</h2><p>${hali}</p>${MTEJA.map(([k,l])=>`<p><b>${l}:</b> ${E([].concat(c[k]||[]).join(', '))||'-'}</p>`).join('')}
  <h2>Historia ya manunuzi</h2><p>Mara ${S.length} · ${tsh(jumla(S,'total'))}</p><ul>${historia(S)}</ul>
  <button onclick="hariri('customers','${id}')">Hariri</button> <button onclick="futa('customers','${id}')">Futa</button>`);
}
const mwisho=c=>za(c.id).map(s=>s.date).sort().pop();
const AUTO={'@sana':c=>za(c.id).length>=3,'@muda':c=>mwisho(c)&&Date.now()-new Date(mwisho(c))>60*864e5,'@ulizia':c=>c.ask};
function orodhaWateja(){
  const q=$('q').value.toLowerCase(), g=$('g').value;
  $('o').innerHTML=[...D.customers].sort((a,b)=>g==='@sana'?jumla(za(b.id),'total')-jumla(za(a.id),'total'):0).filter(c=>(c.name+c.phone).toLowerCase().includes(q)&&(!g||(AUTO[g]?AUTO[g](c):c.group===g))).map(c=>`<li onclick="wasifu('${c.id}')"><b>${E(c.name)}</b><br>${E(c.phone)} · Manunuzi ${za(c.id).length} (${tsh(jumla(za(c.id),'total'))})${mwisho(c)?' · Mwisho '+mwisho(c):''}${c.ask?'<br>Aliulizia: '+E(c.ask):''}</li>`).join('')||'<li>Hakuna mteja.</li>';
}
function mauzo(){
  const chagua=(a,f)=>a.map(x=>`<option value="${x.id}">${E(f(x))}</option>`).join('');
  onyesha(`<label>Mteja<select id="m"><option value="">+ Mteja mpya</option>${chagua(D.customers,c=>c.name+' '+c.phone)}</select></label>
  <label>Jina (mteja mpya)<input id="jn"></label><label>Simu (mteja mpya)<input id="sm"></label><label>Tarehe<input id="td" type="date" value="${siku()}"></label>
  <label>Bidhaa<select id="b">${chagua(D.products,p=>`${p.name} (${p.qty}) ${tsh(p.sell)}`)}</select></label><label>Idadi<input id="n" type="number" min="1" value="1"></label>
  <button id="ongeza">Ongeza kwenye mauzo</button><ul id="k"></ul><label>Punguzo (TSh)<input id="pg" type="number" min="0" value="0"></label><label>Njia ya malipo<select id="nj"><option>Taslimu</option><option>Simu (M-Pesa n.k.)</option><option>Benki</option><option>Mkopo</option></select></label><label>Kiasi kilicholipwa (acha wazi kama amelipa chote)<input id="lp" type="number" min="0"></label><button id="kamili">Kamilisha mauzo</button><h2>Miamala</h2><ul>${D.sales.slice().reverse().map(s=>historia([s]).replace('</li>',`<br><button onclick="futaMauzo('${s.id}')">Futa mauzo</button></li>`)).join('')||'<li>Hakuna mauzo.</li>'}</ul>`);
  const chora=()=>$('k').innerHTML=kikapu.map((i,x)=>`<li>${E(i.name)} × ${i.n} = ${tsh(i.n*i.sell)} <button onclick="kikapu.splice(${x},1);this.parentNode.remove()">Ondoa</button></li>`).join('')+(kikapu.length?`<li><b>Jumla: ${tsh(kikapu.reduce((s,i)=>s+i.n*i.sell,0))}</b></li>`:'');
  chora();
  $('ongeza').onclick=()=>{
    const p=D.products.find(x=>x.id===$('b').value), n=Number($('n').value);
    if(!p||!Number.isInteger(n)||n<1)return alert('Chagua bidhaa na idadi sahihi.');
    const i=kikapu.find(x=>x.pid===p.id);
    if((i?.n||0)+n>p.qty)return alert('Stock haitoshi. Iliyopo: '+p.qty);
    i?i.n+=n:kikapu.push({pid:p.id,name:p.name,n,sell:p.sell,buy:p.buy}); chora();
  };
  $('kamili').onclick=()=>{
    if(!kikapu.length)return alert('Ongeza bidhaa kwanza.');
    if(kikapu.some(i=>!(D.products.find(p=>p.id===i.pid)?.qty>=i.n)))return alert('Stock haitoshi.');
    const ghafi=kikapu.reduce((s,i)=>s+i.n*i.sell,0), discount=Number($('pg').value), method=$('nj').value, total=ghafi-discount;
    const paid=$('lp').value===''?(method==='Mkopo'?0:total):Number($('lp').value);
    if(!(discount>=0&&total>=0))return alert('Punguzo si sahihi.');
    if(!(paid>=0&&paid<=total))return alert('Kiasi kilicholipwa si sahihi.');
    let c=D.customers.find(x=>x.id===$('m').value);
    if(!c){
      const name=$('jn').value.trim(), phone=$('sm').value.trim();
      if(!name||!phone)return alert('Jaza jina na simu ya mteja.');
      c=D.customers.find(x=>x.phone===phone);
      if(!c)D.customers.push(c={id:uid(),name,phone,date:siku()});
    }
    const date=$('td').value||siku();
    D.sales.push({id:uid(),date,cid:c.id,cname:c.name,items:kikapu,total,discount,method,paid,profit:total-kikapu.reduce((s,i)=>s+i.n*i.buy,0)});
    kikapu.forEach(i=>{D.products.find(p=>p.id===i.pid).qty-=i.n;D.log.push({date,pid:i.pid,change:-i.n,why:'Mauzo'})});
    kikapu=[]; if(hifadhi()){alert('Mauzo yamehifadhiwa.');mauzo()}
  };
}
function futaMauzo(id){
  const s=D.sales.find(x=>x.id===id);
  if(!s||!confirm('Futa mauzo haya? Stock itarudishwa.'))return;
  s.items.forEach(i=>{const p=D.products.find(x=>x.id===i.pid);if(p){p.qty+=i.n;D.log.push({date:siku(),pid:p.id,change:i.n,why:'Mauzo yamefutwa'})}});
  D.sales=D.sales.filter(x=>x.id!==id); if(hifadhi())mauzo();
}
function backup(){
  pakua('mustara-backup-'+siku()+'.json',JSON.stringify(D));
  localStorage.setItem(KEY+'-backup',siku()); dashibodi();
}
function pakua(jina,maandishi){
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([maandishi])); a.download=jina; a.click();
}
function csv(aina){
  let R=D[aina];
  if(aina==='sales')R=D.sales.flatMap(s=>s.items.map(i=>({date:s.date,receipt:s.id,customer:s.cname,product:i.name,qty:i.n,price:i.sell,line_total:i.n*i.sell,sale_discount:s.discount||0,sale_total:s.total,method:s.method||'Taslimu',debt:deni(s)})));
  if(!R.length)return alert('Hakuna data.');
  const H=aina==='customers'?['id',...MTEJA.map(f=>f[0])]:aina==='products'?['id',...BIDHAA.map(f=>f[0])]:Object.keys(R[0]);
  const q=v=>{let t=String([].concat(v??'').join('; '));if(/^[=+\-@]/.test(t))t="'"+t;return '"'+t.replace(/"/g,'""')+'"'};
  pakua(`mustara-${aina}-${siku()}.csv`,'\ufeff'+[H,...R.map(r=>H.map(h=>r[h]))].map(r=>r.map(q).join(',')).join('\n'));
}
function rudisha(f){
  f.text().then(t=>{
    const n=JSON.parse(t);
    if(!['customers','products','sales'].every(k=>Array.isArray(n[k])))throw 0;
    if(!confirm('Data ya sasa itabadilishwa na backup hii. Endelea?'))return;
    haribika=false; D={log:[],expenses:[],...n}; if(hifadhi()){alert('Imerejeshwa.');fungua('dashibodi')}
  }).catch(()=>alert('Faili si backup sahihi.'));
}
function ripoti(){
  const leo=siku(), wiki=siku(new Date(Date.now()-6*864e5));
  const R=[['Leo',s=>s.date===leo],['Siku 7',s=>s.date>=wiki&&s.date<=leo],['Mwezi huu',s=>s.date.startsWith(leo.slice(0,7))],['Zote',()=>true]];
  const top={}; D.sales.forEach(s=>s.items.forEach(i=>top[i.name]=(top[i.name]||0)+i.n));
  onyesha(`<ul>${R.map(([l,f])=>{const S=D.sales.filter(f);const M=jumla(D.expenses.filter(f),'amount');return `<li><b>${l}</b>: mauzo ${S.length}, mapato ${tsh(jumla(S,'total'))}, matumizi ${tsh(M)}, faida halisi ${tsh(jumla(S,'profit')-M)}</li>`}).join('')}</ul>
  <h2>Madeni</h2><ul>${D.sales.filter(s=>deni(s)>0).map(s=>`<li>${E(s.cname)} · ${s.date}: <b>${tsh(deni(s))}</b> <button onclick="lipa('${s.id}')">Pokea malipo</button></li>`).join('')||'<li>Hakuna deni.</li>'}</ul>
  <h2>Matumizi ya biashara</h2><form id="x"><label>Maelezo<input name="what" required></label><label>Kiasi (TSh)<input name="amount" type="number" min="1" required></label><label>Tarehe<input name="date" type="date" value="${leo}" required></label><button>Ongeza</button></form><ul>${D.expenses.slice(-10).reverse().map(x=>`<li>${x.date} ${E(x.what)}: ${tsh(x.amount)} <button onclick="futaMatumizi('${x.id}')">Futa</button></li>`).join('')}</ul>
  <h2>Zinazouzwa zaidi</h2><ul>${Object.entries(top).sort((a,b)=>b[1]-a[1]).slice(0,5).map(([n,q])=>`<li>${E(n)}: ${q}</li>`).join('')||'<li>-</li>'}</ul>
  <h2>Stock ndogo</h2><ul>${D.products.filter(p=>p.qty<=p.min).map(p=>`<li>${E(p.name)}: ${p.qty}</li>`).join('')||'<li>-</li>'}</ul>
  <h2>Mabadiliko ya stock</h2><ul>${D.log.slice(-10).reverse().map(l=>`<li>${l.date} ${E(D.products.find(p=>p.id===l.pid)?.name||'Iliyofutwa')}: ${l.change>0?'+':''}${l.change} (${l.why})</li>`).join('')||'<li>-</li>'}</ul>
  <h2>CSV (Excel)</h2><button onclick="csv('customers')">Wateja</button> <button onclick="csv('products')">Bidhaa</button> <button onclick="csv('sales')">Mauzo</button> <button onclick="csv('expenses')">Matumizi</button>
  <h2>Backup</h2><button onclick="backup()">Hifadhi backup</button><label>Rejesha backup<input type="file" accept=".json" onchange="rudisha(this.files[0])"></label><h2>PIN</h2><button onclick="wekaPin()">Weka au badilisha PIN</button>`);
  $('x').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);D.expenses.push({id:uid(),date:f.get('date'),what:f.get('what').trim(),amount:Number(f.get('amount'))});if(hifadhi())ripoti()};
}
function onyesha(h){$('sehemu').innerHTML=`<h2>${sasa}</h2>${h}`;scrollTo(0,0)}
function dashibodi(){
  const b=localStorage.getItem(KEY+'-backup');
  $('onyo')?.remove();
  if((D.customers.length||D.products.length)&&(!b||Date.now()-new Date(b)>3*864e5))$('dashibodi').insertAdjacentHTML('afterbegin',`<p id="onyo"><b>Fanya backup:</b> ${b?'ya mwisho '+b:'bado hujafanya'}. <button onclick="backup()">Hifadhi sasa</button></p>`);
  $('mapato').textContent=tsh(jumla(D.sales,'total'));
  $('faida').textContent=tsh(jumla(D.sales,'profit')-jumla(D.expenses,'amount'));
  $('wateja').textContent=D.customers.length; $('bidhaa').textContent=D.products.length;
  $('stock').textContent=jumla(D.products,'qty'); $('mauzo').textContent=D.sales.length;
  $('chache').innerHTML=D.products.filter(p=>p.qty<=p.min).map(p=>`<li>${E(p.name)}: zimebaki ${p.qty}</li>`).join('')||'<li>Hakuna.</li>';
  $('karibuni').innerHTML=historia(D.sales.slice(-5));
}
function fungua(p){
  sasa=p;
  document.querySelectorAll('nav button').forEach(b=>b.dataset.p===p?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
  $('dashibodi').hidden=p!=='dashibodi'; $('sehemu').hidden=p==='dashibodi';
  if(p==='dashibodi')dashibodi();
  else if(p==='Wateja'){onyesha(`<button onclick="hariri('customers')">+ Mteja mpya</button><input id="q" placeholder="Tafuta jina au simu" oninput="orodhaWateja()"><select id="g" onchange="orodhaWateja()"><option value="">Makundi yote</option><option value="@sana">Wanaonunua sana (mara 3+)</option><option value="@muda">Hawajanunua siku 60+</option><option value="@ulizia">Walioulizia</option>${[...new Set(D.customers.map(c=>c.group).filter(Boolean))].map(g=>`<option value="${E(g)}">${E(g)}</option>`).join('')}</select><ul id="o"></ul>`);orodhaWateja()}
  else if(p==='Bidhaa')onyesha(`<button onclick="hariri('products')">+ Bidhaa mpya</button><ul>${D.products.map(x=>`<li><b>${E(x.name)}</b> ${E(x.brand)} · ${E(x.cat)}<br>Stock ${x.qty} · Nunua ${tsh(x.buy)} · Kutoka: ${E(x.supplier)||'-'}<br> Uza ${tsh(x.sell)} · Faida ${tsh(x.sell-x.buy)}<br>${E(x.desc)}<br><button onclick="hariri('products','${x.id}')">Hariri</button> <button onclick="futa('products','${x.id}')">Futa</button></li>`).join('')}</ul>`);
  else if(p==='Mauzo')mauzo();
  else ripoti();
}
document.head.insertAdjacentHTML('beforeend','<style>label{display:block;margin:10px 0}label.c{display:inline-block;margin:4px 12px 4px 0}input:not([type=checkbox]),select,textarea{display:block;width:100%;padding:10px;font:inherit;border:1px solid var(--dhahabu);border-radius:6px;background:#fff}fieldset{border:1px solid var(--dhahabu);border-radius:6px;padding:8px}main button{background:var(--giza);color:var(--msingi);border:0;border-radius:6px;padding:10px 14px;margin:4px 0;font:inherit}</style>');
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>fungua(b.dataset.p));
fungua('dashibodi');
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js');
function futaMatumizi(id){if(confirm('Futa matumizi haya?')){D.expenses=D.expenses.filter(x=>x.id!==id);if(hifadhi())ripoti()}}
const PIN=KEY+'-pin';
const hash=async t=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('mustara'+t)))].join('.');
async function wekaPin(){
  const a=prompt('PIN mpya ya tarakimu 4 au zaidi');
  if(a===null)return;
  if(!/^\d{4,}$/.test(a)||prompt('Rudia PIN')!==a)return alert('PIN haijakubaliwa.');
  localStorage.setItem(PIN,await hash(a)); alert('PIN imewekwa. Usiisahau.');
}
function funga(){
  if(!localStorage.getItem(PIN)||$('lock'))return;
  document.body.insertAdjacentHTML('beforeend','<form id="lock" style="position:fixed;inset:0;z-index:9;background:var(--msingi);padding:30vh 30px 0;text-align:center"><label>Weka PIN<input id="p" type="password" inputmode="numeric" autocomplete="off"></label><button style="padding:10px 24px">Fungua</button></form>');
  $('lock').onsubmit=async e=>{e.preventDefault();if(await hash($('p').value)===localStorage.getItem(PIN))$('lock').remove();else{alert('PIN si sahihi.');$('p').value=''}};
}
let ulipotoka=0;
document.addEventListener('visibilitychange',()=>{if(document.hidden)ulipotoka=Date.now();else if(Date.now()-ulipotoka>6e4)funga()});
funga();
