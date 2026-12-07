// PitsangPinoy - one JavaScript file shared by every page.
// All pages share their data through localStorage (same browser).

// ===== DATA (shared by all pages) =====
const DATA = [
{month:"January", items:[
  {name:"Bag-ong Tuig / New Year's Day", date:"Jan 1", type:"holiday", desc:"Regular holiday that marks the start of the new year."},
  {name:"Feast of the Black Nazarene", date:"Jan 9", type:"tradition", desc:"Millions of devotees join the Traslacion procession in Quiapo, Manila."},
  {name:"Sinulog Festival", date:"3rd Sun", type:"festival", desc:"A grand parade and dance in Cebu in honor of the Santo Niño."},
  {name:"Ati-Atihan Festival", date:"3rd Sun", type:"festival", desc:"The 'mother of all festivals' in Kalibo, Aklan, full of colorful street dancing."},
  {name:"Dinagyang Festival", date:"4th Sun", type:"festival", desc:"Iloilo's tribal dance festival, also in honor of the Santo Niño."}
]},
{month:"February", items:[
  {name:"Chinese New Year", date:"Date varies", type:"holiday", desc:"Special non-working day celebrated by Chinese-Filipinos across the country."},
  {name:"EDSA People Power Anniversary", date:"Feb 25", type:"holiday", desc:"Commemorates the 1986 revolution that restored democracy."},
  {name:"Panagbenga Flower Festival", date:"All month", type:"festival", desc:"Baguio City's month-long flower festival with a grand float parade."}
]},
{month:"March / April", items:[
  {name:"Maundy Thursday", date:"Date varies", type:"holiday", desc:"Start of the Holy Week observance nationwide."},
  {name:"Good Friday", date:"Date varies", type:"holiday", desc:"Regular holiday for the Passion and Death of Christ."},
  {name:"Black Saturday", date:"Date varies", type:"holiday", desc:"Special non-working day marking the end of the Holy Week observance."},
  {name:"Araw ng Kagitingan", date:"Apr 9", type:"holiday", desc:"Day of Valor, in memory of the Bataan Death March and the heroes of war."},
  {name:"Moriones Festival", date:"Holy Week", type:"festival", desc:"Marinduque's costumed reenactment of the story of Longinus."},
  {name:"Visita Iglesia", date:"Maundy Thursday", type:"tradition", desc:"Visiting seven churches to pray and follow the Stations of the Cross."},
  {name:"Pabasa", date:"Holy Week", type:"tradition", desc:"The sung reading of the Passion of Christ over many hours or days."},
  {name:"Salubong", date:"Easter Sunday", type:"tradition", desc:"Dawn reenactment of the meeting of Mary and the risen Christ."}
]},
{month:"May", items:[
  {name:"Araw ng Manggagawa / Labor Day", date:"May 1", type:"holiday", desc:"Regular holiday honoring workers."},
  {name:"Flores de Mayo & Santacruzan", date:"All month", type:"tradition", desc:"Daily flower offerings to the Virgin Mary, ending with the Santacruzan pageant."},
  {name:"Pahiyas Festival", date:"May 15", type:"festival", desc:"Lucban, Quezon decorates its houses with harvest produce and kiping."}
]},
{month:"June", items:[
  {name:"Araw ng Kalayaan / Independence Day", date:"Jun 12", type:"holiday", desc:"Commemorates the declaration of Philippine independence from Spain."}
]},
{month:"August", items:[
  {name:"Ninoy Aquino Day", date:"Aug 21", type:"holiday", desc:"Special non-working day remembering the assassination of Senator Ninoy Aquino."},
  {name:"National Heroes Day", date:"Last Monday", type:"holiday", desc:"Regular holiday honoring all Philippine heroes."},
  {name:"Kadayawan Festival", date:"3rd week", type:"festival", desc:"Davao City's harvest festival, giving thanks for abundant harvests and culture."}
]},
{month:"October", items:[
  {name:"MassKara Festival", date:"3rd week", type:"festival", desc:"Bacolod's 'Smile City' festival, full of smiling masks and color."}
]},
{month:"November", items:[
  {name:"Araw ng mga Santo / All Saints' Day", date:"Nov 1", type:"holiday", desc:"Special non-working day for visiting the graves of loved ones."},
  {name:"Araw ng mga Kaluluwa / All Souls' Day", date:"Nov 2", type:"holiday", desc:"A continuation of Undas, remembering the departed."},
  {name:"Bonifacio Day", date:"Nov 30", type:"holiday", desc:"Regular holiday, the birthday of Andres Bonifacio."},
  {name:"Higantes Festival", date:"Nov 22-23", type:"festival", desc:"Angono, Rizal parades giant papier-mâché figures through the streets."},
  {name:"Undas", date:"Nov 1-2", type:"tradition", desc:"Families gather, clean, and stay at the cemetery to remember the departed."}
]},
{month:"December", items:[
  {name:"Feast of the Immaculate Conception", date:"Dec 8", type:"holiday", desc:"A religious special non-working day."},
  {name:"Simbang Gabi", date:"Dec 16-24", type:"tradition", desc:"Nine dawn masses leading up to Christmas."},
  {name:"Giant Lantern Festival", date:"Mid-Dec", type:"festival", desc:"San Fernando, Pampanga, the 'Christmas Capital of the Philippines,' shows off giant parols."},
  {name:"Bisperas ng Pasko / Christmas Eve", date:"Dec 24", type:"holiday", desc:"Special non-working day with the Noche Buena feast at midnight."},
  {name:"Araw ng Pasko / Christmas Day", date:"Dec 25", type:"holiday", desc:"Regular holiday and the biggest celebration in the Philippines."},
  {name:"Araw ni Rizal / Rizal Day", date:"Dec 30", type:"holiday", desc:"Regular holiday remembering the death of Dr. Jose Rizal."},
  {name:"Bisperas ng Bagong Taon", date:"Dec 31", type:"tradition", desc:"Media Noche, a midnight dinner to welcome the new year."}
]},
{month:"Anytime (Life-Cycle)", items:[
  {name:"Binyag (Baptism)", date:"—", type:"tradition", desc:"Followed by a family celebration after the ceremony at church."},
  {name:"Debut", date:"—", type:"tradition", desc:"A girl's 18th birthday, with the tradition of 18 roses and 18 candles."},
  {name:"Kasal (Wedding)", date:"—", type:"tradition", desc:"A Catholic wedding includes the veil, cord (yugal), and coin (arrhae) ceremonies."},
  {name:"Pamamanhikan", date:"—", type:"tradition", desc:"A formal visit by the groom's family to ask for the bride's hand."},
  {name:"Lamay at Pasiyam", date:"—", type:"tradition", desc:"A multi-day wake, followed by nine days of prayer after a death."},
  {name:"Fiesta sa Barangay", date:"—", type:"tradition", desc:"Every town or barangay celebrates its own patron saint's feast day during the year."},
  {name:"Bayanihan", date:"—", type:"tradition", desc:"The spirit of community cooperation, from the tradition of carrying a house to a new site."}
]}
];

// ===== STORAGE (shared by every page) =====
const KEY_EVENTS  = 'pp_events';    // events added by the admin / approved requests
const KEY_DELETED = 'pp_deleted';   // built-in items deleted on the Homepage
const KEY_STARS   = 'pp_stars';     // starred items
const KEY_USERS   = 'pp_users';     // accounts
const KEY_SESSION = 'pp_session';   // who is logged in
const KEY_REQ     = 'pp_requests';  // user requests
const KEY_PICS    = 'pp_pics';      // pictures for built-in events
const PAGE = [...document.body.classList].find(c => c.startsWith('page-')) || '';
const $ = id => document.getElementById(id);

function load(key, fallback){
  try{ const v = localStorage.getItem(key); return v === null ? fallback : JSON.parse(v); }
  catch(e){ return fallback; }
}
function save(key, value){
  try{ localStorage.setItem(key, JSON.stringify(value)); return true; }
  catch(e){ toast('Browser storage is full. Use a smaller picture.', true); return false; }
}
function esc(s){
  return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
function itemKey(item){ return item.name + '|' + item.date; }
function typeLabel(t){ return t === 'holiday' ? 'Holiday' : t === 'festival' ? 'Festival' : 'Tradition'; }

function toast(msg, err, ms){
  let t = $('toast');
  if(!t){ t = document.createElement('div'); t.id = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
  t.textContent = msg;
  t.className = 'on' + (err ? ' err' : '');
  clearTimeout(t.h);
  t.h = setTimeout(() => { t.className = ''; }, ms || 2800);
}

// ===== ACCOUNTS =====
// Authentication identity is mirrored only for the existing UI. The PHP session
// and MySQL account are authoritative; no passwords are stored in browser storage.
function getUsers(){
  const u = load(KEY_USERS, []);
  return Array.isArray(u) ? u : [];
}
function currentUser(){
  const s = load(KEY_SESSION, null);
  if(!s) return null;
  return getUsers().find(x => String(x.u).toLowerCase() === String(s).toLowerCase()) || null;
}
async function logout(){
  try{
    await fetch('logout.php', {method:'POST', credentials:'same-origin', headers:{'Accept':'application/json'}});
  }catch(e){}
  localStorage.removeItem(KEY_SESSION);
  localStorage.removeItem(KEY_USERS);
  try{ sessionStorage.removeItem('pp_ann'); }catch(e){}
  location.href = 'LOGIN.html';
}
function confirmLogout(){
  openModal(`<div class="md-body">
    <h2>Log out?</h2>
    <p>Are you sure you want to log out of PitsangPinoy?</p>
    <div class="md-act" style="gap:8px"><button class="act-btn gh" onclick="closeModal()">Cancel</button><button class="act-btn red" onclick="logout()">Yes, log out</button></div>
  </div>`);
}
// Clear the old browser-only session when arriving at the login screen.
if(PAGE === 'page-login'){ localStorage.removeItem(KEY_SESSION); localStorage.removeItem(KEY_USERS); }
const ME = currentUser();
if(!ME && PAGE !== 'page-login'){ location.replace('LOGIN.html'); }

// ===== DATES (for notifications) =====
const MON = {ene:0, peb:1, mar:2, abr:3, may:4, hun:5, hul:6, ago:7, set:8, okt:9, nob:10, dis:11,
             jan:0, feb:1, apr:3, jun:5, jul:6, aug:7, sep:8, oct:9, nov:10, dec:11};
const WD  = {sun:0, mon:1, tue:2, wed:3, thu:4, fri:5, sat:6};
const MONTH_RE = /\b(ene|peb|mar|abr|may|hun|hul|ago|set|okt|nob|dis|jan|feb|apr|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s+(\d{1,2})/;
function monthOfGroup(g){ const k = String(g || '').toLowerCase().slice(0, 3); return k in MON ? MON[k] : null; }
function today(){ const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); }

function parseWhen(txt, gm, year){
  const t = String(txt || '').toLowerCase();
  let m = t.match(/(\d{4})-(\d{2})-(\d{2})/);
  if(m) return new Date(year, +m[2] - 1, +m[3]);
  m = t.match(MONTH_RE);
  if(m) return new Date(year, MON[m[1]], +m[2]);
  if(gm == null) return null;
  m = t.match(/(\d)(?:st|nd|rd|th)\s+(sun|mon|tue|wed|thu|fri|sat)/);
  if(m){
    const off = (WD[m[2]] - new Date(year, gm, 1).getDay() + 7) % 7;
    return new Date(year, gm, 1 + off + (+m[1] - 1) * 7);
  }
  if(/(huling|last)\s+(lunes|monday)/.test(t)){
    const last = new Date(year, gm + 1, 0);
    return new Date(year, gm, last.getDate() - ((last.getDay() - 1 + 7) % 7));
  }
  m = t.match(/(\d)(?:st|nd|rd|th)\s+week/);
  if(m) return new Date(year, gm, (+m[1] - 1) * 7 + 1);
  if(/(buong buwan|all month)/.test(t)) return new Date(year, gm, 1);
  if(/\b(kalagitnaan|mid)\b/.test(t)) return new Date(year, gm, 15);
  return null;
}
function nextOcc(text, gm){
  const t = today();
  for(const y of [t.getFullYear(), t.getFullYear() + 1]){
    const d = parseWhen(text, gm, y);
    if(d && d >= t) return {date:d, diff:Math.round((d - t) / 864e5)};
  }
  return null;
}
function whenLabel(diff){ return diff === 0 ? 'Today!' : diff === 1 ? 'Tomorrow!' : 'In ' + diff + ' days'; }

// ===== EVENTS =====
function getCustomEvents(){ return load(KEY_EVENTS, []); }

// All groups: built-in DATA (minus deleted items) + events added from the Dashboard
function getGroups(){
  const deleted = load(KEY_DELETED, []);
  const groups = DATA.map(g => ({
    month: g.month,
    items: g.items.filter(i => !deleted.includes(itemKey(i))).map(i => ({...i, gm: monthOfGroup(g.month)}))
  }));
  const custom = getCustomEvents().map(e => ({
    id: e.id, custom: true,
    name: e.name, date: e.when, type: e.type,
    desc: e.desc || 'Newly added celebration.',
    img: e.img || '', remind: e.remind || 7, gm: e.gm == null ? null : e.gm
  }));
  if(custom.length) groups.unshift({ month: 'Your Additions', items: custom });
  return groups;
}
function withOcc(){
  const out = [];
  getGroups().forEach(g => {
    g.items.forEach(i => {
      const o = nextOcc(i.date, i.gm);
      if(o) out.push({...i, remind: i.remind || 7, diff: o.diff});
    });
  });
  return out.sort((a, b) => a.diff - b.diff);
}
function getStars(){
  let stars = load(KEY_STARS, null);
  if(stars === null){
    const defaults = ['Sinulog Festival', 'Simbang Gabi', 'Undas'];
    stars = [];
    DATA.forEach(g => g.items.forEach(i => { if(defaults.includes(i.name)) stars.push(itemKey(i)); }));
    save(KEY_STARS, stars);
  }
  return stars;
}

// ===== PICTURE =====
const EMO = [
  [/pasko|christmas/i,'🎄'], [/bagong taon|new year/i,'🎆'], [/undas|santo|kaluluwa/i,'🕯️'],
  [/simbang/i,'⛪'], [/flower|flores|panagbenga|pahiyas/i,'🌸'], [/mask|moriones|higantes/i,'🎭'],
  [/lantern|parol/i,'🏮'], [/friday|maundy|saturday|visita|pabasa|salubong/i,'✝️'],
  [/labor|manggagawa/i,'🛠️'], [/kasal|wedding/i,'💍'], [/binyag/i,'👶'], [/debut/i,'🌹'],
  [/sinulog|dinagyang|ati-atihan/i,'💃'], [/kadayawan/i,'🌺'], [/chinese/i,'🧧'], [/immaculate|nazarene|feast/i,'⛪'],
  [/rizal/i,'🖋️'], [/bonifacio|kagitingan/i,'⚔️'], [/kalayaan|independence|heroes|edsa|aquino/i,'🎌']
];
function emojiFor(i){
  for(const [r, e] of EMO) if(r.test(i.name)) return e;
  return i.type === 'holiday' ? '🎌' : i.type === 'festival' ? '🎊' : '🕯️';
}
function getPic(i){ return i.img || load(KEY_PICS, {})[itemKey(i)] || ''; }
const MABB = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
function dateBadge(i){
  const o = i.date ? nextOcc(i.date, i.gm == null ? null : i.gm) : null;
  return o ? `<span class="thumb-m ${i.type}">${MABB[o.date.getMonth()]}<b>${o.date.getDate()}</b></span>` : '';
}
function thumb(i){
  const p = getPic(i);
  return `<div class="thumb ${i.type}"${p ? ` style="background-image:url('${p}')"` : ''}>${p ? '' : emojiFor(i)}${dateBadge(i)}</div>`;
}
function readImg(file, cb){
  const r = new FileReader();
  r.onload = () => {
    const im = new Image();
    im.onload = () => {
      const k = Math.min(1, 480 / im.width), c = document.createElement('canvas');
      c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
      c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
      cb(c.toDataURL('image/jpeg', .75));
    };
    im.onerror = () => toast('Could not read the picture.', true);
    im.src = r.result;
  };
  r.readAsDataURL(file);
}

const RANGE_RE = /\b(?:ene|peb|mar|abr|may|hun|hul|ago|set|okt|nob|dis|jan|feb|apr|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s+(\d{1,2})\s*[-–]\s*(\d{1,2})/;
function daysOf(txt, gm, year){
  const d = parseWhen(txt, gm, year);
  if(!d) return [];
  const out = [d], r = String(txt).toLowerCase().match(RANGE_RE);
  if(r && +r[2] > +r[1]){
    for(let k = +r[1] + 1; k <= +r[2]; k++){
      const x = new Date(year, d.getMonth(), k);
      if(x.getMonth() === d.getMonth()) out.push(x);
    }
  }
  return out;
}

// ===== POPUP (event details) =====
function openModal(html){
  let m = $('mo');
  if(!m){
    m = document.createElement('div'); m.id = 'mo';
    m.addEventListener('click', e => { if(e.target.id === 'mo') closeModal(); });
    document.body.appendChild(m);
  }
  m.innerHTML = `<div class="md">${html}</div>`;
  m.classList.add('on');
}
function closeModal(){ const m = $('mo'); if(m) m.classList.remove('on'); }
document.addEventListener('keydown', e => { if(e.key === 'Escape') closeModal(); });
function openDetail(item){
  const o = nextOcc(item.date, item.gm), p = getPic(item);
  openModal(`<div class="md-pic ${item.type}"${p ? ` style="background-image:url('${p}')"` : ''}>${p ? '' : emojiFor(item)}</div>
    <div class="md-body">
      <span class="tag ${item.type}" style="margin:0">${typeLabel(item.type)}</span>
      <h2>${esc(item.name)}</h2>
      <p class="md-date">📅 ${esc(item.date)}${o ? ' · ' + whenLabel(o.diff) : ''}</p>
      <p>${esc(item.desc)}</p>
      ${o ? `<p>⏰ Reminder: ${item.remind || 7} days before</p>` : '<p>No fixed date; it changes every year.</p>'}
      <div class="md-act"><button class="act-btn ok" onclick="closeModal()">Sira</button></div>
    </div>`);
}

// ===== NAVBAR + ALERTS =====
function browserNotify(msg){
  if('Notification' in window && Notification.permission === 'granted'){
    try{ new Notification('PitsangPinoy', {body: msg}); }catch(e){}
  }
}
function buildNav(){
  const nl = document.querySelector('.nav-links');
  if(!nl) return;
  const file = location.pathname.split('/').pop().toUpperCase();
  const n = withOcc().filter(i => i.diff <= 7).length;
  const links = [['HOMEPAGE.html','Homepage'], ['NOTIFICATIONS.html','Notifications'], ['REQUEST.html','Request an Event'], ['DASHBOARD.html','Dashboard']];
  nl.innerHTML = links.map(([h, t]) =>
    `<a href="${h}"${h.toUpperCase() === file ? ' class="active"' : ''}>${t}${h === 'NOTIFICATIONS.html' && n ? `<span class="badge">${n}</span>` : ''}</a>`
  ).join('') + `<span class="who">👤 ${esc(ME.u)} · ${ME.role === 'admin' ? 'Admin' : 'User'}</span><a href="#" id="logoutBtn">Log out</a>`;
  $('logoutBtn').addEventListener('click', e => { e.preventDefault(); confirmLogout(); });
}
function announce(){
  try{ if(sessionStorage.getItem('pp_ann')) return; sessionStorage.setItem('pp_ann', '1'); }catch(e){}
  const s = withOcc().filter(i => i.diff <= 1);
  if(!s.length) return;
  const msg = '🔔 ' + s.map(i => i.name + (i.diff ? ' (tomorrow)' : ' (today)')).join(' · ');
  setTimeout(() => toast(msg, false, 7000), 400);
  browserNotify(msg);
}
if(ME){ buildNav(); announce(); }

// ===== LOGIN (LOGIN.html) =====
if (PAGE === 'page-login') {
  if(ME) location.replace('HOMEPAGE.html');
  const show = reg => {
    $('loginForm').hidden = reg; $('regForm').hidden = !reg;
    $('tabIn').classList.toggle('on', !reg); $('tabUp').classList.toggle('on', reg);
    $('lgErr').textContent = ''; $('rgErr').textContent = '';
  };
  $('tabIn').addEventListener('click', () => show(false));
  $('tabUp').addEventListener('click', () => show(true));

  // Send JSON to a PHP file (login.php / register.php) and return {ok, user, message}
  async function authPost(url, body){
    try{
      const r = await fetch(url, {
        method:'POST', credentials:'same-origin',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify(body)
      });
      let d = {}; try{ d = await r.json(); }catch(e){}
      if(!r.ok || !d.success) return {ok:false, message: d.message || 'Something went wrong. Please try again.'};
      return {ok:true, user:d.user};
    }catch(e){
      return {ok:false, message:'Cannot reach the server. Open the site at http://localhost/... (XAMPP), not by double-clicking the file.'};
    }
  }
  // Remember the logged-in person in this browser (no password is stored)
  function startSession(user){
    // The PHP endpoint has already created the authenticated server-side session.
    // Keep only the current account's display data; never cache credentials.
    save(KEY_USERS, [{u:user.username, role:user.role, email:user.email}]);
    save(KEY_SESSION, user.username);
    location.replace('HOMEPAGE.html');
  }

  $('loginForm').addEventListener('submit', async e => {
    e.preventDefault();
    const btn = e.target.querySelector('.submit'), er = $('lgErr');
    er.textContent = ''; btn.disabled = true;
    const res = await authPost('login.php', {username: $('lgU').value.trim(), password: $('lgP').value});
    btn.disabled = false;
    if(!res.ok){ er.textContent = res.message; return; }
    startSession(res.user);
  });

  $('regForm').addEventListener('submit', async e => {
    e.preventDefault();
    const u = $('rgU').value.trim(), m = $('rgE').value.trim(), p = $('rgP').value, p2 = $('rgP2').value, er = $('rgErr');
    const btn = e.target.querySelector('.submit');
    er.textContent = '';
    if(u.length < 3){ er.textContent = 'Username must be at least 3 characters.'; return; }
    if(!/^\S+@\S+\.\S+$/.test(m)){ er.textContent = 'Invalid email address.'; return; }
    if(p.length < 8 || !/[A-Za-z]/.test(p) || !/\d/.test(p)){ er.textContent = 'Password must be at least 8 characters with a letter and a number.'; return; }
    if(p !== p2){ er.textContent = 'Passwords do not match.'; return; }
    btn.disabled = true;
    const res = await authPost('register.php', {username:u, email:m, password:p});
    btn.disabled = false;
    if(!res.ok){ er.textContent = res.message; return; }
    startSession(res.user);
  });
}

// ===== HOMEPAGE (HOMEPAGE.html) =====
if (PAGE === 'page-home' && ME) {
  const mainList = $('mainList');
  const isAdmin = ME.role === 'admin';
  const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const DN = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  let activeFilter = 'all', query = '', view = 'list', sel = null;
  let cy = new Date().getFullYear(), cm = new Date().getMonth();

  const matches = item =>
    (activeFilter === 'all' || item.type === activeFilter) &&
    (query === '' || item.name.toLowerCase().includes(query) || item.desc.toLowerCase().includes(query));

  function makeCard(item){
    const starred = getStars().includes(itemKey(item));
    const o = nextOcc(item.date, item.gm);
    const soon = o && o.diff <= 7 ? `<span class="soon">${whenLabel(o.diff)}</span>` : '';
    const card = document.createElement('div');
    card.className = `card ${item.type}`;
    card.innerHTML = `
      ${thumb(item)}
      <div class="card-main">
        <div class="card-name">${esc(item.name)}${soon}</div>
        <div class="card-desc">${esc(item.desc)}</div>
        <span class="tag ${item.type}">${typeLabel(item.type)}</span>
      </div>
      <div class="card-side">
        <div class="card-date">${esc(item.date)}</div>
        <button class="star-btn${starred ? ' on' : ''}" aria-label="Star" aria-pressed="${starred}">${starred ? '★' : '☆'}</button>
        ${isAdmin ? '<button class="pic-btn" aria-label="Add a picture" title="Add a picture">📷</button><button class="del-btn" aria-label="Delete">✕</button>' : ''}
      </div>
    `;

    card.querySelector('.card-main').addEventListener('click', () => openDetail(item));
    card.querySelector('.thumb').addEventListener('click', () => openDetail(item));

    card.querySelector('.star-btn').addEventListener('click', () => {
      const cur = getStars();
      const k = itemKey(item);
      save(KEY_STARS, cur.includes(k) ? cur.filter(x => x !== k) : [...cur, k]);
      render();
    });

    const del = card.querySelector('.del-btn');
    if(del) del.addEventListener('click', () => {
      if(!confirm('Are you sure you want to delete this? The data for this month may become incomplete or wrong once it is deleted.')) return;
      if(item.custom){
        save(KEY_EVENTS, getCustomEvents().filter(e => e.id !== item.id));
      }else{
        save(KEY_DELETED, [...load(KEY_DELETED, []), itemKey(item)]);
      }
      save(KEY_STARS, getStars().filter(x => x !== itemKey(item)));
      toast('Celebration deleted.');
      render();
    });

    const pb = card.querySelector('.pic-btn');
    if(pb) pb.addEventListener('click', () => {
      const inp = document.createElement('input');
      inp.type = 'file'; inp.accept = 'image/*';
      inp.onchange = () => {
        const f = inp.files[0];
        if(!f) return;
        readImg(f, d => {
          if(item.custom){
            save(KEY_EVENTS, getCustomEvents().map(e => e.id === item.id ? {...e, img:d} : e));
          }else{
            const p = load(KEY_PICS, {}); p[itemKey(item)] = d; save(KEY_PICS, p);
          }
          toast('Picture saved!');
          render();
        });
      };
      inp.click();
    });
    return card;
  }

  function renderList(){
    mainList.innerHTML = '';
    let totalShown = 0;
    getGroups().forEach(group => {
      const items = group.items.filter(matches);
      if(items.length === 0) return;
      totalShown += items.length;
      const section = document.createElement('div');
      section.className = 'month-group';
      const title = document.createElement('div');
      title.className = 'month-title';
      title.innerHTML = `${esc(group.month)} <span class="count">${items.length} item${items.length>1?'s':''}</span>`;
      section.appendChild(title);
      items.forEach(item => section.appendChild(makeCard(item)));
      mainList.appendChild(section);
    });
    if(totalShown === 0){
      mainList.innerHTML = '<div class="empty">No results match your search.</div>';
    }
  }

  function renderCal(){
    const td = today(), first = new Date(cy, cm, 1).getDay(), n = new Date(cy, cm + 1, 0).getDate(), byDay = {};
    getGroups().forEach(g => g.items.forEach(item => {
      if(!matches(item)) return;
      daysOf(item.date, item.gm, cy).forEach(d => {
        if(d.getMonth() === cm) (byDay[d.getDate()] = byDay[d.getDate()] || []).push(item);
      });
    }));
    let h = `<div class="cal-head"><button class="chip" data-nav="-1" aria-label="Previous month">◀</button><div class="cal-title">${MONTHS[cm]} ${cy}</div><button class="chip" data-nav="1" aria-label="Next month">▶</button><button class="chip" data-nav="0">Today</button></div><div class="cal-grid">`
      + DN.map(d => `<div class="cal-dh">${d}</div>`).join('') + '<div></div>'.repeat(first);
    for(let d = 1; d <= n; d++){
      const es = byDay[d] || [];
      const isT = td.getFullYear() === cy && td.getMonth() === cm && td.getDate() === d;
      h += `<button class="cal-day${isT ? ' today' : ''}${sel === d ? ' sel' : ''}" data-day="${d}" aria-label="${MONTHS[cm]} ${d}, ${es.length} celebration(s)"><span>${d}</span><span class="cal-dots">${es.slice(0, 4).map(e => `<i class="cal-dot ${e.type}"></i>`).join('')}</span></button>`;
    }
    h += '</div><div class="cal-legend"><span><i class="cal-dot holiday"></i>Holiday</span><span><i class="cal-dot festival"></i>Festival</span><span><i class="cal-dot tradition"></i>Tradition</span><span>· Celebrations without a fixed date appear in the List view.</span></div>';
    mainList.innerHTML = h;

    let list = [];
    if(sel){ list = byDay[sel] || []; }
    else{
      const seen = new Set();
      Object.keys(byDay).map(Number).sort((a, b) => a - b).forEach(d => byDay[d].forEach(i => {
        if(!seen.has(itemKey(i))){ seen.add(itemKey(i)); list.push(i); }
      }));
    }
    const section = document.createElement('div');
    section.className = 'month-group';
    section.innerHTML = `<div class="month-title">${sel ? MONTHS[cm] + ' ' + sel : 'Celebrations in ' + MONTHS[cm]} <span class="count">${list.length} item${list.length === 1 ? '' : 's'}</span></div>`;
    if(list.length) list.forEach(i => section.appendChild(makeCard(i)));
    else section.insertAdjacentHTML('beforeend', '<div class="empty" style="padding:30px">No celebrations on this day.</div>');
    mainList.appendChild(section);
  }

  function render(){ view === 'cal' ? renderCal() : renderList(); }

  mainList.addEventListener('click', e => {
    const b = e.target.closest('[data-nav],[data-day]');
    if(!b) return;
    if(b.dataset.nav !== undefined){
      const v = +b.dataset.nav;
      if(v === 0){ const t = new Date(); cy = t.getFullYear(); cm = t.getMonth(); }
      else{ cm += v; if(cm < 0){ cm = 11; cy--; } if(cm > 11){ cm = 0; cy++; } }
      sel = null;
    }else{
      sel = sel === +b.dataset.day ? null : +b.dataset.day;
    }
    render();
  });

  $('viewRow').addEventListener('click', e => {
    const b = e.target.closest('[data-view]');
    if(!b) return;
    view = b.dataset.view; sel = null;
    $('viewRow').querySelectorAll('.chip').forEach(c => c.classList.toggle('active', c === b));
    render();
  });

  $('chipRow').addEventListener('click', (e) => {
    if(e.target.classList.contains('chip')){
      $('chipRow').querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
      e.target.classList.add('active');
      activeFilter = e.target.dataset.filter;
      render();
    }
  });

  $('searchInput').addEventListener('input', (e) => {
    query = e.target.value.toLowerCase().trim();
    render();
  });

  window.addEventListener('storage', render);
  render();
}

// ===== NOTIFICATIONS (NOTIFICATIONS.html) =====
if (PAGE === 'page-notif' && ME) {
  const G = [
    ['🔴 Today', x => x.diff === 0],
    ['🟠 This Week (within 7 days)', x => x.diff > 0 && x.diff <= 7],
    ['🟡 This Month (within 30 days)', x => x.diff > 7 && x.diff <= 30],
    ['🔵 Later', x => x.diff > 30]
  ];
  const list = withOcc();
  $('notifList').innerHTML = G.map(([title, f]) => {
    const l = list.filter(f);
    return `<div class="month-group"><div class="month-title">${title} <span class="count">${l.length} item${l.length === 1 ? '' : 's'}</span></div>` +
      (l.length ? l.map(i => `
        <div class="card ${i.type}" data-i="${list.indexOf(i)}">
          ${thumb(i)}
          <div class="card-main">
            <div class="card-name">${esc(i.name)}${i.diff <= i.remind ? ' ⏰' : ''}</div>
            <div class="card-desc">${esc(i.desc)}</div>
            <span class="tag ${i.type}">${typeLabel(i.type)}</span>
          </div>
          <div class="card-side"><div class="card-date">${whenLabel(i.diff)}<br>${esc(i.date)}</div></div>
        </div>`).join('') : '<div class="empty" style="padding:22px">No celebrations in this category.</div>') + '</div>';
  }).join('');

  $('notifList').addEventListener('click', e => { const c = e.target.closest('.card'); if(c) openDetail(list[+c.dataset.i]); });

  $('notifBtn').addEventListener('click', () => {
    if(!('Notification' in window)){ toast('Your browser does not support notifications.', true); return; }
    Notification.requestPermission().then(p => {
      if(p === 'granted'){
        toast('Browser notifications are on!');
        const s = list.filter(i => i.diff <= 1);
        if(s.length) browserNotify(s.map(i => i.name + (i.diff ? ' (tomorrow)' : ' (today)')).join(' · '));
      }else toast('Notifications were not allowed.', true);
    });
  });
}

// ===== SERVER SYNC FOR REQUESTS (database is the source of truth) =====
async function getCsrf(){
  const r = await fetch('csrf.php', {credentials:'same-origin'});
  const d = await r.json();
  return d.csrf_token || '';
}
async function requestAction(action, id){
  try{
    const t = await getCsrf();
    const r = await fetch('requests_api.php', {
      method:'POST', credentials:'same-origin',
      headers:{'Content-Type':'application/json', 'X-CSRF-Token': t},
      body: JSON.stringify({action, id, csrf_token: t})
    });
    let d = {}; try{ d = await r.json(); }catch(e){}
    return {ok: r.ok && d.success, message: d.message || ''};
  }catch(e){ return {ok:false, message:'Cannot reach the server.'}; }
}
// Pull requests from MySQL into the local cache, keeping local-only fields (picture).
async function syncRequests(){
  try{
    const r = await fetch('requests_api.php', {credentials:'same-origin', headers:{'Accept':'application/json'}});
    const d = await r.json();
    if(!r.ok || !d.success) return false;
    const old = load(KEY_REQ, []);
    const merged = d.requests.map(x => {
      const o = old.find(v => +v.id === +x.id);
      return {...x, img: o && o.img ? o.img : ''};
    });
    save(KEY_REQ, merged);
    return true;
  }catch(e){ return false; }
}

// ===== REQUEST (REQUEST.html) =====
if (PAGE === 'page-request' && ME) {
  function mountRequestForm(targetId = 'requestFormMount'){
    if($('reqForm')) return $('reqForm');
    const container = $(targetId);
    if(!container) return null;
    container.innerHTML = `
      <form id="reqForm" class="req-form">
        <div class="field">
          <label for="rqName">Celebration / Event Name</label>
          <input id="rqName" name="request_title" type="text" placeholder="e.g., Sinulog Festival" required>
        </div>
        <div class="field">
          <label for="rqType">Type</label>
          <select id="rqType" name="type">
            <option value="festival">Festival</option>
            <option value="holiday">Holiday</option>
            <option value="tradition">Tradition</option>
          </select>
        </div>
        <div class="field">
          <label for="rqWhen">Date / Schedule</label>
          <input id="rqWhen" name="requested_date" type="date" onkeydown="return false" required>
        </div>
        <div class="field">
          <label for="rqDesc">Details / Description</label>
          <textarea id="rqDesc" name="request_details" placeholder="Describe the celebration or event..."></textarea>
        </div>
        <div class="field">
          <label for="rqPic">Picture (optional)</label>
          <input id="rqPic" type="file" accept="image/*">
        </div>
        <button type="submit" class="submit">Submit Request</button>
      </form>
    `;
    return $('reqForm');
  }

  async function submitNewRequest(payload){
    const t = await getCsrf();
    const r = await fetch('requests_api.php', {
      method: 'POST',
      credentials: 'same-origin',
      headers: {'Content-Type': 'application/json', 'X-CSRF-Token': t},
      body: JSON.stringify({action: 'create', csrf_token: t, ...payload})
    });
    let d = {}; try{ d = await r.json(); }catch(e){}
    return {ok: r.ok && d.success, data: d, message: d.message || 'Could not submit request.'};
  }

  function renderRequests(){
    const box = $('myReq');
    if(!box) return;
    const list = load(KEY_REQ, []);
    if(!list.length){
      box.innerHTML = '<div class="empty">No requests yet.</div>';
      return;
    }
    box.innerHTML = list.map(r => `
      <div class="card ${esc(r.type)}">
        <div class="card-main">
          <div class="card-name">${esc(r.name)} <span class="tag ${esc(r.type)}">${typeLabel(r.type)}</span></div>
          <div class="card-desc">${esc(r.desc)}</div>
          <div class="card-meta">By ${esc(r.by || ME.u)} · Status: <strong>${esc(r.status)}</strong></div>
        </div>
        <div class="card-side">
          <div class="card-date">${esc(r.when)}</div>
          ${r.status === 'Pending' ? `<button class="act-btn red" data-cancel="${r.id}">Cancel</button>` : ''}
        </div>
      </div>
    `).join('');
  }

  const form = mountRequestForm();
  if(form){
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const name = $('rqName').value.trim();
      const type = $('rqType').value;
      const when = $('rqWhen').value.trim();
      const desc = $('rqDesc').value.trim();
      const file = $('rqPic') && $('rqPic').files ? $('rqPic').files[0] : null;

      if(!name || !when){
        toast('Palihug kumpletoha ang event name ug date.', true);
        return;
      }

      const btn = form.querySelector('button[type="submit"]');
      if(btn) btn.disabled = true;

      const sendPayload = async (imgData = '') => {
        const res = await submitNewRequest({
          name,
          type,
          when,
          desc,
          request_title: name,
          requested_date: when,
          request_details: desc
        });
        if(btn) btn.disabled = false;
        if(!res.ok){
          toast(res.message || 'Failed to submit request.', true);
          return;
        }
        if(imgData && res.data && res.data.id){
          const cur = load(KEY_REQ, []);
          const target = cur.find(x => +x.id === +res.data.id);
          if(target){ target.img = imgData; save(KEY_REQ, cur); }
        }
        form.reset();
        toast('Request submitted!');
        await syncRequests();
        renderRequests();
      };

      if(file){
        readImg(file, imgData => sendPayload(imgData));
      }else{
        await sendPayload('');
      }
    });
  }

  const myReqBox = $('myReq');
  if(myReqBox){
    myReqBox.addEventListener('click', async e => {
      const b = e.target.closest('[data-cancel]');
      if(!b) return;
      const id = +b.dataset.cancel;
      b.disabled = true;
      const res = await requestAction('cancel', id);
      b.disabled = false;
      if(!res.ok){
        toast(res.message || 'Could not cancel request.', true);
        return;
      }
      toast('Request cancelled.');
      await syncRequests();
      renderRequests();
    });
  }

  (async () => {
    await syncRequests();
    renderRequests();
  })();
}