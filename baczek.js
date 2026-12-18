// ====== MINIGRA: BĄCZEK (v2) ======
(() => {
const READY_BASE = typeof BACZEK !== 'undefined' ? BACZEK : [];
const L4 = 'ABCD';
MODE_XP.baczek = 1.5;
const LS = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
let imported = LS('fq_bimport', []);
let deck = LS('fq_bdeck', []);
let genQ = LS('fq_bgen', []);
let busy = 0, genErr = '', panelOpen = false;
const saveGen = () => { genQ = genQ.slice(-8); localStorage.setItem('fq_bgen', JSON.stringify(genQ)); };
const aiShare = () => { const v = localStorage.getItem('fq_baczek_ai'); return v === null ? 30 : +v; };
const onlyDrug = () => localStorage.getItem('fq_baczek_only') === '1';
const hasAI = () => !!(settings.apiKey || settings.provider === 'local');
// ===== FILTR: tylko leki z listy do nauki =====
const LEKI_DO_NAUKI = [
  'epinefryn','adrenalin','norepinefryn','noradrenalin','salbutamol','dobutamin',
  'dopamin','efedryn','pseudoefedryn',
  'propranolol','karwedilol','tymolol','metoprolol','bisoprolol','nebiwolol',
  'pilokarpin','neostygmin','neostigmin',
  'atropin','hioscyn','skopolamin','ipratropi','tiotropi',
  'karbamazepin','walproin','lamotrygin','lewetyracetam','topiramat',
  'metylofenidat','modafinil','pantoprazol','famotydyn','cetyryzyn','hydroksyzyn',
  'diazepam','klonazepam','midazolam','flumazenil',
  'sewofluran','propofol','ketamin',
  'haloperidol','klozapin','sertralin','mirtazapin',
  'lewodop','benserazyd','selegilin',
  'semaglutyd','tirzepatyd','metformin','empagliflozyn','insulin','glukagon',
  'acetylosalicyl','aspiryn','klopidogrel','heparyn','apiksaban',
  'rozuwastatyn','fenofibrat','ezetymib','ewolokumab',
  'enalapryl','losartan','amlodypin','doksazosyn','urapidyl','metyldop',
  'hydrochlorotiazyd','klopamid','furosemid','spironolakton',
  'nitrogliceryn','izosorbid',
  'digoksyn','lidokain','amiodaron','werapamil','adenozyn',
  'deksametazon','metyloprednizolon','budezonid','mometazon','mesalazyn','adalimumab',
  'baklofen','tyzanidyn','tolperyzon','botulin','botoks','rokuroni',
  'suksametoni','sukcynylocholin',
  'ibuprofen','diklofenak','ketoprofen','nimesulid','meloksykam','celekoksyb',
  'morfin','fentanyl','tramadol','oksykodon',
  'paracetamol','metamizol','pyralgin',
  'pregabalin','sumatryptan','nalokson','ondansetron'
];
const normPL = t => String(t || '').toLowerCase().replace(/ł/g, 'l')
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const REGEX_LEKOW = new RegExp('(^|[^a-z])(' + LEKI_DO_NAUKI.join('|') + ')|(^|[^a-z])asa([^a-z]|$)');
const zawieraLekZListy = t => REGEX_LEKOW.test(normPL(t));
// "wybierz lek": liczy się poprawna odpowiedź; "mechanizm/działanie": treść + poprawna
const naLiscie = s => s.typ === 'lek'
  ? zawieraLekZListy(s.poprawna)
  : zawieraLekZListy(s.scenariusz + ' ' + s.pytanie + ' ' + s.poprawna);
// wyrzuć z kolejki AI stare pytania spoza listy
genQ = genQ.filter(naLiscie); saveGen();
// --- Ujednolicenie nazw leków z data.js ---
const ALIAS = Object.fromEntries(Object.entries({
  'Pyridostigmina':'Pirydostygmina', 'Neostigmina':'Neostygmina', 'Nifedipina':'Nifedypina',
  'Sukcynylocholina':'Suksametonium', 'Epinefryna':'Adrenalina', 'Norepinefryna':'Noradrenalina',
  'Kromoglikan':'Kromoglikan sodu', 'ASA':'Kwas acetylosalicylowy'
}).map(([k, v]) => [norm(k), v]));
const drugByNorm = n => n ? drugs.find(d => norm(d.nazwa) === norm(n))?.nazwa : undefined;
function canon(x){
  const s = String(x).trim();
  const parts = [s, ...(s.match(/^(.+?)\s*[(/]\s*(.+?)\s*\)?$/)?.slice(1) || [])];
  for (const p of parts){ const d = drugByNorm(p) || drugByNorm(ALIAS[norm(p)]); if (d) return d; }
  for (const p of parts){ if (ALIAS[norm(p)]) return ALIAS[norm(p)]; }
  return s;
}

// --- Rozpoznanie: pytanie o wybór leku czy o mechanizm/działanie ---
function splitQ(text){
  const parts = text.split(/(?<=[.!?])\s+(?=[A-ZĄĆĘŁŃÓŚŹŻ])/);
  const last = parts[parts.length - 1];
  if (parts.length > 1 && /[?:]$/.test(last)) return [parts.slice(0, -1).join(' '), last];
  return [text, ''];
}
function isDrugQ(q, opcje){
  if (opcje.every(o => drugByNorm(canon(o)))) return true;
  return /(któr\w*|jaki\w*)\s[^.?]{0,40}?(lek|preparat|substancj|odtrut)/i.test(q)
    && !/mechanizm|dlaczego|niepożąd|przyczyn/i.test(q)
    && opcje.every(o => o.length <= 45 && !/\s(oraz|i|z|w|ponieważ)\s/i.test(o));
}

// --- Ujednolicenie formatu scenariusza ---
function normScen(s){
  if (!s || !String(s.scenariusz || '').trim()) return null;
  let opcje = [...new Set(asArr(s.opcje).map(x => String(x).trim()).filter(Boolean))];
  let ok = s.poprawna ?? s.odpowiedz ?? s.lek ?? '';
  if (typeof ok === 'number') ok = opcje[ok] ?? '';
  else if (/^[A-D]$/i.test(String(ok).trim())) ok = opcje[L4.indexOf(String(ok).trim().toUpperCase())] ?? '';
  ok = String(ok).trim();
  if (!ok) return null;
  if (!opcje.some(o => norm(o) === norm(ok))) opcje.unshift(ok);
  const [scen, pyt] = s.pytanie ? [String(s.scenariusz).trim(), String(s.pytanie).trim()] : splitQ(String(s.scenariusz).trim());
  const typ = s.typ || (isDrugQ(pyt || scen, opcje) ? 'lek' : 'inne');
  if (typ === 'lek'){ opcje = [...new Set(opcje.map(canon))]; ok = canon(ok); }
  return { nr:s.nr || '', scenariusz:scen, pytanie:pyt, opcje, poprawna:ok, wyjasnienie:s.wyjasnienie || '', typ };
}
function build(){
  const seen = new Set();
  return [...READY_BASE, ...imported].map(normScen).filter(s => {
    if (!s || !naLiscie(s)) return false;
    const k = norm(s.scenariusz + ' ' + s.pytanie);
    return !seen.has(k) && seen.add(k);
  });
}
let READY = build();
const drugQ = () => READY.filter(s => s.typ === 'lek');
const allNames = () => [...new Set([...drugs.map(d => d.nazwa), ...drugQ().flatMap(s => s.opcje)].map(x => String(x).trim()).filter(Boolean))];

// --- Talia: losowo, bez powtórek aż do końca talii ---
function nextReady(){
  const okIdx = READY.map((_, i) => i).filter(i => !onlyDrug() || READY[i].typ === 'lek');
  if (!okIdx.length) return null;
  const set = new Set(okIdx);
  deck = deck.filter(i => set.has(i));
  if (!deck.length) deck = shuffle(okIdx);
  const i = deck.pop();
  localStorage.setItem('fq_bdeck', JSON.stringify(deck));
  return { ...READY[i], zrodlo:'baza' };
}

// --- Generowanie AI (tylko pytania "wybierz lek") ---
const GEN_PROMPT = `Tworzysz scenariusze kliniczne po polsku do quizu z farmakologii: uczeń czyta scenariusz i wybiera JEDEN lek z czterech.
Pisz w takim samym stylu, długości i poziomie trudności jak w PRZYKŁADACH (wiek pacjenta, objawy, sytuacja kliniczna, na końcu pytanie "Który lek...?").
Właściwym wyborem MUSI być podany LEK. NIE wymieniaj jego nazwy w scenariuszu. Sytuacja nie może zawierać przeciwwskazań do tego leku.
3 błędne odpowiedzi wybierz z LISTY LEKÓW: wiarygodne (podobna grupa lub wskazanie), ale wyraźnie gorsze.
Zwróć WYŁĄCZNIE JSON: {"scenariusz":"...","pytanie":"...","bledne":["...","...","..."],"wyjasnienie":"1-2 zdania, dlaczego ten lek"}`;

async function genOne(){
  const DQ = drugQ();
  let drug = null;
  if (typeof pool === 'function' && pool().length){
    for (let i = 0; i < 50 && !drug; i++){ const d = pickDrug(); if (d && zawieraLekZListy(d.nazwa)) drug = d; }
  }
  const target = drug?.nazwa || (DQ.length ? sample(DQ).poprawna : null);
  if (!target) return null;
  const ex = shuffle(DQ.length ? DQ : READY).slice(0, 3);
  const names = shuffle(allNames().filter(n => norm(n) !== norm(target))).slice(0, 120);
  const info = drug ? ['wskazania','mechanizm','przeciwwskazania']
    .map(k => asArr(drug[k]).length ? `${k}: ${asArr(drug[k]).join('; ')}` : '').filter(Boolean).join('\n') : '';
  const user = (ex.length ? 'PRZYKŁADY:\n' + ex.map((s, i) =>
      `#${i+1}\nScenariusz: ${s.scenariusz}\nPytanie: ${s.pytanie || '-'}\nOdpowiedzi: ${s.opcje.join(' | ')}\nPoprawna: ${s.poprawna}`).join('\n\n') + '\n\n' : '')
    + `LEK (poprawna odpowiedź): ${target}\n${info ? 'DANE O LEKU:\n' + info + '\n' : ''}LISTA LEKÓW: ${names.join(', ')}`;
  const t0 = performance.now();
  const r = await llm(GEN_PROMPT, user, { fast:true, timeout:45000, maxTokens:1024 });
  if (!r?.scenariusz || norm(r.scenariusz).includes(norm(target))) return null;
  const wrong = [...new Set(asArr(r.bledne).map(x => canon(x)).filter(x => x && norm(x) !== norm(target)))].slice(0, 3);
  for (const n of names){ if (wrong.length >= 3) break; if (!wrong.some(w => norm(w) === norm(n))) wrong.push(n); }
  return { scenariusz:r.scenariusz, pytanie:r.pytanie || 'Który lek wybierzesz?', opcje:[target, ...wrong], poprawna:target, typ:'lek',
           wyjasnienie:r.wyjasnienie || '', zrodlo:'ai', model:r._model || '', sek:((performance.now() - t0)/1000).toFixed(1) };
}
function fillGen(){
  if (!hasAI() || aiShare() === 0) return;
  while (busy < 2 && genQ.length + busy < 4){
    busy++;
    genOne().then(s => { if (s){ genQ.push(s); saveGen(); genErr = ''; } })
            .catch(e => { genErr = e.message; })
            .finally(() => { busy--; });
  }
}
const takeGen = () => { const s = genQ.shift(); saveGen(); return s; };
function nextScen(){
  const wantAI = Math.random()*100 < aiShare();
  if ((wantAI || !READY.length) && genQ.length) return takeGen();
  return nextReady() || (genQ.length ? takeGen() : null);
}

// --- Import plików .txt (numeracja + klucz na końcu) ---
function parseText(txt){
  const lines = txt.split(/\r?\n/).map(l => l.trim());
  const numbered = lines.filter(l => /^\d+\s*[.)](\s|$)/.test(l)).length >= 2;
  const items = [], keys = [];
  let cur = null, inKey = false, m;
  const close = () => { if (cur) items.push(cur); cur = null; };
  for (const line of lines){
    if (!line) continue;
    if (/^klucz(\s+odpowiedzi)?\s*(\(.*\))?\s*:?$/i.test(line)){ close(); inKey = true; continue; }
    if (inKey){ if ((m = line.match(/^(\d+)\s*[.):\-–]\s*\(?([A-D])(?![a-ząćęłńóśźż])/i))) keys.push({ nr:m[1], l:m[2].toUpperCase() }); continue; }
    if (/^[=\-_*~#]{4,}$/.test(line) || /^(dzia[łl]|cz[eę][sś][cć]|farmakologia)(\s|:|$)/i.test(line)){ close(); continue; }
    if ((m = line.match(/^(?:odp(?:owied[zź])?|poprawna|prawid[łl]owa)\s*[:.\-–]?\s*([A-D])(?![a-z])/i))){ if (cur) cur.poprawna = m[1].toUpperCase(); continue; }
    if ((m = line.match(/^(?:wyja[sś]nienie|uzasadnienie)\s*[:.\-–]\s*(.+)/i))){ if (cur) cur.wyjasnienie = m[1]; continue; }
    if (cur && cur.scenariusz && (m = line.match(/^\(?([A-Da-d])\s*[).:\-–]\s*(.+)/))){
      let t = m[2].trim();
      if (/\s*[*✓✔]$/.test(t)){ t = t.replace(/\s*[*✓✔]$/, ''); cur.poprawna = m[1].toUpperCase(); }
      cur.opcje.push(t); continue;
    }
    if (numbered && (m = line.match(/^(\d+)\s*[.)](?:\s+(.*))?$/))){ close(); cur = { nr:m[1], scenariusz:m[2] || '', opcje:[] }; continue; }
    if (!cur){ if (numbered) continue; cur = { scenariusz:'', opcje:[] }; }
    else if (cur.opcje.length){ if (numbered) continue; close(); cur = { scenariusz:'', opcje:[] }; }
    cur.scenariusz += (cur.scenariusz ? ' ' : '') + line;
  }
  close();
  for (const it of items){
    if (it.poprawna || it.opcje.length < 2 || !it.nr) continue;
    const k = keys.find(k => !k.used && k.nr === it.nr);
    if (k){ k.used = true; it.poprawna = k.l; }
  }
  const list = []; let bad = 0, poza = 0;
  for (const it of items){
    const n = it.opcje.length >= 2 ? normScen(it) : null;
    if (!n) bad++; else if (!naLiscie(n)) poza++; else list.push(n);
  }
  return { list, bad, poza };
}
function addImported(results){
  const msgs = [];
  for (const [name, { list, bad, poza }] of results){
    const before = READY.length;
    imported = [...imported, ...list];
    READY = build();
    const added = READY.length - before, dup = list.length - added;
    msgs.push(`<b>${esc(name)}</b>: dodano ${added}${dup ? `, duplikaty ${dup}` : ''}${bad ? `, pominięto ${bad} (bez odpowiedzi/opcji)` : ''}${poza ? `, pominięto ${poza} (lek spoza listy)` : ''}`);
  }
  localStorage.setItem('fq_bimport', JSON.stringify(imported));
  deck = []; localStorage.removeItem('fq_bdeck');
  const DQ = drugQ().length;
  $('#bmsg').innerHTML = `<div class="result ok">✅ ${msgs.join('<br>')}<br>Razem: <b>${READY.length}</b> (wybór leku: ${DQ}, inne: ${READY.length - DQ})</div>`;
}

function panel(){
  const DQ = drugQ().length;
  return `<details id="bset" ${panelOpen ? 'open' : ''}><summary>⚙️ BĄCZEK: baza i ustawienia</summary>
    <p>Gotowych scenariuszy: <b>${READY.length}</b> <small>(wybór leku: ${DQ}, mechanizmy/działania: ${READY.length - DQ})</small><br>
    Scenariusze AI w kolejce: <b>${genQ.length}</b>${busy ? ` <small>(generuję ${busy}…)</small>` : ''}${!hasAI() ? ' <small>(brak klucza API, grasz tylko gotowymi)</small>' : ''}</p>
    ${genErr ? `<div class="err">Ostatni błąd AI: ${esc(genErr.slice(0, 200))}</div>` : ''}
    <label>Udział scenariuszy AI: <b id="bshv">${aiShare()}%</b></label>
    <input type="range" id="bshare" min="0" max="100" step="10" value="${aiShare()}">
    <label><input type="checkbox" id="bonly" ${onlyDrug() ? 'checked' : ''}> Tylko pytania „wybierz lek” (bez mechanizmów i działań niepożądanych)</label>
    <p><label class="btn primary">📂 Wczytaj pliki .txt<input type="file" id="bfile" accept=".txt,text/plain" multiple hidden></label></p>
    <p class="mut">Albo wklej tekst (numer, treść, A. B. C. D., klucz „KLUCZ ODPOWIEDZI” na końcu lub „Odpowiedź: B” pod pytaniem):</p>
    <textarea id="bimp" placeholder="Wklej tu scenariusze…"></textarea>
    <button class="btn primary" id="bload">📥 Wczytaj tekst</button>
    <button class="btn" id="bdown">💾 Pobierz baczek-data.js</button>
    <button class="btn" id="bclr">🗑️ Usuń wczytane</button>
    <div id="bmsg"></div></details>`;
}
function bindPanel(){
  $('#bset').ontoggle = e => panelOpen = e.target.open;
  $('#bshare').oninput = e => { localStorage.setItem('fq_baczek_ai', e.target.value); $('#bshv').textContent = e.target.value + '%'; fillGen(); };
  $('#bonly').onchange = e => { localStorage.setItem('fq_baczek_only', e.target.checked ? '1' : '0'); deck = []; };
  $('#bfile').onchange = async e => {
    const res = [];
    for (const f of e.target.files) res.push([f.name, parseText(await f.text())]);
    addImported(res); e.target.value = '';
  };
  $('#bload').onclick = () => {
    const txt = $('#bimp').value.trim(); if (!txt) return;
    addImported([['Wklejony tekst', parseText(txt)]]); $('#bimp').value = '';
  };
  $('#bdown').onclick = () => {
    const out = READY.map(({ nr, scenariusz, pytanie, opcje, poprawna, wyjasnienie, typ }) => ({ nr, scenariusz, pytanie, opcje, poprawna, wyjasnienie, typ }));
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(['// ====== BAZA SCENARIUSZY: BĄCZEK ======\n// typ: "lek" = wybór leku, "inne" = mechanizm/działanie (można zmieniać ręcznie)\nconst BACZEK = ' + JSON.stringify(out, null, 1) + ';\n'], { type:'text/javascript' }));
    a.download = 'baczek-data.js'; a.click();
  };
  $('#bclr').onclick = () => {
    if (!confirm('Usunąć wczytane scenariusze? (Te z pliku baczek-data.js zostają)')) return;
    imported = []; localStorage.removeItem('fq_bimport'); READY = build(); deck = []; modeBaczek();
  };
}

// --- Ekran gry ---
async function modeBaczek(){
  const tk = viewToken;
  onKey = null;
  let s = nextScen();
  fillGen();
  if (!s){
    if (!hasAI()){
      app().innerHTML = `<div class="card"><div class="drug">🌀 BĄCZEK</div>
        <p>Brak scenariuszy. Wczytaj pliki .txt w panelu poniżej albo ustaw klucz API, żeby AI je generowało.</p>${panel()}</div>`;
      return bindPanel();
    }
    app().innerHTML = `<div class="card"><div class="drug">🌀 BĄCZEK</div><p>🌀 Generuję scenariusz…</p></div>`;
    try { s = await genOne(); } catch(e){ genErr = e.message; }
    if (tk !== viewToken) return;
    if (!s){
      app().innerHTML = `<div class="card"><div class="drug">🌀 BĄCZEK</div><div class="err">Nie udało się wygenerować scenariusza. ${esc(genErr)}</div>
        <button class="btn primary" id="bretry">Spróbuj ponownie</button>${panel()}</div>`;
      $('#bretry').onclick = modeBaczek; return bindPanel();
    }
  }
  const isLek = s.typ === 'lek';
  const others = shuffle(s.opcje.filter(o => norm(o) !== norm(s.poprawna))).slice(0, 3);
  if (isLek) for (const n of shuffle(allNames())){ if (others.length >= 3) break; if (norm(n) !== norm(s.poprawna) && !others.some(o => norm(o) === norm(n))) others.push(n); }
  const opts = shuffle([s.poprawna, ...others]);
  const tag = s.zrodlo === 'ai' ? `🤖 AI${s.model ? ' · ' + esc(s.model) : ''}${s.sek ? ' · ' + s.sek + ' s' : ''}`
    : `📗 z bazy${s.nr ? ' · nr ' + esc(s.nr) : ''}${isLek ? '' : ' · mechanizm/działanie'}`;

  app().innerHTML = `<div class="card">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
      <span class="drug" style="font-size:1.5em">🌀 BĄCZEK</span><small>${tag}</small></div>
    <div class="scen" style="margin-top:10px">${esc(s.scenariusz)}</div>
    ${s.pytanie ? `<div class="field" style="color:var(--txt);margin-top:14px"><b>${esc(s.pytanie)}</b></div>` : ''}
    ${opts.map((o, i) => `<button class="opt" data-i="${i}"><b>${L4[i]}</b>${esc(o)}</button>`).join('')}
    <div id="fb"></div><small>Klawisze: A–D lub 1–4</small>
    ${panel()}</div>`;
  bindPanel();

  const statName = isLek ? s.poprawna
    : (drugs.map(d => d.nazwa).filter(n => n && norm(s.scenariusz + ' ' + s.pytanie).includes(norm(n))).sort((a, b) => b.length - a.length)[0] || s.poprawna);
  const btns = [...document.querySelectorAll('.opt')];
  let done = false;
  const choose = i => {
    if (done || !opts[i]) return; done = true; onKey = null;
    const ok = norm(opts[i]) === norm(s.poprawna);
    btns[i].classList.add(ok ? 'good' : 'bad');
    btns[opts.findIndex(o => norm(o) === norm(s.poprawna))]?.classList.add('good');
    btns.forEach(b => b.disabled = true);
    const html = [ok ? '' : `Poprawnie: <b>${esc(s.poprawna)}</b>`, s.wyjasnienie ? `💡 ${esc(s.wyjasnienie)}` : ''].filter(Boolean).join('<br>');
    showResult(statName, ok ? 1 : 0, 'baczek', html || null, modeBaczek);
  };
  btns.forEach(b => b.onclick = () => choose(+b.dataset.i));
  onKey = e => { const k = e.key.toUpperCase(); const i = L4.indexOf(k) >= 0 ? L4.indexOf(k) : '1234'.indexOf(k); if (i >= 0) choose(i); };
}
window.modeBaczek = modeBaczek;

// --- Przycisk w menu ---
function addNav(){
  const nav = $('#nav'); if (!nav || $('#nav-baczek')) return;
  const b = document.createElement('button');
  b.id = 'nav-baczek'; b.textContent = '🌀 BĄCZEK';
  b.onclick = () => {
    nav.querySelectorAll('button').forEach(x => x.classList.remove('active'));
    b.classList.add('active'); viewToken++; modeBaczek();
  };
  nav.append(b);
}
addNav();
if ($('#nav')){
  new MutationObserver(addNav).observe($('#nav'), { childList:true });
  $('#nav').addEventListener('click', e => {
    const t = e.target.closest('button');
    if (t && t.id !== 'nav-baczek') $('#nav-baczek')?.classList.remove('active');
  }, true);
}
setTimeout(fillGen, 1500);
})();