'use strict';

const KEY = 'mbaPrep.v1';
const THEME_KEY = 'mbaPrep.theme';

const CAT_CLASS = {
  Study: 'cat-study',
  Coding: 'cat-coding',
  YouTube: 'cat-youtube',
  Exercise: 'cat-exercise',
  'Morning task': 'cat-morning-task',
  Review: 'cat-review'
};

const ALL_TYPES = ['Study', 'Coding', 'YouTube', 'Exercise', 'Morning task', 'Review', 'Personal', 'Break', 'Flexible', 'Sleep'];

const b = (from, to, type, text) => ({ from, to, type, text });

const DEFAULTS = {
  weekday: [
    b('06:30', '07:00', 'Personal', 'Wake up, freshen up and bath'),
    b('07:00', '08:30', 'Morning task', 'Daily task'),
    b('08:30', '09:15', 'Personal', 'Breakfast'),
    b('09:15', '10:45', 'Study', 'Quant 60 min + reading and vocabulary 30 min'),
    b('10:45', '11:00', 'Break', 'Walk'),
    b('11:00', '12:00', 'Study', '{reasoning} 45 min + news 15 min'),
    b('12:00', '13:00', 'Coding', 'Hardest coding task'),
    b('13:00', '14:00', 'Personal', 'Lunch and rest'),
    b('14:00', '17:00', 'Coding', 'Projects and work'),
    b('17:00', '17:15', 'Break', 'Snack'),
    b('17:15', '18:45', 'YouTube', '{youtube}'),
    b('19:00', '20:00', 'Exercise', 'Workout'),
    b('20:00', '21:00', 'Personal', 'Dinner and family'),
    b('21:00', '22:00', 'Flexible', 'Unfinished work or free time'),
    b('22:00', '22:20', 'Review', 'Mistake notebook'),
    b('22:20', '23:00', 'Personal', 'Screens off'),
    b('23:00', '06:30', 'Sleep', '7.5 hours')
  ],
  saturday: [
    b('07:00', '08:30', 'Morning task', 'Daily task'),
    b('09:30', '11:30', 'Study', 'Revision, mistakes and one essay'),
    b('11:45', '13:00', 'Coding', 'Side project'),
    b('14:00', '17:00', 'YouTube', 'Batch edit and schedule both channels'),
    b('19:00', '20:00', 'Exercise', 'Workout'),
    b('23:00', '06:30', 'Sleep', '7.5 hours')
  ],
  sunday: [
    b('07:00', '08:30', 'Morning task', 'Daily task'),
    b('09:30', '12:00', 'Study', 'Timed test (sectional or full mock)'),
    b('14:00', '15:30', 'Study', 'Review the test'),
    b('15:30', '23:00', 'Personal', 'Rest'),
    b('23:00', '06:30', 'Sleep', '7.5 hours')
  ]
};

const PLAN = [
  'Basics: percentages, ratio, arrangements, reading',
  'Basics: profit and loss, mixtures, tables',
  'Basics: time and work, speed, charts',
  'Basics: algebra, logs, sets',
  'Basics: series, probability, syllogisms',
  'Geometry and trigonometry',
  'Finish topics; first sectional tests',
  'Sectional tests and weak areas',
  'Harder quant sets',
  'Harder reasoning and data sets',
  'Speed drills; full mock',
  'Weak areas; model paper again',
  'Harder mixed practice; full mock',
  'Full mock + review',
  'Full mock + essay',
  'Full mock + group discussion practice',
  'Light revision + interview practice'
];

const PHASES = [
  { title: 'Phase 1 · Foundation & Core Concepts', from: 0, to: 5 },
  { title: 'Phase 2 · Sectionals & Depth', from: 6, to: 9 },
  { title: 'Phase 3 · Speed & Full Mocks', from: 10, to: 12 },
  { title: 'Phase 4 · Peak Revision & Interviews', from: 13, to: 16 }
];

const YT = [
  '',
  'Channel 1: script and generate',
  'Channel 2: script and generate',
  'Edit both channels',
  'Channel 1: script and generate',
  'Channel 2: script and generate',
  ''
];

const ICONS = {
  today: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="17" rx="3"/><path d="M8 2v4M16 2v4M3 10h18"/><path d="m9 15 2 2 4-4"/></svg>',
  week: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 10h18M8 10v10M16 10v10"/></svg>',
  plan: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6h11M9 12h11M9 18h11"/><path d="m4 6 1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2"/></svg>',
  settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.77 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
  chevronLeft: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>',
  chevronRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',
  chevronDown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
  chevronUp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m18 15-6-6-6 6"/></svg>',
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2m-7.07-17.07 1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2m-17.07 7.07 1.41-1.41m11.32-11.32 1.41-1.41"/></svg>',
  moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
  note: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>',
  download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>',
  upload: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/></svg>',
  rotate: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
  bed: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 17v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5M2 17h20M2 19v-2M22 19v-2M6 10V8a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2"/></svg>'
};

Object.keys(DEFAULTS).forEach(k => DEFAULTS[k].forEach((x, i) => { x.id = `${k}-${i}`; }));

// Weekend wake-up and breakfast blocks carry their own ids so the older ids above stay the same
const ROUTINE_REV = 2;
for (const k of ['saturday', 'sunday']) {
  DEFAULTS[k].splice(1, 0, { ...b('08:30', '09:15', 'Personal', 'Breakfast'), id: `${k}-breakfast` });
  DEFAULTS[k].unshift({ ...b('06:30', '07:00', 'Personal', 'Wake up, freshen up and bath'), id: `${k}-wake` });
}

// Moves a saved routine to the new morning order, leaving blocks the user has edited alone
function updateMorning(list, k) {
  const is = (x, from, to, text) => x.from === from && x.to === to && x.text === text;
  list.forEach(x => {
    if (is(x, '06:30', '07:00', 'Wake up and freshen up')) x.text = 'Wake up, freshen up and bath';
    if (is(x, '08:30', '09:15', 'Bath and breakfast')) x.text = 'Breakfast';
  });
  if (k === 'weekday') return;
  const task = list.findIndex(x => is(x, '07:00', '08:30', 'Daily task'));
  if (task !== 0) return;
  for (const x of DEFAULTS[k].filter(d => d.id === `${k}-wake` || d.id === `${k}-breakfast`)) {
    if (list.some(y => y.id === x.id || y.from === x.from)) continue;
    list.splice(x.id.endsWith('wake') ? 0 : list.findIndex(y => y.from === '07:00') + 1, 0, structuredClone(x));
  }
}

// Only these count towards progress, so meals, breaks and sleep do not inflate it
const TRACKED = ['Study', 'Coding', 'YouTube', 'Exercise'];
const tracked = list => list.filter(x => TRACKED.includes(x.type));

const DAY_STARTS_AT = 4; // a day runs 04:00 to 04:00, so late-night blocks stay on the right date
const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const isObj = v => !!v && typeof v === 'object' && !Array.isArray(v);
const isTime = v => typeof v === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(v);
const isDate = v => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v));
const isBlock = x => isObj(x) && isTime(x.from) && isTime(x.to) && typeof x.type === 'string' && typeof x.text === 'string';
const isBlockList = v => Array.isArray(v) && v.every(isBlock);
const isDayEntry = d => isObj(d) && (d.done === undefined || isObj(d.done)) &&
  (d.note === undefined || typeof d.note === 'string') && (d.blocks === undefined || isBlockList(d.blocks));

function isValidBackup(d) {
  return isObj(d) && isObj(d.schedule) && Object.keys(DEFAULTS).every(k => isBlockList(d.schedule[k])) &&
    isObj(d.days) && Object.entries(d.days).every(([k, v]) => isDate(k) && isDayEntry(v)) &&
    (d.plan === undefined || isObj(d.plan)) && (d.start === undefined || isDate(d.start)) &&
    (d.target === undefined || Number.isFinite(d.target));
}

function withIds(list) {
  const seen = new Set();
  list.forEach(x => {
    if (!x.id || seen.has(x.id)) x.id = newId();
    seen.add(x.id);
  });
  return list;
}

// Upgrades older data (ticks keyed by "start|type") and drops anything unreadable.
function migrate(raw) {
  const data = fresh();
  if (isDate(raw.start)) data.start = raw.start;
  if (Number.isFinite(raw.target)) data.target = raw.target;
  if (isObj(raw.plan)) data.plan = raw.plan;
  for (const k of Object.keys(DEFAULTS)) {
    const list = raw.schedule && raw.schedule[k];
    if (Array.isArray(list)) data.schedule[k] = withIds(list.filter(isBlock));
  }
  for (const [s, entry] of Object.entries(isObj(raw.days) ? raw.days : {})) {
    if (!isDate(s) || !isObj(entry)) continue;
    const d = { ...entry, done: isObj(entry.done) ? { ...entry.done } : {} };
    if (typeof d.note !== 'string') delete d.note;
    if (isBlockList(d.blocks)) {
      withIds(d.blocks);
    } else {
      delete d.blocks;
      if (Object.values(d.done).some(Boolean)) {
        d.blocks = structuredClone(data.schedule[kind(s)]);
        const done = {};
        d.blocks.forEach(x => { if (d.done[x.id] || d.done[x.from + '|' + x.type]) done[x.id] = true; });
        d.done = done;
      }
    }
    data.days[s] = d;
  }
  if (raw.rev !== ROUTINE_REV) {
    Object.keys(DEFAULTS).forEach(k => updateMorning(data.schedule[k], k));
    for (const [s, d] of Object.entries(data.days)) {
      if (s >= todayKey() && d.blocks) updateMorning(d.blocks, kind(s));
    }
  }
  return data;
}

const fresh = () => ({
  rev: ROUTINE_REV,
  start: '2027-01-04',
  target: 18.5,
  schedule: structuredClone(DEFAULTS),
  days: {},
  plan: {}
});

let S = load();
let tab = 'today';
let picked = todayKey();
let lastToday = picked;
let editing = 'weekday';
let openBlockIndex = null;
let todayFilter = 'all';
let toastTimer = null;

function load() {
  let text = null;
  try {
    text = localStorage.getItem(KEY);
    const raw = JSON.parse(text);
    if (!isObj(raw)) return fresh();
    // keep a copy of unreadable data before repairing it
    if (!isValidBackup(raw)) localStorage.setItem(KEY + '.damaged', text);
    return migrate(raw);
  } catch (e) {
    try { if (text) localStorage.setItem(KEY + '.damaged', text); } catch (err) {}
    return fresh();
  }
}

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(S));
  } catch (e) {
    alert('Could not save on this device. Export a backup from Settings.');
  }
}

// A routine edit applies to today and later. Earlier days keep the blocks they were logged with.
function saveRoutine() {
  const t = todayKey();
  for (const [s, d] of Object.entries(S.days)) {
    if (s >= t && d.blocks) d.blocks = structuredClone(S.schedule[kind(s)]);
  }
  save();
}

function todayKey() {
  return iso(new Date(Date.now() - DAY_STARTS_AT * 3600000));
}

// Only today and yesterday can be changed
function canEdit(s) {
  const t = todayKey();
  return s === t || s === add(t, -1);
}

function blocksFor(s) {
  return (S.days[s] && S.days[s].blocks) || S.schedule[kind(s)];
}

function setDone(s, x, value) {
  if (!canEdit(s)) return;
  const d = edit(s);
  if (!d.blocks) d.blocks = structuredClone(S.schedule[kind(s)]);
  d.done[x.id] = value;
  save();
  if (navigator.vibrate) navigator.vibrate(12);
}

function getThemePref() {
  try {
    const t = localStorage.getItem(THEME_KEY);
    return t === 'light' || t === 'dark' ? t : 'system';
  } catch (e) {
    return 'system';
  }
}

function isEffectiveDark() {
  const pref = getThemePref();
  if (pref === 'dark') return true;
  if (pref === 'light') return false;
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function setThemePref(pref) {
  try {
    if (pref === 'system') localStorage.removeItem(THEME_KEY);
    else localStorage.setItem(THEME_KEY, pref);
  } catch (e) {}
  if (pref === 'light' || pref === 'dark') {
    document.documentElement.setAttribute('data-theme', pref);
  } else {
    document.documentElement.removeAttribute('data-theme');
  }
  updateThemeChrome();
}

function updateThemeChrome() {
  const dark = isEffectiveDark();
  const iconName = dark ? 'sun' : 'moon';
  const label = dark ? 'Switch to light theme' : 'Switch to dark theme';
  for (const id of ['sidebar-theme-btn', 'topbar-theme-btn']) {
    const btn = document.getElementById(id);
    if (!btn) continue;
    btn.replaceChildren(iconSpan(iconName));
    btn.setAttribute('aria-label', label);
    btn.setAttribute('title', label);
  }
  const pref = getThemePref();
  document.querySelectorAll('meta[name="theme-color"]').forEach(m => {
    const metaDark = pref === 'system' ? (m.getAttribute('media') || '').includes('dark') : dark;
    m.content = metaDark ? '#000000' : '#f2f2f7';
  });
}

function showToast(msg) {
  const node = document.getElementById('toast');
  if (!node) return;
  node.textContent = msg;
  node.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => node.classList.remove('show'), 2200);
}

// Date & math helpers
function iso(d) {
  return new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}
function date(s) {
  return new Date(s + 'T12:00:00');
}
function add(s, n) {
  const d = date(s);
  d.setDate(d.getDate() + n);
  return iso(d);
}
function weekNo(s) {
  return Math.floor(Math.round((date(s) - date(S.start)) / 864e5) / 7);
}
function kind(s) {
  const d = date(s).getDay();
  return d === 0 ? 'sunday' : d === 6 ? 'saturday' : 'weekday';
}
const mins = t => {
  const [h, m] = t.split(':').map(Number);
  return h * 60 + m;
};
const length = x => ((mins(x.to) - mins(x.from) + 1440) % 1440) / 60;
const day = s => S.days[s] || { done: {} };
function edit(s) {
  if (!S.days[s]) S.days[s] = { done: {} };
  if (!S.days[s].done) S.days[s].done = {};
  return S.days[s];
}
function hours(s, type) {
  return blocksFor(s)
    .filter(x => x.type === type && day(s).done[x.id])
    .reduce((n, x) => n + length(x), 0);
}
function formatHrs(h) {
  return `${Math.round(h * 100) / 100}h`;
}
function formatDur(h) {
  const totalMin = Math.round(h * 60);
  if (totalMin < 60) return `${totalMin}m`;
  const hrs = Math.floor(totalMin / 60);
  const rem = totalMin % 60;
  return rem ? `${hrs}h ${rem}m` : `${hrs}h`;
}
function formatLongDate(s) {
  return date(s).toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' });
}
function formatShortDate(s) {
  return date(s).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}
function formatWeekdayShort(s) {
  return date(s).toLocaleDateString(undefined, { weekday: 'short' });
}
function capitalize(s) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
function resolveText(x, wd) {
  return x.text
    .replace('{youtube}', YT[wd] || 'YouTube session')
    .replace('{reasoning}', [2, 4].includes(wd) ? 'Data interpretation' : 'Logical reasoning');
}

// DOM helpers
function el(tag, props = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k === 'dataset' && v && typeof v === 'object') {
      Object.assign(e.dataset, v);
    } else if (k === 'style' && v && typeof v === 'object') {
      Object.assign(e.style, v);
    } else if (k in e) {
      e[k] = v;
    } else {
      e.setAttribute(k, v);
    }
  }
  e.append(...kids.filter(k => k !== null && k !== undefined && k !== false));
  return e;
}

function iconSpan(name, cls = 'icon') {
  const span = el('span', { className: cls });
  span.setAttribute('aria-hidden', 'true');
  span.innerHTML = ICONS[name] || '';
  return span;
}

function catClass(type) {
  return CAT_CLASS[type] || 'cat-neutral';
}

function makeCheckbox(checked, onChange, ariaLabel) {
  const input = el('input', {
    type: 'checkbox',
    className: 'check-input',
    checked: !!checked,
    onchange: onChange
  });
  if (ariaLabel) input.setAttribute('aria-label', ariaLabel);
  const box = el('span', { className: 'check-box' });
  box.setAttribute('aria-hidden', 'true');
  box.innerHTML = ICONS.check;
  return [input, box];
}

function progressBar(value, max, complete = false) {
  const pct = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;
  const fill = el('div', {
    className: 'progress-fill' + (complete ? ' done' : ''),
    style: { width: `${pct}%` }
  });
  return el('div', {
    className: 'progress-track',
    role: 'progressbar',
    'aria-valuenow': String(pct),
    'aria-valuemin': '0',
    'aria-valuemax': '100'
  }, fill);
}

function hydrateStaticIcons() {
  document.querySelectorAll('[data-icon]').forEach(node => {
    const name = node.dataset.icon;
    node.innerHTML = ICONS[name] || '';
    node.setAttribute('aria-hidden', 'true');
  });
  updateThemeChrome();
}

function updateSidebarStats() {
  const box = document.getElementById('sidebar-stats');
  if (!box) return;
  const todayIso = todayKey();
  const list = tracked(blocksFor(todayIso));
  const doneCount = list.filter(x => day(todayIso).done[x.id]).length;
  const w = weekNo(todayIso);
  const first = add(S.start, w * 7);
  const wkDays = [...Array(7)].map((_, i) => add(first, i));
  const wkStudy = wkDays.reduce((n, s) => n + hours(s, 'Study'), 0);

  box.replaceChildren(
    el('div', { className: 'side-stat-row' },
      el('div', { className: 'side-stat-top' },
        el('span', {}, 'Today'),
        el('strong', {}, `${doneCount}/${list.length} blocks`)
      ),
      progressBar(doneCount, list.length || 1, list.length > 0 && doneCount === list.length)
    ),
    el('div', { className: 'side-stat-row' },
      el('div', { className: 'side-stat-top' },
        el('span', {}, 'This week'),
        el('strong', {}, `${formatHrs(wkStudy)} / ${formatHrs(S.target)}`)
      ),
      progressBar(wkStudy, S.target || 1, S.target > 0 && wkStudy >= S.target)
    )
  );
}

function weekSubtext(w) {
  if (w < 0) return `Plan starts ${formatShortDate(S.start)}, ${date(S.start).getFullYear()}`;
  if (w < PLAN.length) return `Week ${w + 1} of ${PLAN.length} · ${PLAN[w]}`;
  return '17-week plan complete';
}

// Position of a time within a day that starts at DAY_STARTS_AT
const dayOrder = m => (m - DAY_STARTS_AT * 60 + 1440) % 1440;

function isLive(x, m) {
  const a = mins(x.from);
  const z = mins(x.to);
  return a < z ? m >= a && m < z : a > z && (m >= a || m < z);
}

// Current block (or the next one) shown at the top of today
function nowCard(s, list) {
  const now = new Date();
  const m = now.getHours() * 60 + now.getMinutes();
  const wd = date(s).getDay();
  const current = list.find(x => isLive(x, m));
  const next = list
    .filter(x => x !== current && dayOrder(mins(x.from)) > dayOrder(m))
    .sort((p, q) => dayOrder(mins(p.from)) - dayOrder(mins(q.from)))[0];
  const x = current || next;
  if (!x) return null;
  const done = !!day(s).done[x.id];
  const left = current ? (mins(x.to) - m + 1440) % 1440 : 0;
  const elapsed = current ? (m - mins(x.from) + 1440) % 1440 : 0;

  return el('section', { className: `now-card ${catClass(x.type)}` },
    el('div', { className: 'now-top' },
      el('span', { className: 'now-label' }, current ? `Now · ${x.type}` : `Up next · ${x.type}`),
      el('span', { className: 'now-left' }, current ? `${formatDur(left / 60)} left` : `at ${x.from}`)
    ),
    el('div', { className: 'now-title' }, resolveText(x, wd)),
    el('div', { className: 'now-time' }, `${x.from} – ${x.to}`),
    current ? progressBar(elapsed, elapsed + left) : null,
    el('div', { className: 'now-actions' },
      el('button', {
        type: 'button',
        className: 'now-btn' + (done ? ' is-done' : ''),
        textContent: done ? '✓ Done · Undo' : 'Done',
        onclick: () => { setDone(s, x, !done); render(); }
      }),
      current && next ? el('span', { className: 'now-next' }, `Next ${next.from} · ${next.type}`) : null
    )
  );
}

// TODAY VIEW
function today(v) {
  const s = picked;
  const todayIso = todayKey();
  const isToday = s === todayIso;
  const d = day(s);
  const now = new Date();
  const nowMins = now.getHours() * 60 + now.getMinutes();
  const wd = date(s).getDay();
  const scheduleKind = kind(s);
  const list = blocksFor(s);
  const doneCount = list.filter(x => d.done[x.id]).length;
  const focus = tracked(list);
  const focusDone = focus.filter(x => d.done[x.id]).length;
  const pct = focus.length ? Math.round((focusDone / focus.length) * 100) : 0;
  const studyH = hours(s, 'Study');
  const codingH = hours(s, 'Coding');
  const ytH = hours(s, 'YouTube');
  const wk = weekNo(s);
  const locked = !canEdit(s);

  // Page header
  const kicker = el('div', { className: 'page-kicker' },
    el('span', { className: 'pill pill-neutral' }, capitalize(scheduleKind)),
    wk >= 0 && wk < PLAN.length
      ? el('span', { className: 'pill pill-accent' }, `Week ${wk + 1} of ${PLAN.length}`)
      : null,
    isToday ? el('span', { className: 'pill pill-success' }, 'Today') : null,
    locked ? el('span', { className: 'pill pill-neutral' }, 'View only') : null
  );

  const headActions = el('div', { className: 'week-controls' },
    !isToday ? el('button', {
      type: 'button',
      className: 'btn btn-sm btn-subtle',
      textContent: 'Today',
      onclick: () => { picked = todayIso; render(); }
    }) : null
  );

  v.append(
    el('div', { className: 'page-head' },
      kicker,
      el('div', { className: 'page-title-row' },
        el('h1', { className: 'page-title' }, formatLongDate(s)),
        headActions
      )
    )
  );

  const card = isToday ? nowCard(s, list) : null;
  if (card) v.append(card);

  // Summary sheet
  v.append(
    el('section', { className: 'sheet summary-sheet' },
      el('div', { className: 'summary-top' },
        el('span', { className: 'summary-headline' }, `${focusDone} of ${focus.length} focus blocks done`),
        el('span', { className: 'summary-pct' }, `${pct}%`)
      ),
      progressBar(focusDone, focus.length || 1, focus.length > 0 && focusDone === focus.length),
      el('div', { className: 'summary-metrics four' },
        el('div', { className: 'metric' },
          el('span', { className: 'metric-label' }, 'Study'),
          el('span', { className: 'metric-value' }, formatHrs(studyH))
        ),
        el('div', { className: 'metric' },
          el('span', { className: 'metric-label' }, 'Coding'),
          el('span', { className: 'metric-value' }, formatHrs(codingH))
        ),
        el('div', { className: 'metric' },
          el('span', { className: 'metric-label' }, 'YouTube'),
          el('span', { className: 'metric-value' }, formatHrs(ytH))
        ),
        el('div', { className: 'metric' },
          el('span', { className: 'metric-label' }, 'Remaining'),
          el('span', { className: 'metric-value' }, `${focus.length - focusDone}`)
        )
      )
    )
  );

  // Filter toolbar
  const filters = [
    ['all', `All (${list.length})`],
    ['todo', `Left (${list.length - doneCount})`],
    ['done', `Done (${doneCount})`]
  ];
  const seg = el('div', { className: 'segmented', role: 'tablist', 'aria-label': 'Filter blocks' },
    ...filters.map(([key, label]) => el('button', {
      type: 'button',
      role: 'tab',
      className: 'seg-btn' + (todayFilter === key ? ' on' : ''),
      'aria-selected': String(todayFilter === key),
      textContent: label,
      onclick: () => { todayFilter = key; render(); }
    }))
  );

  v.append(
    el('div', { className: 'list-toolbar' },
      el('h2', { className: 'section-heading' }, 'Daily Schedule'),
      seg
    )
  );

  // Checklist sheet
  const filtered = list.filter(x => {
    const done = !!d.done[x.id];
    if (todayFilter === 'todo') return !done;
    if (todayFilter === 'done') return done;
    return true;
  });

  const ul = el('div', { className: 'checklist', role: 'list' });
  if (!filtered.length) {
    ul.append(el('div', { className: 'empty-state' },
      todayFilter === 'todo'
        ? 'All blocks completed for this day. Nice work!'
        : todayFilter === 'done'
          ? 'No completed blocks yet. Check off your first task above.'
          : 'No routine blocks configured yet. Add blocks in Settings.'
    ));
  } else {
    for (const x of filtered) {
      const a = mins(x.from);
      const z = mins(x.to);
      const spansMidnight = a >= z;
      const live = isToday && (spansMidnight ? (nowMins >= a || nowMins < z) : (nowMins >= a && nowMins < z));
      let leftMin = 0;
      if (live) {
        leftMin = spansMidnight
          ? (nowMins >= a ? (1440 - nowMins + z) : (z - nowMins))
          : (z - nowMins);
      }
      const checked = !!d.done[x.id];
      const text = resolveText(x, wd);
      const cc = catClass(x.type);

      const [chkInput, chkBox] = makeCheckbox(checked, e => {
        setDone(s, x, e.target.checked);
        render();
      }, `Mark ${x.type} (${x.from}–${x.to}) complete`);
      chkInput.disabled = locked;

      const row = el('label', {
        className: 'block-row' + (live ? ' is-live' : '') + (checked ? ' is-done' : '') + (locked ? ' is-locked' : ''),
        role: 'listitem'
      },
        chkInput,
        chkBox,
        el('div', { className: 'block-body' },
          el('div', { className: 'block-meta' },
            el('span', { className: 'block-time' }, `${x.from} – ${x.to}`),
            el('span', { className: `pill cat-pill ${cc}` },
              el('span', { className: 'tag-dot' }),
              x.type
            ),
            live ? el('span', { className: 'pill pill-live' }, 'Now') : null
          ),
          el('div', { className: 'block-title' }, text)
        ),
        el('div', { className: 'block-side' },
          el('span', { className: 'block-dur' }, formatDur(length(x))),
          live && leftMin > 0 ? el('span', { className: 'block-left' }, `${formatDur(leftMin / 60)} left`) : null
        )
      );
      ul.append(row);
    }
  }

  v.append(el('section', { className: 'sheet' }, ul));

  // Samsung Notes–style Daily Note Sheet
  const saveBadge = el('span', { className: 'save-badge', id: 'note-save-badge' },
    locked ? 'View only' : (d.note || d.sleep) ? 'Saved locally' : 'Auto-saves as you type'
  );
  if (d.note || d.sleep) saveBadge.classList.add('saved');

  const sleepVal = d.sleep ?? '';
  const sleepInput = el('input', {
    type: 'number',
    id: 'sleep-input',
    min: 0,
    max: 14,
    step: 0.5,
    value: sleepVal,
    placeholder: '7.5',
    'aria-label': 'Hours slept last night',
    disabled: locked,
    oninput: e => {
      if (!canEdit(s)) return;
      const n = parseFloat(e.target.value);
      if (e.target.value === '' || (n >= 0 && n <= 14)) {
        edit(s).sleep = e.target.value;
        save();
        markNoteSaved();
      }
    },
    onchange: e => {
      if (!canEdit(s)) return;
      const n = parseFloat(e.target.value);
      e.target.value = Number.isFinite(n) ? String(Math.max(0, Math.min(14, n))) : '';
      edit(s).sleep = e.target.value;
      save();
      markNoteSaved();
    }
  });

  const stepSleep = delta => {
    if (!canEdit(s)) return;
    const curr = parseFloat(sleepInput.value);
    const next = Math.max(0, Math.min(14, (Number.isFinite(curr) ? curr : 7.5) + delta));
    sleepInput.value = String(next);
    edit(s).sleep = sleepInput.value;
    save();
    markNoteSaved();
  };

  const wordCount = el('span', { id: 'note-word-count' }, countWordsLabel(d.note || ''));

  const noteArea = el('textarea', {
    id: 'daily-note',
    className: 'note-textarea',
    rows: 5,
    value: d.note || '',
    placeholder: locked ? 'No notes for this day.' : 'Write key takeaways, mock mistakes, weak topics, or tomorrow’s focus…',
    'aria-label': 'Notes and mistakes',
    readOnly: locked,
    oninput: e => {
      if (!canEdit(s)) return;
      const val = e.target.value;
      edit(s).note = val;
      wordCount.textContent = countWordsLabel(val);
      save();
      markNoteSaved();
    }
  });

  const markNoteSaved = () => {
    saveBadge.textContent = 'Saved';
    saveBadge.classList.add('saved');
  };

  v.append(
    el('section', { className: 'sheet section' },
      el('div', { className: 'note-sheet-head' },
        el('div', { className: 'note-title-wrap' },
          iconSpan('note'),
          el('span', {}, 'Notes & Mistake Log')
        ),
        saveBadge
      ),
      el('div', { className: 'sleep-row' },
        el('div', { className: 'sleep-label' },
          iconSpan('bed'),
          el('span', {}, 'Hours slept last night')
        ),
        el('div', { className: 'number-stepper' },
          el('button', {
            type: 'button',
            textContent: '−',
            'aria-label': 'Decrease sleep by half an hour',
            disabled: locked,
            onclick: () => stepSleep(-0.5)
          }),
          sleepInput,
          el('button', {
            type: 'button',
            textContent: '+',
            'aria-label': 'Increase sleep by half an hour',
            disabled: locked,
            onclick: () => stepSleep(0.5)
          })
        )
      ),
      el('div', { className: 'note-pad' }, noteArea),
      el('div', { className: 'note-footer' },
        el('span', {}, 'Stored privately in this browser'),
        wordCount
      )
    )
  );
}

function countWordsLabel(text) {
  const trimmed = text.trim();
  if (!trimmed) return '0 words';
  const words = trimmed.split(/\s+/).length;
  return `${words} ${words === 1 ? 'word' : 'words'}`;
}

// WEEK VIEW
function week(v) {
  const w = weekNo(picked);
  const currentW = weekNo(todayKey());
  const first = add(S.start, w * 7);
  const last = add(first, 6);
  const days = [...Array(7)].map((_, i) => add(first, i));
  const todayIso = todayKey();

  const sum = type => days.reduce((n, s) => n + hours(s, type), 0);
  const studyTotal = sum('Study');
  const codingTotal = sum('Coding');
  const ytTotal = sum('YouTube');
  const workouts = days.filter(s => hours(s, 'Exercise') > 0).length;
  const sl = days.map(s => parseFloat(day(s).sleep)).filter(Number.isFinite);
  const avgSleep = sl.length ? (sl.reduce((a, c) => a + c, 0) / sl.length).toFixed(1) : '–';
  const pct = S.target > 0 ? Math.min(100, Math.round((studyTotal / S.target) * 100)) : 0;

  const moveBtn = (dir, label) => el('button', {
    type: 'button',
    className: 'icon-btn',
    title: label,
    'aria-label': label,
    onclick: () => { picked = add(picked, 7 * dir); render(); }
  }, iconSpan(dir < 0 ? 'chevronLeft' : 'chevronRight'));

  v.append(
    el('div', { className: 'page-head' },
      el('div', { className: 'page-kicker' },
        w >= 0 && w < PLAN.length
          ? el('span', { className: 'pill pill-accent' }, `Week ${w + 1} of ${PLAN.length}`)
          : el('span', { className: 'pill pill-neutral' }, w < 0 ? 'Before plan start' : 'After plan'),
        w === currentW ? el('span', { className: 'pill pill-success' }, 'This week') : null
      ),
      el('div', { className: 'page-title-row' },
        el('h1', { className: 'page-title' }, `${formatShortDate(first)} – ${formatShortDate(last)}`),
        el('div', { className: 'week-controls' },
          w !== currentW ? el('button', {
            type: 'button',
            className: 'btn btn-sm btn-subtle',
            textContent: 'This week',
            onclick: () => { picked = todayIso; render(); }
          }) : null,
          el('div', { className: 'date-stepper' },
            moveBtn(-1, 'Previous week'),
            el('span', { className: 'date-input', style: { cursor: 'default' } }, `${date(first).getFullYear()}`),
            moveBtn(1, 'Next week')
          )
        )
      ),
      w >= 0 && w < PLAN.length
        ? el('p', { className: 'page-desc' }, PLAN[w])
        : null
    )
  );

  // Weekly progress + mini stacked bar chart
  const maxDayHours = Math.max(4, ...days.map(s => hours(s, 'Study') + hours(s, 'Coding')));
  const chart = el('div', { className: 'mini-chart', role: 'img', 'aria-label': 'Daily study and coding hours for the week' },
    ...days.map(s => {
      const sh = hours(s, 'Study');
      const ch = hours(s, 'Coding');
      const tot = sh + ch;
      const shPct = Math.round((sh / maxDayHours) * 100);
      const chPct = Math.round((ch / maxDayHours) * 100);
      return el('div', {
        className: 'chart-col' + (s === todayIso ? ' is-today' : ''),
        title: `${formatShortDate(s)}: Study ${formatHrs(sh)}, Coding ${formatHrs(ch)}`,
        onclick: () => { picked = s; tab = 'today'; render(); window.scrollTo(0, 0); }
      },
        el('span', { className: 'chart-val' }, tot > 0 ? formatHrs(tot) : '·'),
        el('div', { className: 'chart-bar-wrap' },
          ch > 0 ? el('div', { className: 'chart-seg-coding', style: { height: `${chPct}%` } }) : null,
          sh > 0 ? el('div', { className: 'chart-seg-study', style: { height: `${shPct}%` } }) : null
        ),
        el('span', { className: 'chart-day' }, formatWeekdayShort(s).slice(0, 3))
      );
    })
  );

  v.append(
    el('section', { className: 'sheet' },
      el('div', { className: 'summary-sheet', style: { marginBottom: '0' } },
        el('div', { className: 'summary-top' },
          el('span', { className: 'summary-headline' }, `Study ${formatHrs(studyTotal)} of ${formatHrs(S.target)} target`),
          el('span', { className: 'summary-pct' }, `${pct}%`)
        ),
        progressBar(studyTotal, S.target || 1, S.target > 0 && studyTotal >= S.target),
        el('div', { className: 'summary-metrics' },
          el('div', { className: 'metric' },
            el('span', { className: 'metric-label' }, 'Coding'),
            el('span', { className: 'metric-value' }, formatHrs(codingTotal))
          ),
          el('div', { className: 'metric' },
            el('span', { className: 'metric-label' }, 'YouTube'),
            el('span', { className: 'metric-value' }, formatHrs(ytTotal))
          ),
          el('div', { className: 'metric' },
            el('span', { className: 'metric-label' }, 'Workouts'),
            el('span', { className: 'metric-value' }, `${workouts}`)
          ),
          el('div', { className: 'metric' },
            el('span', { className: 'metric-label' }, 'Avg sleep'),
            el('span', { className: 'metric-value' }, avgSleep === '–' ? '–' : `${avgSleep}h`)
          )
        )
      ),
      chart,
      el('div', { className: 'chart-legend' },
        el('span', { className: 'legend-item' },
          el('span', { className: 'legend-swatch', style: { background: 'var(--tag-study-dot)' } }),
          'Study'
        ),
        el('span', { className: 'legend-item' },
          el('span', { className: 'legend-swatch', style: { background: 'var(--tag-coding-dot)' } }),
          'Coding'
        )
      )
    )
  );

  // Day breakdown list
  v.append(
    el('div', { className: 'list-toolbar section' },
      el('h2', { className: 'section-heading' }, 'Daily Breakdown')
    )
  );

  const dayList = el('section', { className: 'sheet' },
    ...days.map(s => {
      const list = tracked(blocksFor(s));
      const doneCount = list.filter(x => day(s).done[x.id]).length;
      const pctDay = list.length ? Math.round((doneCount / list.length) * 100) : 0;
      const dSleep = day(s).sleep;
      const hasNote = !!(day(s).note && day(s).note.trim());
      const parts = [
        `Study ${formatHrs(hours(s, 'Study'))}`,
        `Coding ${formatHrs(hours(s, 'Coding'))}`,
        `${doneCount}/${list.length} done`
      ];
      if (dSleep) parts.push(`${dSleep}h sleep`);
      if (hasNote) parts.push('Note');

      return el('button', {
        type: 'button',
        className: 'day-row' + (s === todayIso ? ' is-today' : ''),
        onclick: () => { picked = s; tab = 'today'; render(); window.scrollTo(0, 0); }
      },
        el('div', { className: 'day-date-badge' },
          el('span', { className: 'day-wd' }, formatWeekdayShort(s).slice(0, 3)),
          el('span', { className: 'day-num' }, String(date(s).getDate()))
        ),
        el('div', { className: 'day-info' },
          el('div', { className: 'day-line-top' },
            el('span', { className: 'day-title' }, formatLongDate(s)),
            s === todayIso ? el('span', { className: 'pill pill-accent' }, 'Today') : null
          ),
          el('div', { className: 'day-meta' }, parts.join(' · '))
        ),
        el('div', { className: 'day-right' },
          el('div', { className: 'mini-progress' },
            el('span', { style: { width: `${pctDay}%` } })
          ),
          iconSpan('chevronRight')
        )
      );
    })
  );

  v.append(dayList);
}

// PLAN VIEW
function plan(v) {
  const done = PLAN.filter((_, i) => S.plan[i]).length;
  const pct = Math.round((done / PLAN.length) * 100);
  const currentW = weekNo(todayKey());

  v.append(
    el('div', { className: 'page-head' },
      el('div', { className: 'page-kicker' },
        el('span', { className: 'pill pill-neutral' }, `Starts ${formatShortDate(S.start)}, ${date(S.start).getFullYear()}`),
        currentW >= 0 && currentW < PLAN.length
          ? el('span', { className: 'pill pill-accent' }, `Now on Week ${currentW + 1}`)
          : null
      ),
      el('div', { className: 'page-title-row' },
        el('h1', { className: 'page-title' }, '17-Week Plan'),
        currentW >= 0 && currentW < PLAN.length
          ? el('button', {
              type: 'button',
              className: 'btn btn-sm btn-subtle',
              textContent: 'Open current week',
              onclick: () => { picked = todayKey(); tab = 'week'; render(); window.scrollTo(0, 0); }
            })
          : null
      ),
      el('p', { className: 'page-desc' }, 'Check off weekly milestones as you progress from fundamentals to full mocks and interviews.')
    )
  );

  v.append(
    el('section', { className: 'sheet summary-sheet' },
      el('div', { className: 'summary-top' },
        el('span', { className: 'summary-headline' }, `${done} of ${PLAN.length} weeks complete`),
        el('span', { className: 'summary-pct' }, `${pct}%`)
      ),
      progressBar(done, PLAN.length, done === PLAN.length)
    )
  );

  for (const phase of PHASES) {
    const idxs = [];
    for (let i = phase.from; i <= phase.to; i++) idxs.push(i);
    const phaseDone = idxs.filter(i => S.plan[i]).length;

    const sheet = el('section', { className: 'sheet' });
    for (const i of idxs) {
      const startDay = add(S.start, 7 * i);
      const endDay = add(startDay, 6);
      const isCurrent = currentW === i;
      const checked = !!S.plan[i];

      const [chkInput, chkBox] = makeCheckbox(checked, e => {
        S.plan[i] = e.target.checked;
        save();
        render();
      }, `Mark week ${i + 1} complete`);

      sheet.append(
        el('div', { className: 'plan-row' + (isCurrent ? ' is-current' : '') + (checked ? ' is-done' : '') },
          el('label', { className: 'plan-check-label' },
            chkInput,
            chkBox,
            el('div', { className: 'plan-body' },
              el('div', { className: 'plan-meta' },
                el('strong', {}, `Week ${i + 1}`),
                el('span', {}, `${formatShortDate(startDay)} – ${formatShortDate(endDay)}`),
                isCurrent ? el('span', { className: 'pill pill-live' }, 'Current') : null
              ),
              el('div', { className: 'plan-text' }, PLAN[i])
            )
          ),
          el('button', {
            type: 'button',
            className: 'icon-btn sm',
            title: `Open Week ${i + 1}`,
            'aria-label': `Open Week ${i + 1}`,
            onclick: () => { picked = startDay; tab = 'week'; render(); window.scrollTo(0, 0); }
          }, iconSpan('chevronRight'))
        )
      );
    }

    v.append(
      el('div', { className: 'phase-block' },
        el('div', { className: 'phase-head' },
          el('h2', { className: 'phase-title' }, phase.title),
          el('span', { className: 'phase-count' }, `${phaseDone}/${idxs.length} done`)
        ),
        sheet
      )
    );
  }
}

// SETTINGS VIEW
function settings(v) {
  const themePref = getThemePref();
  const loggedDays = Object.keys(S.days).filter(k => {
    const entry = S.days[k];
    if (!entry) return false;
    return (entry.note && entry.note.trim()) || entry.sleep || Object.values(entry.done || {}).some(Boolean);
  }).length;
  const noteCount = Object.values(S.days).filter(d => d && d.note && d.note.trim()).length;

  v.append(
    el('div', { className: 'page-head' },
      el('h1', { className: 'page-title' }, 'Settings'),
      el('p', { className: 'page-desc' }, 'Customize appearance, study targets, daily routines, and local backups.')
    )
  );

  // Appearance & Plan
  v.append(el('div', { className: 'list-toolbar' }, el('h2', { className: 'section-heading' }, 'Preferences')));

  const themeSeg = el('div', { className: 'segmented', role: 'group', 'aria-label': 'Theme preference' },
    ...[['system', 'System'], ['light', 'Light'], ['dark', 'Dark']].map(([val, label]) =>
      el('button', {
        type: 'button',
        className: 'seg-btn' + (themePref === val ? ' on' : ''),
        textContent: label,
        onclick: () => {
          setThemePref(val);
          render();
        }
      })
    )
  );

  v.append(
    el('section', { className: 'sheet' },
      el('div', { className: 'setting-row' },
        el('div', { className: 'setting-label' },
          el('span', { className: 'setting-title' }, 'Appearance'),
          el('span', { className: 'setting-desc' }, 'Follow your device or lock light/dark mode.')
        ),
        themeSeg
      ),
      el('div', { className: 'setting-row' },
        el('div', { className: 'setting-label' },
          el('label', { className: 'setting-title', htmlFor: 'plan-start-input' }, 'Plan start date'),
          el('span', { className: 'setting-desc' }, 'Used to compute week numbers for the 17-week plan.')
        ),
        el('input', {
          id: 'plan-start-input',
          type: 'date',
          className: 'field-input',
          value: S.start,
          onchange: e => {
            if (e.target.value) {
              S.start = e.target.value;
              save();
              updateHeader();
              showToast('Start date updated');
            }
          }
        })
      ),
      el('div', { className: 'setting-row' },
        el('div', { className: 'setting-label' },
          el('label', { className: 'setting-title', htmlFor: 'target-hours-input' }, 'Weekly study target'),
          el('span', { className: 'setting-desc' }, 'Target study hours per week shown on Week view.')
        ),
        el('input', {
          id: 'target-hours-input',
          type: 'number',
          min: 0,
          max: 120,
          step: 0.5,
          className: 'field-input compact',
          value: S.target,
          onchange: e => {
            S.target = Number(e.target.value) || 0;
            save();
            updateSidebarStats();
            showToast('Weekly target updated');
          }
        })
      )
    )
  );

  // Routine Editor
  v.append(el('div', { className: 'list-toolbar section' }, el('h2', { className: 'section-heading' }, 'Edit Routine')));

  const list = S.schedule[editing];
  const scheduledStudy = list.filter(x => x.type === 'Study').reduce((n, x) => n + length(x), 0);

  const routineSeg = el('div', { className: 'segmented', role: 'tablist', 'aria-label': 'Routine day type' },
    ...Object.keys(DEFAULTS).map(k => el('button', {
      type: 'button',
      role: 'tab',
      className: 'seg-btn' + (editing === k ? ' on' : ''),
      'aria-selected': String(editing === k),
      textContent: capitalize(k),
      onclick: () => { editing = k; openBlockIndex = null; render(); }
    }))
  );

  const summaryNode = el('span', { className: 'routine-summary' }, `${list.length} blocks · ${formatHrs(scheduledStudy)} study`);
  const refreshSummary = () => {
    const h = list.filter(x => x.type === 'Study').reduce((n, x) => n + length(x), 0);
    summaryNode.textContent = `${list.length} blocks · ${formatHrs(h)} study`;
  };

  const routineSheet = el('section', { className: 'sheet' },
    el('div', { className: 'routine-toolbar' },
      routineSeg,
      summaryNode
    )
  );

  list.forEach((x, i) => {
    const isOpen = openBlockIndex === i;
    const cc = catClass(x.type);
    const taskNode = el('span', { className: 'routine-task' }, x.text);
    const timeNode = el('span', { className: 'routine-time' }, `${x.from} – ${x.to}`);
    const tagNode = el('span', { className: `pill cat-pill ${cc}` }, el('span', { className: 'tag-dot' }), x.type);
    const durNode = el('span', {}, formatDur(length(x)));

    const head = el('div', { className: 'routine-head' },
      el('button', {
        type: 'button',
        className: 'routine-toggle',
        'aria-expanded': String(isOpen),
        onclick: () => {
          openBlockIndex = isOpen ? null : i;
          render();
        }
      },
        timeNode,
        el('div', { className: 'routine-copy' },
          taskNode,
          el('div', { className: 'routine-sub' }, tagNode, durNode)
        )
      ),
      el('div', { className: 'routine-actions' },
        el('button', {
          type: 'button',
          className: 'icon-btn sm',
          disabled: i === 0,
          title: 'Move up',
          'aria-label': 'Move block up',
          onclick: () => {
            if (i === 0) return;
            [list[i - 1], list[i]] = [list[i], list[i - 1]];
            if (openBlockIndex === i) openBlockIndex = i - 1;
            else if (openBlockIndex === i - 1) openBlockIndex = i;
            saveRoutine();
            render();
          }
        }, iconSpan('chevronUp')),
        el('button', {
          type: 'button',
          className: 'icon-btn sm',
          disabled: i === list.length - 1,
          title: 'Move down',
          'aria-label': 'Move block down',
          onclick: () => {
            if (i === list.length - 1) return;
            [list[i + 1], list[i]] = [list[i], list[i + 1]];
            if (openBlockIndex === i) openBlockIndex = i + 1;
            else if (openBlockIndex === i + 1) openBlockIndex = i;
            saveRoutine();
            render();
          }
        }, iconSpan('chevronDown')),
        el('button', {
          type: 'button',
          className: 'icon-btn sm',
          title: isOpen ? 'Collapse' : 'Edit block',
          'aria-label': isOpen ? 'Collapse block editor' : 'Edit block',
          onclick: () => {
            openBlockIndex = isOpen ? null : i;
            render();
          }
        }, iconSpan(isOpen ? 'chevronUp' : 'chevronDown'))
      )
    );

    const item = el('div', { className: 'routine-item' }, head);

    if (isOpen) {
      const fromInp = el('input', {
        type: 'time',
        className: 'field-input full',
        value: x.from,
        onchange: e => {
          if (e.target.value) {
            x.from = e.target.value;
            timeNode.textContent = `${x.from} – ${x.to}`;
            durNode.textContent = formatDur(length(x));
            saveRoutine();
            refreshSummary();
          }
        }
      });
      const toInp = el('input', {
        type: 'time',
        className: 'field-input full',
        value: x.to,
        onchange: e => {
          if (e.target.value) {
            x.to = e.target.value;
            timeNode.textContent = `${x.from} – ${x.to}`;
            durNode.textContent = formatDur(length(x));
            saveRoutine();
            refreshSummary();
          }
        }
      });
      const typeSel = el('select', {
        className: 'field-select full',
        onchange: e => {
          x.type = e.target.value;
          tagNode.className = `pill cat-pill ${catClass(x.type)}`;
          tagNode.replaceChildren(el('span', { className: 'tag-dot' }), x.type);
          saveRoutine();
          refreshSummary();
        }
      }, ...ALL_TYPES.map(k => el('option', { value: k, textContent: k, selected: k === x.type })));

      const taskInp = el('input', {
        type: 'text',
        className: 'field-input full',
        value: x.text,
        oninput: e => {
          x.text = e.target.value;
          taskNode.textContent = x.text;
          saveRoutine();
        }
      });

      item.append(
        el('div', { className: 'routine-editor' },
          el('div', { className: 'editor-grid' },
            el('label', { className: 'field-label' }, 'Start', fromInp),
            el('label', { className: 'field-label' }, 'End', toInp),
            el('label', { className: 'field-label editor-type' }, 'Category', typeSel)
          ),
          el('label', { className: 'field-label' }, 'Task description (supports {youtube} and {reasoning})', taskInp),
          el('div', { className: 'btn-group', style: { justifyContent: 'space-between' } },
            el('button', {
              type: 'button',
              className: 'btn btn-sm btn-danger',
              onclick: () => {
                if (confirm('Delete this block from the routine?')) {
                  list.splice(i, 1);
                  openBlockIndex = null;
                  saveRoutine();
                  render();
                  showToast('Block deleted');
                }
              }
            }, iconSpan('trash'), 'Delete block'),
            el('button', {
              type: 'button',
              className: 'btn btn-sm btn-subtle',
              textContent: 'Done',
              onclick: () => { openBlockIndex = null; render(); }
            })
          )
        )
      );
    }

    routineSheet.append(item);
  });

  routineSheet.append(
    el('div', { className: 'routine-foot' },
      el('button', {
        type: 'button',
        className: 'btn btn-sm btn-primary',
        onclick: () => {
          list.push({ ...b('12:00', '13:00', 'Personal', 'New task'), id: newId() });
          openBlockIndex = list.length - 1;
          saveRoutine();
          render();
          showToast('Block added');
        }
      }, iconSpan('plus'), 'Add block'),
      el('button', {
        type: 'button',
        className: 'btn btn-sm btn-subtle',
        onclick: () => {
          if (confirm(`Reset the ${editing} routine back to its default blocks?`)) {
            S.schedule[editing] = structuredClone(DEFAULTS[editing]);
            openBlockIndex = null;
            saveRoutine();
            render();
            showToast(`${capitalize(editing)} routine reset`);
          }
        }
      }, iconSpan('rotate'), 'Reset defaults')
    )
  );

  v.append(routineSheet);

  // Backup & Data
  v.append(el('div', { className: 'list-toolbar section' }, el('h2', { className: 'section-heading' }, 'Backup & Storage')));

  const fileInput = el('input', {
    type: 'file',
    accept: '.json,application/json',
    'aria-label': 'Import backup JSON file',
    onchange: async e => {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      try {
        const data = JSON.parse(await f.text());
        if (!isValidBackup(data)) {
          throw new Error('Invalid');
        }
        if (!confirm('Replace current data with this backup?')) {
          e.target.value = '';
          return;
        }
        S = migrate(data);
        save();
        render();
        showToast('Backup restored');
      } catch (err) {
        alert('That is not a valid backup file.');
      } finally {
        e.target.value = '';
      }
    }
  });

  v.append(
    el('section', { className: 'sheet' },
      el('div', { className: 'setting-row' },
        el('div', { className: 'setting-label' },
          el('span', { className: 'setting-title' }, 'Local browser storage'),
          el('span', { className: 'setting-desc' }, `${loggedDays} ${loggedDays === 1 ? 'day' : 'days'} logged · ${noteCount} ${noteCount === 1 ? 'note' : 'notes'} saved`)
        ),
        el('div', { className: 'btn-group' },
          el('button', {
            type: 'button',
            className: 'btn btn-sm',
            onclick: () => {
              const blob = new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' });
              const url = URL.createObjectURL(blob);
              const a = el('a', { href: url, download: 'mba-prep-backup.json' });
              document.body.append(a);
              a.click();
              a.remove();
              setTimeout(() => URL.revokeObjectURL(url), 30000);
              showToast('Backup download started');
            }
          }, iconSpan('download'), 'Export'),
          el('label', { className: 'btn btn-sm file-btn' },
            iconSpan('upload'),
            'Import',
            fileInput
          )
        )
      )
    )
  );
}

function updateHeader() {
  const w = weekNo(todayKey());
  const subText = weekSubtext(w);
  const subEl = document.getElementById('sub');
  const sideSubEl = document.getElementById('sidebar-sub');
  if (subEl) subEl.textContent = subText;
  if (sideSubEl) {
    sideSubEl.textContent = w < 0
      ? `Starts ${formatShortDate(S.start)}`
      : w < PLAN.length
        ? `Week ${w + 1} of ${PLAN.length}`
        : 'Plan complete';
  }
}

function render() {
  const v = document.getElementById('view');
  v.replaceChildren();
  updateHeader();
  updateSidebarStats();
  document.querySelectorAll('[data-tab]').forEach(btn => {
    const active = btn.dataset.tab === tab;
    btn.classList.toggle('on', active);
    btn.setAttribute('aria-current', active ? 'page' : 'false');
  });
  ({ today, week, plan, settings })[tab](v);
  syncHistory();
}

// Android back button: return to Today first, then leave the app
function syncHistory() {
  const away = !!(history.state && history.state.away);
  if (tab !== 'today' && !away) history.pushState({ away: true }, '');
  else if (tab === 'today' && away) history.back();
}
window.addEventListener('popstate', () => {
  if (tab === 'today') return;
  tab = 'today';
  render();
  window.scrollTo(0, 0);
});

// No long-press menu or pinch gesture, except the menu in text fields (copy and paste)
document.addEventListener('contextmenu', e => {
  if (!e.target.closest('input, textarea')) e.preventDefault();
});
document.addEventListener('gesturestart', e => e.preventDefault());

// Wire navigation & global controls
hydrateStaticIcons();

document.querySelectorAll('[data-tab]').forEach(btn => {
  btn.addEventListener('click', () => {
    if (tab === btn.dataset.tab && btn.dataset.tab === 'today') {
      picked = todayKey();
    }
    tab = btn.dataset.tab;
    const show = () => { render(); window.scrollTo({ top: 0, behavior: 'auto' }); };
    if (document.startViewTransition) document.startViewTransition(show);
    else show();
  });
});

for (const id of ['sidebar-theme-btn', 'topbar-theme-btn']) {
  const btn = document.getElementById(id);
  if (btn) {
    btn.addEventListener('click', () => {
      const next = isEffectiveDark() ? 'light' : 'dark';
      setThemePref(next);
      showToast(next === 'dark' ? 'Dark theme' : 'Light theme');
      if (tab === 'settings') render();
    });
  }
}

if (window.matchMedia) {
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    if (getThemePref() === 'system') updateThemeChrome();
  });
}

// Hide the bottom bar when scrolling down the page, bring it back when scrolling up
const bottomNav = document.querySelector('.bottom-nav');
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const y = Math.max(0, Math.min(window.scrollY, max)); // ignore iOS bounce
  if (y < 40) bottomNav.classList.remove('is-hidden');
  else if (Math.abs(y - lastScroll) < 8) return;
  else bottomNav.classList.toggle('is-hidden', y > lastScroll);
  lastScroll = y;
}, { passive: true });

// Move to the new day, and keep the live NOW marker fresh, unless the user is typing
function refresh() {
  if (document.hidden) return;
  const active = document.activeElement;
  if (active && (active.tagName === 'TEXTAREA' || (active.tagName === 'INPUT' && active.type !== 'checkbox'))) return;
  const now = todayKey();
  const newDay = now !== lastToday;
  if (newDay) {
    if (picked === lastToday) picked = now;
    lastToday = now;
  }
  if (tab === 'settings') return;
  if (newDay || (tab === 'today' && picked === now)) render();
}
setInterval(refresh, 60000);
document.addEventListener('visibilitychange', refresh);
window.addEventListener('pageshow', refresh);

render();

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(() => {});
}
