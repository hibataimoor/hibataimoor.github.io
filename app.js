const $ = s => document.querySelector(s);
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; };
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const VIDEO = /\.(mp4|webm|mov)$/i;
PROJECTS.forEach(p => p.id = p.id || slug(p.title));

// Theme: dark by default, remembered in localStorage
const root = document.documentElement, tbtn = $('#theme');
function setTheme(t) {
  root.dataset.theme = t;
  tbtn.textContent = t === 'dark' ? 'Light' : 'Dark';
  try { localStorage.setItem('theme', t); } catch (e) {}
}
let saved = 'dark';
try { saved = localStorage.getItem('theme') || 'dark'; } catch (e) {}
setTheme(saved);
tbtn.onclick = () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');

function table(obj) {
  const t = el('table', 'block');
  Object.entries(obj).forEach(([k, v]) => {
    const r = el('tr');
    const th = el('th', '', k);
    th.scope = 'row';
    r.append(th, el('td', '', v));
    t.append(r);
  });
  return t;
}

// Timeline and tiles
PROJECTS.forEach(p => {
  const li = el('li');
  li.append(el('b', '', p.year), el('span', '', p.title + ': ' + p.tag));
  $('#tl').append(li);

  const t = el('button', 'card tile reveal');
  t.type = 'button';
  t.dataset.pid = p.id;
  t.append(el('span', 'tag', p.year), el('h3', '', p.title), el('p', 'muted blurb', p.blurb));
  if (p.block) t.append(table(p.block));
  t.onclick = () => { location.hash = 'project/' + p.id; };
  $('#grid').append(t);
});

// Vibe / Tone Switcher (Serious vs. Casual) with ominous first-visit prompt
const vibeModal = $('#vibeModal'), vibeBtn = $('#vibeToggle');
function setVibe(v) {
  const c = COPY[v] || COPY.serious;
  root.dataset.vibe = v;
  vibeBtn.textContent = v === 'serious' ? 'Casual' : 'Serious';
  try { localStorage.setItem('vibe', v); } catch (e) {}

  $('#heroPill').textContent = c.pill;
  $('#heroLead').textContent = c.lead;
  $('#heroSub').textContent = c.sub;
  $('#tlH').textContent = c.tlH;
  $('#tlSub').textContent = c.tlSub;
  $('#projectsH').textContent = c.projectsH;
  $('#usersH').textContent = c.usersH;
  $('#brokeH').textContent = c.brokeH;
  $('#wordsH').textContent = c.wordsH;
  $('#peopleH').textContent = c.peopleH;
  $('#aboutText').textContent = c.about;

  document.querySelectorAll('.tile').forEach(tile => {
    const p = PROJECTS.find(x => x.id === tile.dataset.pid);
    if (p) tile.querySelector('.blurb').textContent = (v === 'casual' && p.blurbCasual) ? p.blurbCasual : p.blurb;
  });
}

let savedVibe = null;
try { savedVibe = localStorage.getItem('vibe'); } catch (e) {}
if (savedVibe) {
  setVibe(savedVibe);
} else {
  setVibe('serious');
  vibeModal.showModal();
}

vibeModal.addEventListener('click', e => {
  const b = e.target.closest('[data-vibe]');
  if (!b) return;
  setVibe(b.dataset.vibe);
  vibeModal.close();
});
vibeBtn.onclick = () => setVibe(root.dataset.vibe === 'serious' ? 'casual' : 'serious');

// Project dialog with photo and video viewer
const modal = $('#modal');
let cur = null, idx = 0, back = null;
const src = (p, m) => 'media/' + p.id + '/' + m.file;

function stage() {
  const m = cur.media[idx], s = $('#stage');
  s.replaceChildren();
  if (VIDEO.test(m.file)) {
    const v = el('video');
    v.src = src(cur, m); v.controls = true; v.playsInline = true;
    s.append(v);
  } else {
    const i = el('img');
    i.src = src(cur, m); i.alt = m.caption || cur.title;
    s.append(i);
  }
  $('#cap').textContent = m.caption || '';
  document.querySelectorAll('#thumbs button').forEach((b, k) => b.setAttribute('aria-current', k === idx));
}

function openProject(id) {
  const p = PROJECTS.find(x => x.id === id);
  if (!p) return;
  cur = p; idx = 0;
  cur.media = (p.media || []).map(m => typeof m === 'string' ? { file: m } : m);
  $('#mTitle').textContent = p.title;
  $('#mMeta').textContent = p.year + ' | ' + p.tag;

  const th = $('#thumbs');
  th.replaceChildren();
  if (cur.media.length > 1) {
    cur.media.forEach((m, k) => {
      const b = el('button', '', VIDEO.test(m.file) ? 'Video' : String(k + 1));
      b.type = 'button';
      b.onclick = () => { idx = k; stage(); };
      th.append(b);
    });
  }
  $('#viewer').hidden = !cur.media.length;
  $('#sheet').classList.toggle('solo', !cur.media.length);
  if (cur.media.length) stage();

  const body = $('#mBody');
  body.replaceChildren();
  if (p.block) body.append(table(p.block));
  [['The problem', p.problem], ['What I built', p.built], ['What broke', p.broke], ['The result', p.result]].forEach(([h, t]) => {
    const d = el('div', 'well');
    d.append(el('b', '', h), el('p', '', t));
    body.append(d);
  });
  (p.links || []).forEach(l => {
    const a = el('a', 'btn', l.label);
    a.href = l.url; a.target = '_blank'; a.rel = 'noopener';
    body.append(a);
  });
  if (!modal.open) { back = document.activeElement; modal.showModal(); }
  modal.scrollTop = 0;
}

modal.addEventListener('close', () => {
  $('#stage').replaceChildren();
  if (location.hash.startsWith('#project/')) history.replaceState(null, '', location.pathname + '#projects');
  if (back && back.focus) back.focus();
});
$('#close').onclick = () => modal.close();
modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });
modal.addEventListener('keydown', e => {
  if (!cur || cur.media.length < 2 || e.target.closest('video')) return;
  if (e.key === 'ArrowRight') { idx = (idx + 1) % cur.media.length; stage(); }
  if (e.key === 'ArrowLeft') { idx = (idx - 1 + cur.media.length) % cur.media.length; stage(); }
});

function route() {
  const m = location.hash.match(/^#project\/([\w-]+)/);
  if (m) openProject(m[1]);
  else if (modal.open) modal.close();
}
addEventListener('hashchange', route);
route();

// Other sections
BROKE.forEach(t => $('#brokeList').append(el('li', '', t)));
[['#usersGrid', USERS], ['#wordsGrid', WORDS], ['#peopleGrid', PEOPLE]].forEach(([s, data]) =>
  data.forEach(d => {
    const c = el('div', 'card reveal');
    c.append(el('h3', '', d.h), el('p', 'muted', d.t));
    $(s).append(c);
  }));
AWARDS.forEach(a => {
  const r = el('tr');
  r.append(el('td', '', a.y));
  const th = el('th', '', a.n);
  th.scope = 'row';
  th.append(el('span', '', a.o));
  r.append(th, el('td', '', a.w));
  $('#awardsBody').append(r);
});

const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .12 });
document.querySelectorAll('.reveal').forEach(n => io.observe(n));
