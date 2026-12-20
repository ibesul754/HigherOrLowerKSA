'use strict';
const ranking = (() => {
  const el = (id) => document.getElementById(id);
  const read = (key, fallback) => {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
      return fallback;
    }
  };
  const write = (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  };
  const { SUPABASE_URL: url, SUPABASE_ANON_KEY: key } = window.GAME_CONFIG || {};
  const online =
    /^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(url) && !!key && !key.startsWith('sb_secret_');
  const tokenKey = 'ksa-session-' + url;
  let session = read(tokenKey, null),
    authPending;
  async function request(path, body, token) {
    const headers = { apikey: key, 'Content-Type': 'application/json' };
    if (token) headers.Authorization = 'Bearer ' + token;
    const res = await fetch(url + path, {
      method: 'POST',
      headers,
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(4500),
    });
    if (!res.ok) throw Error('Service unavailable');
    return res.status === 204 ? null : res.json();
  }
  async function authenticate() {
    const refresh = session?.refresh_token;
    const result = await request(
      refresh ? '/auth/v1/token?grant_type=refresh_token' : '/auth/v1/signup',
      refresh ? { refresh_token: refresh } : { data: {} },
    );
    if (!result.access_token) throw Error('No session');
    session = {
      access_token: result.access_token,
      refresh_token: result.refresh_token,
      expires_at: result.expires_at,
    };
    write(tokenKey, session);
  }
  async function rpc(name, args = {}) {
    if (!navigator.onLine) throw Error('Offline');
    if (!session?.access_token || !(session.expires_at > Date.now() / 1000 + 60))
      await (authPending ??= authenticate().finally(() => (authPending = null)));
    return request('/rest/v1/rpc/' + name, args, session.access_token);
  }
  const valid = (name) => typeof name === 'string' && /^[A-Za-z0-9ء-غف-يً-ْ٠-٩ _-]{1,20}$/u.test(name);
  let player = read('ksa-player', 'مجهول');
  if (!valid(player)) player = 'مجهول';
  let scores = read('ksa-top', null),
    view = 0,
    pending = Promise.resolve();
  function saveScores() {
    scores = scores.sort((a, b) => b.streak - a.streak).slice(0, 20);
    write('ksa-top', scores);
  }
  function init(bests, labels) {
    if (!Array.isArray(scores) || !scores.length) {
      scores = Object.entries(bests)
        .filter(([, v]) => Number.isInteger(v) && v > 0)
        .map(([k, streak]) => ({
          streak,
          mode: k === 'mix' ? 'عشوائي' : labels[k] || 'مخصص',
        }));
      saveScores();
    }
  }
  function finish(streak, mode) {
    scores.unshift({ streak, mode });
    saveScores();
    if (online)
      pending = pending
        .then(() => rpc('record_streak', { p_name: player, p_streak: streak, p_mode: mode }))
        .catch(() => null);
  }
  function render(rows, global) {
    el('boardStatus').textContent = global
      ? 'أفضل 20 سلسلة عالميًا • الاسم ظاهر للجميع'
      : online
        ? 'تعذّر الاتصال. هذه أفضل محاولاتك على هذا الجهاز فقط.'
        : 'أفضل محاولاتك على هذا الجهاز فقط حتى تفعيل الترتيب العالمي.';
    el('emptyBoard').hidden = rows.length > 0;
    el('board').replaceChildren();
    rows.slice(0, 20).forEach((entry, i) => {
      const row = el('board').insertRow();
      for (const text of [i + 1, global ? entry.player_name : player, entry.streak, entry.mode])
        row.insertCell().textContent = text;
    });
  }
  async function show(rename = false) {
    const id = ++view;
    render(scores, false);
    if (!online) return;
    el('boardStatus').textContent = 'محاولاتك المحلية • جارٍ تحديث الترتيب العالمي…';
    try {
      await pending;
      if (rename) await rpc('rename_player', { p_name: player });
      const rows = await rpc('top_streaks');
      if (view === id) render(rows, true);
    } catch {
      if (view === id) render(scores, false);
    }
  }
  el('trophy').onclick = el('leaders').onclick = () => {
    el('player').value = player;
    el('nameHint').textContent = online ? 'استخدم لقبًا، سيظهر في الترتيب العام.' : '';
    el('ranking').showModal();
    show();
  };
  el('nickname').onsubmit = (e) => {
    e.preventDefault();
    const next = el('player').value.trim() || 'مجهول';
    if (!valid(next)) {
      el('nameHint').textContent = 'استخدم حروفًا وأرقامًا ومسافات وشرطة فقط، بحد أقصى 20 حرفًا.';
      return;
    }
    player = next;
    el('player').value = player;
    write('ksa-player', player);
    el('nameHint').textContent = 'تم حفظ الاسم على جهازك';
    show(true);
  };
  function answer(a, b, correct, node, position) {
    const pair = [a, b].sort().join(':');
    const storage = 'ksa-pair-' + pair;
    const local = read(storage, { total: 0, wrong: 0 });
    local.total++;
    if (!correct) local.wrong++;
    write(storage, local);
    function display({ total, wrong }, global) {
      node.textContent =
        total < 3
          ? 'سؤال جديد • أقل من 3 إجابات' + (global ? ' عالميًا' : ' على جهازك')
          : Math.round((wrong * 100) / total) +
            '٪ إجابات خاطئة ' +
            (global ? 'عالميًا' : 'على جهازك') +
            ' من ' +
            total;
    }
    display(local, false);
    if (online)
      pending = pending
        .then(() => rpc('record_answer', { p_pair: pair, p_correct: correct, p_position: position }))
        .then((row) => {
          if (node.isConnected && row?.total) display(row, true);
        })
        .catch(() => {});
  }
  return { init, finish, answer };
})();
