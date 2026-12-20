'use strict';
const $ = (s) => document.querySelector(s);
const all = (s) => [...document.querySelectorAll(s)];
const icons = {
  cup: 'M6 3h12v6a6 6 0 0 1-12 0zM6 5H2q0 7 5 7M18 5h4q0 7-5 7M12 15v5M7 21h10',
  food: 'M3 3V8Q6 13 9 8V3M6 3V21M19 21V3Q13 6 14 14H19',
  tech: 'M3 4H21V17H3ZM8 21H16M12 17V21M9 8L6 11L9 14M15 8L18 11L15 14',
  geo: 'M22 12a10 10 0 1 0-20 0 10 10 0 1 0 20 0M2 12H22M12 2Q3 12 12 22Q21 12 12 2',
  movies: 'M2 9H22V21H2ZM2 9L1 5L21 1L22 5ZM7 4L10 7M14 3L17 6M10 12L15 15L10 18Z',
  anime:
    'M2 12Q12 0 22 12Q12 24 2 12ZM16 12A4 4 0 1 1 8 12A4 4 0 1 1 16 12M16 3L17 5L19 6L17 7L16 9L15 7L13 6L15 5Z',
  gaming:
    'M7 6H17Q20 6 21 11L23 18Q22 22 19 19L15 15H9L5 19Q2 22 1 18L3 11Q4 6 7 6ZM6 11H10M8 9V13M16 12h.2M18 10h.2M12 6V3H15',
  creators: 'M3 5Q12 3 21 5Q23 12 21 19Q12 21 3 19Q1 12 3 5ZM10 9L15 12L10 15Z',
  nostalgia:
    'M2 5H22V19H2ZM5 19L7 15H17L19 19M8 12a2 2 0 1 1 0-4 2 2 0 1 1 0 4H16a2 2 0 1 0 0-4 2 2 0 1 0 0 4',
  left: 'M20 12H4m7-7-7 7 7 7',
  up: 'M12 21V3m-7 7 7-7 7 7',
  down: 'M12 3v18m-7-7 7 7 7-7',
  gear: 'M9 3l1-1h4l1 3 2 1 3-.5 2 4-2 2v2l2 2-2 4-3-.5-2 1-1 3h-4l-1-3-2-1-3 .5-2-4 2-2v-2l-2-2 2-4 3 .5 2-1z M16 12a4 4 0 1 0-8 0 4 4 0 0 0 8 0',
  home: 'M2 11l10-9 10 9M5 9v12h5v-7h4v7h5V9',
  again: 'M4 10a8 8 0 1 1 1 7M4 4v6h6',
  share: 'M12 15V2m-5 5 5-5 5 5M5 10H3v11h18V10h-2',
  moon: 'M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z',
  sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
  sound: 'M3 9h4l5-5v16l-5-5H3zM16 9q3 3 0 6m3-9q6 6 0 12',
  mute: 'M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6',
  cars: 'M3 17V9l3-5h12l3 5v8H3zm0-8h18M6 13h2m8 0h2M5 17v3m14-3v3',
  tv: 'M2 6h20v14H2zM8 2l4 4 4-4M10 10l5 3-5 3z',
  football:
    'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 7l5 4-2 5H9l-2-5zM12 7V2m5 9 5-1m-7 6 3 4M9 16l-3 4m1-9-5-1',
  history: 'M3 21V4h3v3h3V4h6v3h3V4h3v17H3zm6 0v-6a3 3 0 0 1 6 0v6',
};
function icon(name) {
  return (
    '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="' +
    icons[name] +
    '"/></svg>'
  );
}
all('i').forEach((el) => (el.innerHTML = icon(el.dataset.icon)));
const categories = {
  movies: 'أفلام',
  geo: 'جغرافيا ومعالم',
  tech: 'تقنية وأجهزة',
  food: 'مطاعم ومنتجات',
  gaming: 'ألعاب',
  anime: 'أنمي',
  tv: 'مسلسلات',
  football: 'كورة',
  history: 'تاريخ سعودي',
  cars: 'سيارات',
  creators: 'يوتيوبرز عرب',
  nostalgia: 'ذكريات',
};
const metrics = {
  meanViews: 'متوسط المشاهدات للفيديو',
  rank: 'رقم المركز • الأعلى رقماً',
  story: 'مدة القصة الرئيسية',
  sales: 'مبيعات نسخة المنصة',
  runtime: 'مدة الفيلم',
  gross: 'إيرادات السينما العالمية',
  imdb: 'تقييم IMDb',
  borders: 'عدد الدول المجاورة برًا',
  screenSize: 'قطر الشاشة',
  calories: 'السعرات للحصة الواحدة',
  episodes: 'حلقات المسلسل المحدد',
  malRating: 'تقييم MyAnimeList • أرشيف 2016',
  film: 'سنة عرض الفيلم',
  area: 'مساحة الدولة',
  height: 'ارتفاع البرج',
  company: 'سنة تأسيس الشركة',
  device: 'سنة طرح الجهاز',
  restaurant: 'افتتاح أول فرع',
  product: 'سنة إطلاق المنتج',
  members: 'أعضاء MyAnimeList في 2016',
  critic: 'تقييم ميتاكريتيك • PS4',
  videoCount: 'عدد الفيديوهات في الأرشيف',
  views: 'مشاهدات القناة في الأرشيف',
  subscribers: 'عدد المشتركين',
  release: 'سنة إصدار اللعبة',
  gameMonth26: 'ترتيب شهر الإصدار في 2026',
  air: 'سنة بداية الأنمي',
  birth: 'سنة ميلاد اللاعب',
  channelYear: 'سنة إنشاء القناة',
  debut: 'سنة الإطلاق أو العرض الأول',
  event: 'سنة الحدث',
  premiere: 'سنة العرض الأول',
  launch: 'سنة الطرح الأول',
  club: 'سنة تأسيس النادي',
  seasons: 'عدد المواسم',
};
const levels = { normal: 'عادي', hard: 'صعب', easy: 'سهل' };
const prefs = { seconds: 0, difficulty: 'normal', dark: false, mute: false, bests: {} };
try {
  Object.assign(prefs, JSON.parse(localStorage.getItem('ksa-game-v1')));
} catch {}
function save() {
  try {
    localStorage.setItem('ksa-game-v1', JSON.stringify(prefs));
  } catch {}
}
let keys = [],
  bag = [],
  bagMode;
function initCategories(rows) {
  const available = new Set(rows.map((r) => r.category));
  for (const row of rows) {
    if (!Object.hasOwn(categories, row.category)) {
      if (!/^[a-z][a-zA-Z0-9_-]*$/.test(row.category)) throw Error('Bad category');
      categories[row.category] = row.categoryLabel || row.category;
      icons[row.category] = icons.tv;
    }
  }
  keys = Object.keys(categories).filter((k) => available.has(k));
  const stored = Array.isArray(prefs.selected)
    ? prefs.selected
    : prefs.mode === 'single'
      ? [prefs.category]
      : keys;
  const original = ['gaming', 'anime', 'tv', 'football', 'history', 'cars', 'creators', 'nostalgia'];
  const legacyAll =
    (prefs.version || 0) < 2 && stored.length === 8 && original.every((k) => stored.includes(k));
  const allKnown = prefs.knownCategories?.every((k) => stored.includes(k));
  prefs.selected = legacyAll || allKnown ? [...keys] : keys.filter((k) => stored.includes(k));
  if (!prefs.selected.length) prefs.selected = [...keys];
  prefs.knownCategories = [...keys];
  prefs.version = 3;
  delete prefs.mode;
  delete prefs.category;
  for (const k of keys) {
    const button = document.createElement('button');
    button.value = k;
    button.textContent = categories[k];
    choices.append(button);
  }
  $('#categoryCount').textContent = keys.length;
  $('#options').disabled = false;
  settings();
  save();
}
const mode = () =>
  prefs.selected.length === keys.length ? 'mix' : [...prefs.selected].sort().join('+');
function selectionName() {
  const n = prefs.selected.length;
  if (n === keys.length) return 'عشوائي (كل الفئات)';
  return n === 1 ? categories[prefs.selected[0]] : 'مخصص (' + n + ' فئات)';
}
const choices = $('[data-key=category]');
$('#selectAll').onclick = () => {
  prefs.selected = [...keys];
  settings();
  save();
};
function toggle(id, label, name) {
  const b = $(id);
  b.title = label;
  b.setAttribute('aria-label', label);
  b.innerHTML = icon(name);
}
function settings() {
  document.documentElement.classList.toggle('dark', prefs.dark);
  toggle('#theme', prefs.dark ? 'الوضع الفاتح' : 'الوضع الداكن', prefs.dark ? 'sun' : 'moon');
  toggle('#sound', prefs.mute ? 'تشغيل الصوت' : 'كتم الصوت', prefs.mute ? 'mute' : 'sound');
  all('[data-key=seconds] button').forEach((b) =>
    b.setAttribute('aria-pressed', +b.value === prefs.seconds),
  );
  $('#hint').textContent = '';
  $('#selectAll').setAttribute('aria-pressed', mode() === 'mix');
  all('[data-key=category] button').forEach((b) =>
    b.setAttribute('aria-pressed', prefs.selected.includes(b.value)),
  );
  all('[data-key=difficulty] button').forEach((b) =>
    b.setAttribute('aria-pressed', b.value === prefs.difficulty),
  );
  $('#active').textContent = selectionName() + ' • ' + levels[prefs.difficulty];
}
document.documentElement.classList.toggle('dark', prefs.dark);
$('#settings').addEventListener('click', (event) => {
  const b = event.target.closest('[data-key] button');
  if (!b) return;
  if (b.parentElement === choices) {
    const next = new Set(prefs.selected);
    if (!next.delete(b.value)) next.add(b.value);
    if (!next.size) {
      $('#hint').textContent = 'خلّ فئة واحدة على الأقل';
      return;
    }
    prefs.selected = [...next];
  } else if (b.parentElement.dataset.key === 'seconds') prefs.seconds = +b.value;
  else prefs.difficulty = b.value;
  settings();
  save();
});
for (const [id, key] of [
  ['theme', 'dark'],
  ['sound', 'mute'],
]) {
  $('#' + id).onclick = () => {
    prefs[key] = !prefs[key];
    settings();
    save();
  };
}
$('#options').onclick = () => $('#settings').showModal();
$('#about').onclick = () => $('#info').showModal();
all('[data-close]').forEach((b) => (b.onclick = () => b.closest('dialog').close()));
all('dialog').forEach(
  (d) =>
    (d.onclick = (e) => {
      const r = d.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
        d.close();
    }),
);
let context;
function tone(frequency, duration = 0.07, delay = 0, volumePeak = 0.065) {
  if (prefs.mute || !window.AudioContext) return;
  try {
    context ??= new AudioContext();
    if (context.state === 'suspended') context.resume();
    const oscillator = context.createOscillator(),
      volume = context.createGain();
    const t = context.currentTime + delay;
    oscillator.frequency.value = frequency;
    volume.gain.setValueAtTime(0.001, t);
    volume.gain.exponentialRampToValueAtTime(volumePeak, t + 0.009);
    volume.gain.exponentialRampToValueAtTime(0.001, t + duration);
    oscillator.connect(volume).connect(context.destination);
    oscillator.start(t);
    oscillator.stop(t + duration);
  } catch {}
}
document.addEventListener(
  'click',
  (e) => {
    if (e.target.closest('button')) tone(390);
  },
  true,
);

// Each unordered pair is a question. The same decks survive restarts and mode changes.
const decks = [],
  pick = (list) => list[Math.floor(Math.random() * list.length)];
let previous = [];
function prepare(rows) {
  const groups = new Map(),
    ids = new Set();
  for (const row of rows) {
    if (
      ids.has(row.id) ||
      !Number.isFinite(row.value) ||
      !metrics[row.metricGroup] ||
      !categories[row.category]
    )
      throw Error('Invalid item');
    ids.add(row.id);
    const key = JSON.stringify([row.category, row.metricGroup, row.displayUnit, row.asOf ?? null]);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(row);
  }
  for (const items of groups.values()) {
    if (items.length < 4) continue;
    const pairs = [];
    items.forEach((a, i) =>
      items.slice(i + 1).forEach((b) => pairs.push({ a, b, gap: Math.abs(a.value - b.value) })),
    );
    pairs.sort((x, y) => x.gap - y.gap);
    decks.push({ category: items[0].category, pairs, queues: {} });
  }
}
// Schedule the full set before showing it. Retry a stranded tail without
// exposing a duplicate question to the player.
function schedule(deck) {
  const sorted = deck.pairs;
  const size = Math.ceil(sorted.length * 0.4);
  const stock =
    prefs.difficulty === 'hard'
      ? sorted.filter((pair) => pair.gap > 0).slice(0, size)
      : prefs.difficulty === 'easy'
        ? sorted.slice(-size)
        : sorted;
  for (let attempt = 0; attempt < 50; attempt++) {
    const pool = [...stock],
      queue = [];
    let last = previous;
    while (pool.length) {
      // Sample without replacement, scanning only when blocked.
      let i = Math.floor(Math.random() * pool.length);
      const free = (p) => !last.includes(p.a) && !last.includes(p.b);
      if (!free(pool[i])) i = pool.findIndex(free);
      if (i < 0) break;
      const pair = pool[i];
      queue.push(pair);
      pool[i] = pool[pool.length - 1];
      pool.pop();
      last = [pair.a, pair.b];
    }
    if (!pool.length) return queue;
  }
  // Smaller custom groups may not admit a full ordering.
  if (stock !== sorted) {
    const full = { pairs: sorted };
    return unrestricted(full);
  }
  return unrestricted(deck);
}
function unrestricted(deck) {
  return deck.pairs.filter((p) => !previous.includes(p.a) && !previous.includes(p.b)).slice(0, 1);
}
function draw() {
  // Complete a shuffled cycle before drawing any selected category again.
  if (!bag.length || bagMode !== mode()) {
    bagMode = mode();
    bag = [...prefs.selected];
  }
  const category = bag.splice(Math.floor(Math.random() * bag.length), 1)[0];
  const deck = pick(decks.filter((d) => d.category === category));
  const key = prefs.difficulty;
  let queue = deck.queues[key];
  if (!queue?.length) queue = deck.queues[key] = schedule(deck);
  // A different difficulty may have used the next card in this deck.
  const index = queue.findIndex((p) => !previous.includes(p.a) && !previous.includes(p.b));
  const pair = index < 0 ? unrestricted(deck)[0] : queue.splice(index, 1)[0];
  previous = Math.random() < 0.5 ? [pair.a, pair.b] : [pair.b, pair.a];
  return previous;
}
let challenge = null,
  pulse,
  deadline,
  expired;
function startClock() {
  const bar = $('#clock');
  const seconds = challenge ? 0 : prefs.seconds;
  deadline = seconds ? Date.now() + seconds * 1000 : 0;
  bar.hidden = !seconds;
  if (!seconds) return;
  bar.max = seconds;
  let last = seconds;
  function tick() {
    const remaining = Math.max(0, (deadline - Date.now()) / 1000);
    bar.value = remaining;
    bar.classList.toggle('urgent', remaining <= 3);
    const whole = Math.ceil(remaining);
    if (whole && whole <= 3 && whole !== last) tone(470, 0.035, 0, 0.018);
    last = whole;
    if (!whole) answer(0);
  }
  pulse = setInterval(tick, 60);
  tick();
}
function localDay() {
  const d = new Date();
  return [d.getFullYear(), d.getMonth() + 1, d.getDate()].join('-');
}
function fixedQuestions(seed) {
  let state = 17;
  for (const c of seed) state = (Math.imul(state, 31) + c.charCodeAt(0)) >>> 0;
  function choose(list) {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    return list[Math.floor((state / 4294967296) * list.length)];
  }
  const used = new Set(),
    questions = [];
  while (questions.length < 10) {
    const pair = choose(choose(decks).pairs);
    if (used.has(pair.a) || used.has(pair.b)) continue;
    used.add(pair.a);
    used.add(pair.b);
    questions.push(
      choose([
        [pair.a, pair.b],
        [pair.b, pair.a],
      ]),
    );
  }
  return questions;
}
function readDaily() {
  try {
    return JSON.parse(localStorage.getItem('ksa-daily'));
  } catch {
    return null;
  }
}
function storeChallenge() {
  if (!challenge.daily) return;
  try {
    localStorage.setItem(
      'ksa-daily',
      JSON.stringify({ seed: challenge.seed, answers: challenge.answers }),
    );
  } catch {}
}
function launch(seed, daily) {
  const saved = daily && readDaily();
  const answers = saved?.seed === seed ? saved.answers : [];
  challenge = {
    seed,
    daily,
    answers,
    questions: fixedQuestions(seed),
    title: daily ? 'تحدي اليوم' : 'تحدي الصاحب',
  };
  score = answers.filter(Boolean).length;
  if (answers.length === 10) summary();
  else round();
}
$('#daily').onclick = () => launch(localDay(), true);
function squares() {
  return challenge.answers.map((ok) => (ok ? '🟩' : '🟥')).join('');
}
function summary() {
  screen('end');
  $('#report').hidden = true;
  $('#again').hidden = true;
  $('#copy').hidden = true;
  $('#end h2').textContent = challenge.title;
  $('#result').textContent = score + '/10';
  $('#record').setAttribute('aria-label', score + ' إجابات صحيحة من عشر');
  $('#record').textContent = squares();
  function countdown() {
    const nextDay = new Date();
    nextDay.setHours(24, 0, 0, 0);
    $('#quip').textContent =
      localDay() === challenge.seed
        ? 'التحدي القادم بعد ' + new Date(Math.max(0, nextDay - Date.now())).toISOString().slice(11, 19)
        : 'تحدٍ جديد بانتظارك';
  }
  $('#share').lastChild.textContent = challenge.daily ? ' شارك نتيجتك' : ' أرسل التحدي';
  if (challenge.daily) {
    countdown();
    pulse = setInterval(countdown, 1000);
  } else $('#quip').textContent = 'شارك الرابط ليلعب صاحبك نفس الأسئلة';
  $('#end h2').focus();
}

let phase = 'home',
  score = 0,
  reference,
  target,
  win,
  timer,
  frame,
  toastTimer;
const best = () => prefs.bests[mode()] || 0;
function screen(name) {
  clearInterval(pulse);
  clearTimeout(timer);
  cancelAnimationFrame(frame);
  all('section').forEach((s) => (s.hidden = s.id !== name));
  $('#trophy').hidden = name === 'play';
  $('#options').hidden = name !== 'home';
  $('#toast').textContent = '';
  phase = name;
}
function watermark(card, item) {
  const layer = document.createElement('div');
  layer.className = 'watermark';
  layer.setAttribute('aria-hidden', 'true');
  layer.innerHTML = icon(item.category);
  card.prepend(layer);
  if (!item.image) return;
  const image = new Image();
  image.alt = '';
  image.loading = 'lazy';
  image.decoding = 'async';
  image.className = item.imageType === 'photo' ? 'photo' : 'logo';
  image.onerror = () => image.remove();
  image.onload = () => (image.naturalWidth > 1 ? layer.replaceChildren(image) : image.remove());
  image.src = item.image;
  layer.append(image);
}
const monthNames = 'يناير فبراير مارس أبريل مايو يونيو يوليو أغسطس سبتمبر أكتوبر نوفمبر ديسمبر'.split(
  ' ',
);
function number(el, value, item) {
  const digits = document.createElement('bdi');
  digits.dir = 'ltr';
  digits.textContent = value >= 10000 ? value.toLocaleString('en-US') : value;
  el.classList.toggle('large', item.value >= 10000);
  const unit = document.createElement('span');
  unit.textContent = item.displayUnit === 'مواسم' && value > 10 ? 'موسمًا' : item.displayUnit;
  if (item.metricGroup === 'gameMonth26') {
    unit.textContent = value ? monthNames[value - 1] : '';
  }
  unit.classList.toggle('year-unit', item.displayUnit === 'م');
  el.replaceChildren(digits, unit);
  if (item.approximate) {
    const badge = document.createElement('em');
    badge.textContent = '≈ تقريباً';
    el.append(badge);
  }
}
function round() {
  screen('play');
  [reference, target] = challenge ? challenge.questions[challenge.answers.length] : draw();
  $('#label').textContent = challenge ? 'الصحيح' : 'السلسلة';
  $('#second').textContent = challenge ? 'السؤال' : 'الأفضل';
  $('#skip').hidden = !!challenge || skipped || !!prefs.seconds;
  $('#badge').textContent = '';
  startClock();
  $('#score').textContent = score;
  $('#best').textContent = challenge ? challenge.answers.length + 1 + '/10' : best();
  $('#question').textContent =
    metrics[target.metricGroup] +
    (target.metricGroup === 'subscribers' ? ' • ' + target.asOf : '') +
    (target.displayUnit === 'م' ? ' (ميلادي)' : '') +
    ' — أعلى أو أقل؟';
  $('#vs').className = '';
  $('#vs').textContent = 'ضد';
  all('article').forEach((card, index) => {
    const item = index ? target : reference;
    card.className = item.category;
    card.innerHTML =
      '<small>' + icon(item.category) + '</small><h3></h3><p></p><div class="number">؟</div>';
    card.querySelector('small').append(categories[item.category]);
    watermark(card, item);
    card.querySelector('h3').textContent = item.title;
    card.querySelector('p').textContent = item.subtitle;
    if (!index) return number(card.lastChild, item.value, item);
    card.insertAdjacentHTML(
      'beforeend',
      '<div class="actions"><button id="up">' +
        icon('up') +
        'أعلى</button><button id="down">' +
        icon('down') +
        'أقل</button></div>',
    );
    $('#up').onclick = () => answer(1);
    $('#down').onclick = () => answer(-1);
  });
  $('#question').focus({ preventScroll: true });
  window.scrollTo(0, 0);
  const cards = $('.cards');
  cards.classList.remove('enter');
  void cards.offsetWidth;
  cards.classList.add('enter');
}
function answer(direction) {
  if (phase !== 'play') return;
  if (challenge?.daily) {
    const saved = readDaily();
    if (
      challenge.seed !== localDay() ||
      (saved?.seed === challenge.seed && saved.answers.length > challenge.answers.length)
    ) {
      launch(localDay(), true);
      return;
    }
  }
  clearInterval(pulse);
  expired = !!deadline && Date.now() >= deadline;
  phase = 'count';
  win = !expired && (target.value - reference.value) * direction >= 0;
  if (challenge) {
    challenge.answers.push(win);
    score = challenge.answers.filter(Boolean).length;
    storeChallenge();
  }
  recordAnswer();
  $('.actions').style.visibility = 'hidden';
  const el = $('article+article .number'),
    start = performance.now();
  function tick(now) {
    const t = matchMedia('(prefers-reduced-motion:reduce)').matches
      ? 1
      : Math.min(1, Math.max(0, (now - start) / 600));
    number(el, t === 1 ? target.value : Math.floor(target.value * (1 - (1 - t) ** 3)), target);
    if (t < 1) frame = requestAnimationFrame(tick);
    else reveal();
  }
  frame = requestAnimationFrame(tick);
}
function reveal() {
  phase = 'revealed';
  $('#skip').hidden = true;
  if (win) {
    tone(544, 0.15);
    tone(816, 0.2, 0.09);
    if (!challenge) {
      score++;
      if (score % 5 === 0) {
        const cheers = ['بداية قوية', 'عشرة كاملة', 'ذاكرتك حاضرة', 'رقم كبير'];
        $('#badge').textContent = score + ' • ' + cheers[(score / 5 - 1) % cheers.length];
      }
      prefs.bests[mode()] = Math.max(score, best());
      save();
      $('#score').textContent = score;
      $('#best').textContent = best();
    } else $('#score').textContent = score;
  } else {
    tone(260, 0.16);
    tone(175, 0.25, 0.1);
  }
  $('#vs').className = win ? 'win' : 'loss';
  $('#vs').textContent = win ? '✓' : '×';
  $('.actions').outerHTML =
    '<div class="note" aria-live="polite"></div><button id="next">التالي</button>';
  $('.note').textContent = (target.value === reference.value ? 'تعادل! ' : '') + target.note;
  const feedback = document.createElement('div');
  feedback.className = 'pairFeedback';
  $('.note').append(feedback);
  ranking.answer(reference.id, target.id, win, feedback, challenge ? null : score + (win ? 0 : 1));
  if (!challenge && !win && score > 0)
    ranking.finish(
      score,
      selectionName() +
        ' • ' +
        levels[prefs.difficulty] +
        (prefs.seconds ? ' • ' + prefs.seconds + 'ث' : ''),
    );
  $('#next').onclick = next;
  timer = setTimeout(next, 2000);
}
function next() {
  if (phase !== 'revealed') return;
  if (challenge) return challenge.answers.length === 10 ? summary() : round();
  if (win) return round();
  $('#end h2').textContent = expired ? 'انتهى الوقت!' : 'انتهت السلسلة';
  $('#share').lastChild.textContent = ' شارك نتيجتك';
  $('#report').hidden = false;
  $('#again').hidden = false;
  screen('end');
  $('#result').textContent = score;
  $('#end h2').focus();
  $('#record').removeAttribute('aria-label');
  $('#record').textContent = 'أفضل سلسلة لك في ' + selectionName() + ' • ' + best();
  $('#quip').textContent =
    score === 0
      ? 'نعتبرها تسخين؟'
      : score <= 3
        ? 'بداية طيبة، باقي نضبط الحدس!'
        : score <= 7
          ? 'قربت تصير مرجع العائلة!'
          : 'وش هالذاكرة؟ مخبّي موسوعة؟';
  $('#copy').hidden = true;
}
$('#start').onclick = $('#again').onclick = () => {
  challenge = null;
  skipped = false;
  score = 0;
  round();
};
all('[data-home]').forEach(
  (b) =>
    (b.onclick = () => {
      if (location.search.includes('friend=')) history.replaceState(null, '', location.pathname);
      challenge = null;
      screen('home');
      $('#start').focus({ preventScroll: true });
    }),
);
$('#friend').onclick = () => {
  $('#settings').close();
  const seed = Array.from(crypto.getRandomValues(new Uint8Array(8)), (v) =>
    v.toString(16).padStart(2, '0'),
  ).join('');
  launch(seed, false);
};
$('#share').onclick = async () => {
  const message = challenge
    ? 'أعلى أو أقل • ' +
      challenge.title +
      (challenge.daily ? ' ' + challenge.seed : '') +
      ' · ' +
      score +
      '/10\n' +
      squares() +
      '\n' +
      gameURL()
    : 'جبت ' + score + ' ورا بعض في أعلى أو أقل — تتحداني؟\n' + gameURL();
  return copyText(message);
};
async function copyText(message) {
  try {
    await navigator.clipboard.writeText(message);
  } catch {
    const box = $('#copy');
    box.value = message;
    box.hidden = false;
    box.select();
    if (!document.execCommand('copy')) return;
    box.hidden = true;
  }
  clearTimeout(toastTimer);
  $('#toast').textContent = 'تم النسخ!';
  toastTimer = setTimeout(() => ($('#toast').textContent = ''), 1800);
}
document.addEventListener('keydown', (e) => {
  if (
    e.repeat ||
    e.ctrlKey ||
    e.metaKey ||
    e.altKey ||
    $('dialog[open]') ||
    e.target.matches('textarea')
  )
    return;
  let action;
  if (phase === 'play') {
    if (['ArrowUp', 'KeyW'].includes(e.code)) action = $('#up');
    if (['ArrowDown', 'KeyS'].includes(e.code)) action = $('#down');
  }
  if (['Enter', 'Space'].includes(e.code)) {
    if (e.target.matches('button:focus-visible') && !e.target.matches('#sound,#theme')) return;
    action = phase === 'revealed' ? $('#next') : phase === 'end' && !challenge ? $('#again') : null;
  }
  if (action) {
    e.preventDefault();
    action.click();
  }
});
fetch('./data.json', { cache: 'no-cache' })
  .then((r) => r.json())
  .then((rows) => {
    initCategories(rows);
    prepare(rows);
    ranking.init(prefs.bests, categories);
    $('#trophy').disabled = false;
    $('#daily').disabled = false;
    $('#start').disabled = false;
    $('#friend').disabled = false;
    const invite = new URLSearchParams(location.search).get('friend');
    if (invite && /^[a-f0-9]{16}$/.test(invite)) launch(invite, false);
  })
  .catch(() => {
    $('#active').textContent = 'تعذّر تحميل الأسئلة. افتح اللعبة عبر خادم ويب.';
  });

const stats = (prefs.stats ??= { byCategory: {}, longest: 0 });
function recordAnswer() {
  const result = (stats.byCategory[target.category] ??= { total: 0, correct: 0 });
  result.total++;
  if (win) result.correct++;
  if (!challenge && win) stats.longest = Math.max(stats.longest, score + 1);
  save();
}
$('#statsButton').onclick = () => {
  const rows = Object.entries(stats.byCategory).map(([key, row]) => ({
    title: categories[key],
    ...row,
    accuracy: row.correct / row.total,
    errors: row.total - row.correct,
  }));
  const total = rows.reduce((sum, r) => sum + r.total, 0);
  const correct = rows.reduce((sum, r) => sum + r.correct, 0);
  const top = rows.sort((a, b) => b.accuracy - a.accuracy || b.total - a.total)[0];
  const worst = rows.sort((a, b) => b.errors - a.errors)[0];
  const values = [
    ['إجمالي الإجابات', total],
    ['الدقة', total ? Math.round((100 * correct) / total) + '٪' : '—'],
    ['أطول سلسلة', Math.max(stats.longest, ...Object.values(prefs.bests))],
    ['أفضل فئة', top?.correct ? top.title + ' · ' + Math.round(100 * top.accuracy) + '٪' : '—'],
    ['أكثر الأخطاء', worst?.errors ? worst.title + ' · ' + worst.errors : '—'],
  ];
  $('#numbers').replaceChildren();
  for (const [label, value] of values) {
    const dt = document.createElement('dt'),
      dd = document.createElement('dd');
    dt.textContent = label;
    dd.textContent = value;
    $('#numbers').append(dt, dd);
  }
  $('#stats').showModal();
};
let skipped = false;
$('#skip').onclick = () => {
  if (phase !== 'play' || challenge || skipped || prefs.seconds) return;
  skipped = true;
  round();
};
function gameURL() {
  const url = new URL(location.pathname, location.origin);
  if (challenge && !challenge.daily) url.searchParams.set('friend', challenge.seed);
  return url.href;
}
$('#report').onclick = () => {
  const describe = (r) =>
    r.title + ' (' + r.id + ') ' + (r.approximate ? '≈ ' : '') + r.value + ' ' + r.displayUnit;
  copyText(
    'أعلى أو أقل — يرجى مراجعة ' +
      metrics[target.metricGroup] +
      '\n' +
      [reference, target].map(describe).join('\n'),
  );
};
$('#png').onclick = async () => {
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1080;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#f8f6ef';
  ctx.fillRect(0, 0, 1080, 1080);
  ctx.drawImage($('h1 img'), 240, 104, 600, 160);
  ctx.textAlign = 'center';
  ctx.direction = 'rtl';
  ctx.fillStyle = '#104f38';
  ctx.font = '500 44px Readex';
  ctx.fillText(
    challenge ? challenge.title : selectionName() + ' • ' + levels[prefs.difficulty],
    540,
    376,
    940,
  );
  ctx.font = '700 190px Readex';
  ctx.fillText($('#result').textContent, 540, 620);
  if (challenge) {
    challenge.answers.forEach((ok, i) => {
      ctx.fillStyle = ok ? '#137243' : '#b34230';
      ctx.fillRect(858 - i * 78, 700, 66, 66);
    });
  } else {
    ctx.font = '500 52px Readex';
    ctx.fillText('إجابات صحيحة متتالية', 540, 744);
  }
  ctx.fillStyle = '#104f38';
  ctx.font = '500 46px Readex';
  ctx.fillText('تتحدّاني؟', 540, 884);
  ctx.direction = 'ltr';
  ctx.font = '400 32px Readex';
  ctx.fillText(gameURL(), 540, 974, 930);
  canvas.toBlob((blob) => {
    if (!blob) return;
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'higher-lower.png';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 30000);
  });
};
if ('serviceWorker' in navigator && window.isSecureContext) {
  if (navigator.serviceWorker.controller)
    navigator.serviceWorker.addEventListener(
      'controllerchange',
      () => {
        if (phase === 'home') location.reload();
      },
      { once: true },
    );
  navigator.serviceWorker.register('./service-worker.js', { updateViaCache: 'none' }).catch(() => {});
}
