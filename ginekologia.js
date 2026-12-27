// ====== TRYB: GINEKOLOGIA ======
(() => {
MODE_XP.ginekologia = 1.2;
const L4 = 'ABCD';
const LS = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { console.warn(e); } };

// Test nie ma klucza w PDF, odpowiedzi uzupełnione ręcznie
const KLUCZ_TESTU = {
  1:'A', 2:'A', 3:'B', 4:'C', 5:'B', 7:'C', 8:'B', 9:'B', 10:'C', 11:'C', 12:'D', 13:'C', 14:'C', 15:'C',
  16:'C', 17:'B', 18:'C', 19:'C', 20:'C', 21:'B', 22:'B', 25:'B', 26:'B', 27:'C', 28:'A', 29:'C', 30:'B'
};

let imported = LS('fq_gin_base', []);
let genQ = LS('fq_gin_gen', []);
let bledy = LS('fq_gin_bad', []);
let cache = LS('fq_gin_expl', {});
let filtr = LS('fq_gin_filtr', 'all');
let deck = [], busy = false, genErr = '', panelOpen = false, runId = 0, genVer = 0;
const aiShare = () => LS('fq_gin_ai', 20);
const hasAI = () => !!(settings.apiKey || settings.provider === 'local');

function build(){
  const m = new Map();
  const ready = typeof GINEKOLOGIA !== 'undefined' ? GINEKOLOGIA : [];
  [...ready, ...imported].forEach(q => m.set(q.id, q));
  return [...m.values()];
}
let BASE = build();
const grupa = q => q.zrodlo + (q.dzial ? ' · ' + q.dzial : '');
const wybrane = () => filtr === 'all' ? BASE
  : filtr === 'bledy' ? BASE.filter(q => bledy.includes(q.id))
  : BASE.filter(q => grupa(q) === filtr);

// ===== IMPORT PDF =====
const PDFJS = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
let pdfPromise = null;
function loadPdfJs(){
  if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
  return pdfPromise ??= new Promise((res, rej) => {
    const s = document.createElement('script');
    s.src = PDFJS + 'pdf.min.js';
    s.onload = () => {
      window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS + 'pdf.worker.min.js';
      res(window.pdfjsLib);
    };
    s.onerror = () => { pdfPromise = null; rej(new Error('Nie udało się pobrać pdf.js (sprawdź internet)')); };
    document.head.append(s);
  });
}
async function pdfLines(file){
  const lib = await loadPdfJs();
  const pdf = await lib.getDocument({ data:await file.arrayBuffer() }).promise;
  const out = [];
  for (let p = 1; p <= pdf.numPages; p++){
    const { items } = await (await pdf.getPage(p)).getTextContent();
    const rows = [];
    for (const it of items){
      if (!it.str || !it.str.trim()) continue;
      const x = it.transform[4], y = it.transform[5];
      let r = rows.find(r => Math.abs(r.y - y) < 4);
      if (!r) rows.push(r = { y, it:[] });
      r.it.push({ x, end:x + it.width, t:it.str });
    }
    rows.sort((a, b) => b.y - a.y);
    for (const r of rows){
      r.it.sort((a, b) => a.x - b.x);
      let t = '', end = null;
      for (const i of r.it){ t += (end !== null && i.x - end > 1 ? ' ' : '') + i.t; end = i.end; }
      out.push(t.normalize('NFC').replace(/\s+/g, ' ').trim());
    }
  }
  return out;
}
const sklej = (a, b) => !a ? b
  : /[\uFFFE\u00AD-]$/.test(a) ? a.replace(/[\uFFFE\u00AD-]$/, '-') + b : a + ' ' + b;

function parseLines(lines){
  const all = lines.join('\n');
  const isTest = /zestaw pytań testowych/i.test(all);
  const zrodlo = isTest ? 'Test' : 'Część ' + (all.match(/Część\s+(\d)/i)?.[1] || '?');
  const keys = isTest ? { ...KLUCZ_TESTU } : {};
  const items = [];
  let cur = null, dzial = '', stan = '', last = null, m;
  for (const line of lines){
    if (!line || /Strona \d+ z \d+$/.test(line)) continue;
    if (/^Klucz poprawnych/i.test(line)){ stan = 'klucz'; continue; }
    if (stan === 'klucz'){
      for (const k of line.matchAll(/(\d+)\s*([A-D])(?=\s|$)/g)) keys[k[1]] = k[2];
      continue;
    }
    const wolne = !cur || cur.opcje.length === 4;
    if (wolne && /^Dział\s+[IVX]+\./.test(line)){ dzial = line; stan = 'dzial'; continue; }
    m = line.match(/^(\d{1,3})\.\s+(.+)/);
    if (m && wolne && (last === null || (+m[1] > last && +m[1] <= last + 3))){
      last = +m[1];
      cur = { nr:last, pytanie:m[2], opcje:[], dzial:dzial.replace(/\s*\(\d+\s*[–-]\s*\d+\)\s*$/, '') };
      items.push(cur); stan = 'pytanie'; continue;
    }
    if (cur && stan !== 'dzial' && (m = line.match(/^([A-D])\)\s*(.+)/)) && L4[cur.opcje.length] === m[1]){
      cur.opcje.push(m[2]); stan = 'opcja'; continue;
    }
    if (stan === 'dzial') dzial = sklej(dzial, line);
    else if (stan === 'pytanie') cur.pytanie = sklej(cur.pytanie, line);
    else if (stan === 'opcja') cur.opcje.push(sklej(cur.opcje.pop(), line));
  }
  const czysc = t => t.replace(/[\uFFFE\u00AD]/g, '-').replace(/[\[\]]/g, '').trim();
  const list = items.filter(q => q.opcje.length === 4 && keys[q.nr]).map(q => ({
    id:zrodlo + '-' + q.nr, nr:q.nr, zrodlo, dzial:q.dzial,
    pytanie:czysc(q.pytanie), opcje:q.opcje.map(czysc), poprawna:L4.indexOf(keys[q.nr])
  }));
  return { list, zrodlo, bad:items.length - list.length };
}
async function importFiles(files){
  const msg = [], tk = viewToken;
  for (const f of files){
    if (tk === viewToken && $('#gmsg')) $('#gmsg').innerHTML = `<p>⏳ Czytam: ${esc(f.name)}…</p>`;
    try {
      const { list, zrodlo, bad } = parseLines(await pdfLines(f));
      const ids = new Set(list.map(q => q.id));
      imported = [...imported.filter(q => !ids.has(q.id)), ...list];
      msg.push(`${list.length ? '✅' : '⚠️'} <b>${esc(f.name)}</b> (${esc(zrodlo)}): ${list.length} pytań${bad ? `, pominięto ${bad}` : ''}`);
    } catch (e) { msg.push(`❌ <b>${esc(f.name)}</b>: ${esc(e.message)}`); }
  }
  save('fq_gin_base', imported);
  BASE = build(); deck = []; panelOpen = true;
  if (tk !== viewToken) return;
  await modeGinekologia();
  if ($('#gmsg')) $('#gmsg').innerHTML = `<div class="result ok">${msg.join('<br>')}<br>Razem w bazie: <b>${BASE.length}</b></div>`;
}

// ===== AI: WYJAŚNIENIA =====
const EXPL_PROMPT = `Jesteś nauczycielem ginekologii i położnictwa. Wyjaśniasz po polsku, prosto i konkretnie, odpowiedzi na pytania testowe.
Odwołuj się do treści odpowiedzi, nigdy do liter A-D, bo kolejność jest losowa.
Jeśli uczeń się pomylił, w polu "bledna" wyjaśnij, dlaczego JEGO odpowiedź jest błędna i czego naprawdę dotyczy. Jeśli odpowiedział dobrze, krótko wyjaśnij tam, dlaczego pozostałe odpowiedzi są złe.
Zwróć uwagę na pytania z przeczeniem (NIE, Z WYJĄTKIEM, fałszywe).
Trzymaj się klucza. Jeśli klucz jest nieaktualny lub sporny, napisz to w polu "uwaga", w innym razie zostaw je puste.
Zwróć WYŁĄCZNIE JSON: {"bledna":"2-3 zdania","poprawna":"1-3 zdania, dlaczego poprawna odpowiedź jest poprawna","zapamietaj":"krótka wskazówka","uwaga":""}`;

async function explain(q, wybor, box){
  const ok = wybor === q.poprawna, key = q.id + '|' + wybor;
  let r = cache[key];
  if (!r){
    if (!hasAI()){ box.innerHTML = '<p class="mut">Ustaw klucz API, żeby AI wyjaśniało odpowiedzi.</p>'; return; }
    box.innerHTML = '<p>🤖 AI przygotowuje wyjaśnienie…</p>';
    try {
      r = await llm(EXPL_PROMPT, `PYTANIE: ${q.pytanie}\nODPOWIEDZI:\n${q.opcje.map(o => '- ' + o).join('\n')}
POPRAWNA WG KLUCZA: ${q.opcje[q.poprawna]}\nODPOWIEDŹ UCZNIA: ${q.opcje[wybor]} (${ok ? 'dobra' : 'błędna'})`,
        { fast:true, timeout:45000, maxTokens:1024 });
      if (!r?.poprawna || !r?.bledna) throw new Error('AI zwróciło niepełną odpowiedź');
      if (q.zrodlo !== 'AI'){
        cache[key] = { bledna:r.bledna, poprawna:r.poprawna, zapamietaj:r.zapamietaj, uwaga:r.uwaga };
        save('fq_gin_expl', cache);
      }
    } catch (e) {
      box.innerHTML = `<div class="err">Błąd AI: ${esc(String(e.message).slice(0, 200))}</div><button class="btn">🔄 Spróbuj ponownie</button>`;
      box.querySelector('button').onclick = () => explain(q, wybor, box);
      return;
    }
  }
  box.innerHTML = `<div class="result ${ok ? 'ok' : ''}" style="margin-top:12px">
    <p><b>${ok ? 'Dlaczego pozostałe są błędne' : '❌ Dlaczego Twoja odpowiedź jest błędna'}:</b><br>${esc(String(r.bledna))}</p>
    <p><b>✅ Dlaczego poprawna jest poprawna:</b><br>${esc(String(r.poprawna))}</p>
    ${r.zapamietaj ? `<p><b>🧠 Zapamiętaj:</b> ${esc(String(r.zapamietaj))}</p>` : ''}
    ${r.uwaga ? `<p><b>⚠️ Uwaga do klucza:</b> ${esc(String(r.uwaga))}</p>` : ''}</div>`;
}

// ===== AI: NOWE PYTANIA =====
const GEN_PROMPT = `Tworzysz po polsku pytania testowe z ginekologii i położnictwa dla studentów pielęgniarstwa.
Na podstawie PRZYKŁADU ułóż NOWE pytanie z tego samego tematu, sprawdzające inny fakt. Dokładnie jedna odpowiedź ma być poprawna, a 3 błędne wiarygodne i podobnej długości. Używaj tylko dobrze ugruntowanej wiedzy.
Zwróć WYŁĄCZNIE JSON: {"pytanie":"...","poprawna":"...","bledne":["...","...","..."]}`;

async function genOne(){
  const src = wybrane();
  if (!src.length) return null;
  const p = sample(src);
  const r = await llm(GEN_PROMPT, `TEMAT: ${p.dzial || 'ginekologia i położnictwo'}\nPRZYKŁAD: ${p.pytanie}\nPOPRAWNA: ${p.opcje[p.poprawna]}`,
    { fast:true, timeout:45000, maxTokens:1024 });
  if (!r?.pytanie || !r?.poprawna || !Array.isArray(r.bledne)) return null;
  const opcje = [r.poprawna, ...r.bledne.slice(0, 3)].map(x => String(x).trim());
  if (opcje.length !== 4 || opcje.some(x => !x) || new Set(opcje.map(norm)).size !== 4) return null;
  return { id:'ai-' + Date.now(), nr:'', zrodlo:'AI', dzial:p.dzial, pytanie:String(r.pytanie), opcje, poprawna:0 };
}
function fillGen(){
  if (busy || !hasAI() || !aiShare() || filtr === 'bledy' || genQ.length >= 3 || !wybrane().length) return;
  busy = true;
  const v = genVer;
  genOne().then(q => { if (q && v === genVer){ genQ.push(q); save('fq_gin_gen', genQ); genErr = ''; } })
    .catch(e => { genErr = String(e.message); })
    .finally(() => { busy = false; });
}
function nextQ(){
  if (filtr !== 'bledy' && hasAI() && genQ.length && Math.random() * 100 < aiShare()){
    const q = genQ.shift(); save('fq_gin_gen', genQ); return q;
  }
  const src = wybrane(), ids = new Set(src.map(q => q.id));
  deck = deck.filter(id => ids.has(id));
  if (!deck.length) deck = shuffle([...ids]);
  const id = deck.pop();
  return src.find(q => q.id === id) || null;
}

// ===== PANEL =====
function panel(){
  const grupy = [...new Set(BASE.map(grupa))];
  const opt = (v, t) => `<option value="${esc(v)}" ${filtr === v ? 'selected' : ''}>${esc(t)}</option>`;
  return `<details id="gset" ${panelOpen || !BASE.length ? 'open' : ''}><summary>⚙️ Ginekologia: baza i ustawienia</summary>
    <p>Pytań w bazie: <b>${BASE.length}</b> · do powtórki: <b>${bledy.length}</b> · AI w kolejce: <b>${genQ.length}</b></p>
    ${genErr ? `<div class="err">Ostatni błąd AI: ${esc(genErr.slice(0, 200))}</div>` : ''}
    <p><label>Zakres: <select id="gfiltr" style="max-width:100%">${opt('all', 'Wszystkie pytania')}${opt('bledy', 'Tylko moje błędy')}${grupy.map(g => opt(g, g)).join('')}</select></label></p>
    <label>Udział nowych pytań AI: <b id="gshv">${aiShare()}%</b></label>
    <input type="range" id="gshare" min="0" max="100" step="10" value="${aiShare()}">
    <p><label class="btn primary">📂 Wczytaj PDF-y<input type="file" id="gfile" accept=".pdf,application/pdf" multiple hidden></label>
    <button class="btn" id="gdown">💾 Pobierz ginekologia-data.js</button></p>
    <div id="gmsg"></div></details>`;
}
function bindPanel(){
  $('#gset').ontoggle = e => { panelOpen = e.target.open; };
  $('#gfiltr').onchange = e => {
    filtr = e.target.value; save('fq_gin_filtr', filtr);
    deck = []; genQ = []; genVer++; save('fq_gin_gen', genQ);
    modeGinekologia();
  };
  $('#gshare').oninput = e => { save('fq_gin_ai', +e.target.value); $('#gshv').textContent = e.target.value + '%'; };
  $('#gshare').onchange = fillGen;
  $('#gfile').onchange = e => { const f = [...e.target.files]; if (f.length) importFiles(f); };
  $('#gdown').onclick = () => {
    if (!BASE.length) return alert('Najpierw wczytaj PDF-y.');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(['const GINEKOLOGIA = ' + JSON.stringify(BASE, null, 1) + ';\n'], { type:'text/javascript' }));
    a.download = 'ginekologia-data.js'; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
}

// ===== EKRAN GRY =====
async function modeGinekologia(){
  const run = ++runId, tk = viewToken;
  onKey = null;
  const q = nextQ();
  fillGen();
  if (!q){
    app().innerHTML = `<div class="card"><div class="drug">🌸 GINEKOLOGIA</div>
      <p>${BASE.length ? 'Brak pytań w tym zakresie. Wybierz inny w panelu.' : 'Wczytaj 4 pliki PDF w panelu poniżej.'}</p>${panel()}</div>`;
    return bindPanel();
  }
  const order = shuffle([0, 1, 2, 3]);
  const tag = q.zrodlo === 'AI' ? '🤖 pytanie AI' : `📗 ${esc(q.zrodlo)} · nr ${q.nr}`;
  app().innerHTML = `<div class="card">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
      <span class="drug" style="font-size:1.5em">🌸 GINEKOLOGIA</span><small>${tag}</small></div>
    ${q.dzial ? `<small>${esc(q.dzial)}</small>` : ''}
    <div class="scen" style="margin-top:10px"><b>${esc(q.pytanie)}</b></div>
    ${order.map((o, i) => `<button class="opt" data-i="${i}"><b>${L4[i]}</b>${esc(q.opcje[o])}</button>`).join('')}
    <div id="gexpl"></div><div id="fb"></div>
    <small>Klawisze: A–D lub 1–4</small>${panel()}</div>`;
  bindPanel();

  const btns = [...document.querySelectorAll('.opt')];
  let done = false;
  const choose = i => {
    if (done || run !== runId || tk !== viewToken || !btns[i]) return;
    done = true; onKey = null;
    const wybor = order[i], ok = wybor === q.poprawna;
    btns[i].classList.add(ok ? 'good' : 'bad');
    btns[order.indexOf(q.poprawna)].classList.add('good');
    btns.forEach(b => { b.disabled = true; });
    if (q.zrodlo !== 'AI'){
      bledy = bledy.filter(id => id !== q.id);
      if (!ok) bledy.push(q.id);
      save('fq_gin_bad', bledy);
    }
    const box = $('#gexpl');
    showResult('Ginekologia', ok ? 1 : 0, 'ginekologia',
      ok ? null : `Poprawnie: <b>${esc(q.opcje[q.poprawna])}</b>`, modeGinekologia);
    if (!ok) explain(q, wybor, box);
    else {
      box.innerHTML = '<button class="btn">🤖 Wyjaśnij odpowiedź</button>';
      box.querySelector('button').onclick = () => explain(q, wybor, box);
    }
  };
  btns.forEach(b => { b.onclick = () => choose(+b.dataset.i); });
  onKey = e => {
    const k = e.key.toUpperCase();
    if (k.length !== 1) return;
    const i = L4.includes(k) ? L4.indexOf(k) : '1234'.indexOf(k);
    if (i >= 0) choose(i);
  };
}
window.modeGinekologia = modeGinekologia;

// ===== PRZYCISK W MENU =====
function addNav(){
  const nav = $('#nav'); if (!nav || $('#nav-ginekologia')) return;
  const b = document.createElement('button');
  b.id = 'nav-ginekologia'; b.textContent = '🌸 GINEKOLOGIA';
  b.onclick = () => {
    nav.querySelectorAll('button').forEach(x => x.classList.remove('active'));
    b.classList.add('active'); viewToken++; modeGinekologia();
  };
  nav.append(b);
}
addNav();
if ($('#nav')){
  new MutationObserver(addNav).observe($('#nav'), { childList:true });
  $('#nav').addEventListener('click', e => {
    const t = e.target.closest('button');
    if (t && t.id !== 'nav-ginekologia') $('#nav-ginekologia')?.classList.remove('active');
  }, true);
}
})();