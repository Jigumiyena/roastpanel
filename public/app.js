/* RoastPanel v0.2 — app.js
 * UI state, DOM rendering and event wiring. Every piece of text is written
 * with textContent (no innerHTML anywhere), so pasted input can never inject
 * markup. Results come only from RoastEngine.runRoastAnalysis / runFinePrintCheck.
 * v0.2: Spice Lv.1–4 + constructive 3-beat cards everywhere
 *   (🔥 Roast → 🎯 Evidence → 🛠️ Try this instead + Before → After).
 */
(function () {
  'use strict';

  var C = window.RoastCopy;
  var E = window.RoastEngine;

  var state = {
    lang: 'en',
    theme: 'light',
    tab: 'roast',
    spice: 3,
    beep: true,
    regional: false,
    lastResult: null,
    baseline: null,
    showCompare: false,
    loadedPreset: null,
    personaQuery: '',
    personaGroup: 'all',
    personaShown: 12,
    fineResult: null
  };

  var toastTimer = null;

  /* ------------------------------------------------------------------ *
   * Helpers
   * ------------------------------------------------------------------ */
  function $(id) { return document.getElementById(id); }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null) n.textContent = String(text);
    return n;
  }

  function clear(node) {
    while (node.firstChild) node.removeChild(node.firstChild);
  }

  function t(key, vars) {
    var dict = C.ui[state.lang] || C.ui.en;
    var s = dict[key];
    if (s === undefined) s = C.ui.en[key];
    if (s === undefined) return key;
    if (vars) {
      Object.keys(vars).forEach(function (k) {
        s = s.split('{' + k + '}').join(String(vars[k]));
      });
    }
    return s;
  }

  function setStatus(text) {
    var n = $('status-line');
    if (n) n.textContent = text || '';
  }

  function showToast(msg) {
    var n = $('toast');
    if (!n) return;
    n.textContent = msg;
    n.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { n.classList.remove('show'); }, 1900);
  }

  function cap(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }

  function deltaMeta(diff, unit) {
    var cls = diff > 0 ? 'delta-pos' : (diff < 0 ? 'delta-neg' : 'delta-zero');
    var txt = (diff > 0 ? '+' : '') + diff + (unit ? ' ' + unit : '');
    return { cls: cls, text: txt };
  }

  /* ------------------------------------------------------------------ *
   * Static i18n & controls
   * ------------------------------------------------------------------ */
  function applyStaticI18n() {
    document.documentElement.lang = state.lang;
    document.title = state.lang === 'ko'
      ? 'RoastPanel — 100인 시뮬레이션 로스팅 패널'
      : 'RoastPanel — 100-Person Simulated Roast Panel';
    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      nodes[i].textContent = t(nodes[i].getAttribute('data-i18n'));
    }
    var ph = document.querySelectorAll('[data-i18n-placeholder]');
    for (var j = 0; j < ph.length; j++) {
      ph[j].setAttribute('placeholder', t(ph[j].getAttribute('data-i18n-placeholder')));
    }
    var closeX = $('share-close-x');
    if (closeX) closeX.setAttribute('aria-label', t('btn.close'));
  }

  function renderControls() {
    var langBtns = document.querySelectorAll('[data-lang]');
    for (var i = 0; i < langBtns.length; i++) {
      var on = langBtns[i].getAttribute('data-lang') === state.lang;
      langBtns[i].setAttribute('aria-pressed', on ? 'true' : 'false');
      langBtns[i].classList.toggle('is-active', on);
    }
    var spiceBtns = document.querySelectorAll('[data-spice]');
    for (var s = 0; s < spiceBtns.length; s++) {
      var n = Number(spiceBtns[s].getAttribute('data-spice'));
      spiceBtns[s].textContent = t('spice.' + n);
      spiceBtns[s].setAttribute('aria-pressed', n === state.spice ? 'true' : 'false');
      spiceBtns[s].classList.toggle('is-active', n === state.spice);
    }
    $('spice-desc').textContent = t('spice.' + state.spice + '.desc');

    var beep = $('beep-toggle');
    beep.setAttribute('aria-checked', state.beep ? 'true' : 'false');
    $('beep-hint').textContent = state.spice <= 2
      ? t('beep.hintNone')
      : t(state.beep ? 'beep.hintOn' : 'beep.hintOff');
    var bc = $('beep-toggle');
    if (bc) bc.setAttribute('data-beep-active', state.spice <= 2 ? 'false' : 'true');

    var reg = $('regional-toggle');
    reg.setAttribute('aria-checked', state.regional ? 'true' : 'false');
    $('regional-label').textContent = t(state.lang === 'ko' ? 'regional.ko.label' : 'regional.en.label');
    $('regional-hint').textContent = state.lang === 'ko'
      ? t(state.regional ? 'regional.hintKoOn' : 'regional.hintKoOff')
      : t(state.regional ? 'regional.hintEnOn' : 'regional.hintEnOff');

    var themeBtn = $('theme-toggle');
    themeBtn.setAttribute('aria-label', t('nav.theme'));
    themeBtn.setAttribute('title', t('nav.theme'));
    $('theme-icon').textContent = state.theme === 'dark' ? '☀️' : '🌙';
  }

  function updateWordCount() {
    var ta = $('roast-input');
    var v = ta.value.trim();
    var words = v ? v.split(/\s+/).length : 0;
    $('word-count').textContent = t('input.words', { n: words });
  }

  /* ------------------------------------------------------------------ *
   * Presets
   * ------------------------------------------------------------------ */
  function presetForCurrentText() {
    if (!state.loadedPreset) return null;
    var pack = E.PRESETS[state.loadedPreset] && E.PRESETS[state.loadedPreset][state.lang];
    if (!pack) return null;
    var v = $('roast-input').value.trim();
    if (v === pack.v1.trim()) return { name: state.loadedPreset, version: 'v1' };
    if (v === pack.v2.trim()) return { name: state.loadedPreset, version: 'v2' };
    return null;
  }

  function updateV2Button() {
    var m = presetForCurrentText();
    var btn = $('btn-v2');
    btn.hidden = !(m && m.version === 'v1');
    var chips = document.querySelectorAll('[data-preset]');
    for (var i = 0; i < chips.length; i++) {
      chips[i].classList.toggle('is-active', !!(m && chips[i].getAttribute('data-preset') === m.name));
    }
  }

  function loadPreset(name) {
    var pack = E.PRESETS[name] && E.PRESETS[name][state.lang];
    if (!pack) return;
    state.loadedPreset = name;
    $('roast-input').value = pack.v1;
    updateWordCount();
    updateV2Button();
    setStatus(t('status.preset'));
    showToast(t('status.preset'));
  }

  function loadV2() {
    var m = presetForCurrentText();
    if (!m) return;
    var pack = E.PRESETS[m.name][state.lang];
    $('roast-input').value = pack.v2;
    updateWordCount();
    updateV2Button();
    roast({ quiet: true });
    setStatus(t('status.v2loaded'));
  }

  /* ------------------------------------------------------------------ *
   * Roast analysis flow
   * ------------------------------------------------------------------ */
  function roast(opts) {
    opts = opts || {};
    var input = $('roast-input').value;
    if (!input.trim()) {
      setStatus(t('status.noInput'));
      return;
    }
    var result = E.runRoastAnalysis(input, {
      lang: state.lang,
      spice: state.spice,
      beep: state.beep,
      regional: state.regional
    });
    if (!result) {
      setStatus(t('status.noInput'));
      return;
    }
    var sameInput = !!(state.lastResult && state.lastResult.input === result.input);
    state.lastResult = result;
    if (!sameInput) state.personaShown = 12;

    $('roast-results').hidden = false;
    $('roast-results').setAttribute('data-res-score', String(result.overall));
    $('roast-results').setAttribute('data-res-verdict', result.verdict);
    $('roast-results').setAttribute('data-res-lang', result.lang);
    $('roast-results').setAttribute('data-res-spice', String(result.spice));
    $('roast-results').setAttribute('data-res-beep', result.beep ? 'on' : 'off');
    $('roast-results').setAttribute('data-res-regional', result.regional ? 'on' : 'off');
    $('roast-results').setAttribute('data-beat-missing', String(countBeatProblems(result)));
    if (result.quietCheck) {
      $('roast-results').setAttribute('data-quiet-verdict', result.quietCheck.verdict);
      $('roast-results').setAttribute('data-quiet-pass', String(result.quietCheck.passed));
      $('roast-results').setAttribute('data-quiet-beat-missing', String(countQuietBeatProblems(result)));
    }
    if (result.hardGates) {
      var holdCount = 0;
      result.hardGates.forEach(function (g) { if (g.status === 'hold') holdCount++; });
      $('roast-results').setAttribute('data-gates-hold', String(holdCount));
      $('roast-results').setAttribute('data-gates-pass', String(result.hardGates.length - holdCount));
    }

    $('btn-share').disabled = false;
    $('btn-baseline').disabled = false;
    $('btn-run-label').textContent = t('btn.rerun');

    renderSummary();
    renderFunnel();
    renderDims();
    renderQuiet();
    renderGates();
    renderTruths();
    renderFixes();
    renderPersonas();
    renderCompare();
    updateBaselineUI();

    /* preview: ask /api/roast for Bedrock wording; keep the local engine result until (and
     * unless) a validated reply arrives. Any error / 429 / timeout → stay on the local result. */
    $('roast-results').setAttribute('data-wording-source', 'local');
    setSourceBadge('source-badge', 'local');
    requestRoastWording(result);

    if (!opts.quiet) setStatus(t('status.ran'));
  }

  function renderSummary() {
    var r = state.lastResult;
    if (!r) return;
    var ringC = 2 * Math.PI * 52;
    var fg = $('score-ring-fg');
    fg.style.strokeDasharray = ringC.toFixed(2);
    fg.style.strokeDashoffset = (ringC * (1 - r.overall / 100)).toFixed(2);

    $('score-num').textContent = String(r.overall);
    $('score-ring-wrap').setAttribute('aria-label',
      t('results.overall') + ': ' + r.overall + ' / 100 · ' + t('results.verdict.' + r.verdict));

    var card = $('summary-card');
    card.classList.remove('verdict-ship', 'verdict-rework', 'verdict-scrap');
    card.classList.add('verdict-' + r.verdict);

    var badge = $('verdict-badge');
    badge.textContent = t('results.verdict.' + r.verdict);
    badge.className = 'verdict-badge verdict-' + r.verdict;

    $('verdict-line').textContent = r.verdictLine;
  }

  var FUNNEL_KEYS = ['stop', 'finish', 'save', 'click'];

  function renderFunnel() {
    var r = state.lastResult;
    var list = $('funnel-list');
    clear(list);
    FUNNEL_KEYS.forEach(function (k) {
      var val = r.funnel[k];
      var row = el('div', 'funnel-row');
      row.setAttribute('data-funnel', k);
      var name = el('div', 'funnel-name');
      name.appendChild(el('strong', '', t('funnel.' + k)));
      name.appendChild(el('span', '', t('funnel.' + k + 'Sub')));
      var track = el('div', 'funnel-track');
      var fill = el('div', 'funnel-fill');
      fill.style.width = val + '%';
      track.appendChild(fill);
      var v = el('div', 'funnel-val');
      v.appendChild(document.createTextNode(String(val)));
      v.appendChild(el('small', '', '/100'));
      row.appendChild(name);
      row.appendChild(track);
      row.appendChild(v);
      row.setAttribute('aria-label', t('funnel.' + k) + ': ' + val + ' / 100');
      list.appendChild(row);
    });
  }

  var DIM_KEYS = ['clarity', 'hook', 'value', 'trust', 'craft', 'originality'];

  function renderDims() {
    var r = state.lastResult;
    var list = $('dims-list');
    clear(list);
    DIM_KEYS.forEach(function (k) {
      var val = r.dims[k];
      var row = el('div', 'dim-row' + (val < 40 ? ' dim-low' : (val >= 75 ? ' dim-high' : '')));
      row.setAttribute('data-dim', k);
      var name = el('span', 'dim-name', t('dims.' + k));
      var track = el('div', 'dim-track');
      var fill = el('div', 'dim-fill');
      fill.style.width = val + '%';
      track.appendChild(fill);
      var v = el('span', 'dim-val', String(val));
      row.appendChild(name);
      row.appendChild(track);
      row.appendChild(v);
      row.setAttribute('aria-label', t('dims.' + k) + ': ' + val + ' / 100');
      list.appendChild(row);
    });
  }

  function sevKey(sevLabel) {
    if (sevLabel === 'praise') return 'truths.sevPraise';
    return sevLabel === 'high' ? 'truths.sevHigh' : (sevLabel === 'med' ? 'truths.sevMed' : 'truths.sevLow');
  }

  /* ------------------------------------------------------------------ *
   * v0.3 — sound-off check (quietCheck) & hard gates (hardGates[])
   * ------------------------------------------------------------------ */
  function quietVerdictKey(v) {
    return v === 'pass' ? 'quiet.pass' : (v === 'warn' ? 'quiet.warn' : 'quiet.fail');
  }

  function countQuietBeatProblems(result) {
    var missing = 0;
    var q = result.quietCheck;
    if (!q) return 0;
    (q.checks || []).forEach(function (c) {
      missing += beatProblemsForItem({ roast: c.roast, evidence: c.evidence, suggestion: c.suggestion, beforeAfter: c.beforeAfter });
    });
    return missing;
  }

  function renderQuiet() {
    var r = state.lastResult;
    if (!r || !r.quietCheck) return;
    var q = r.quietCheck;
    var badge = $('quiet-verdict');
    badge.textContent = t(quietVerdictKey(q.verdict));
    badge.className = 'verdict-badge quiet-' + q.verdict;
    $('quiet-summary').textContent = t('quiet.summary', { pass: q.passed, n: q.total });

    var list = $('quiet-checks');
    clear(list);
    q.checks.forEach(function (c) {
      var item = el('article', 'quiet-item quiet-' + c.verdict);
      item.setAttribute('data-quiet', c.key);
      item.setAttribute('data-quiet-verdict', c.verdict);
      item.setAttribute('data-quiet-score', String(c.score));
      item.setAttribute('data-beat-card', 'quiet');

      var head = el('div', 'quiet-head');
      head.appendChild(el('span', 'gate-badge gate-' + c.verdict, t(quietVerdictKey(c.verdict))));
      head.appendChild(el('h3', 'quiet-title', c.title));
      head.appendChild(el('span', 'quiet-score', c.score + '/100'));
      item.appendChild(head);
      item.appendChild(el('p', 'quiet-detail', c.detail));

      appendBeat(item, 'roast', 'beat.roast', { text: c.roast || '', compact: true });
      appendBeat(item, 'evidence', 'beat.evidence', {
        quote: (c.evidence && c.evidence.quote) || '',
        found: (c.evidence && c.evidence.found) || [],
        missing: (c.evidence && c.evidence.missing) || [],
        compact: true
      });
      appendBeat(item, 'fix', 'beat.fix', { suggestion: c.suggestion || '', beforeAfter: c.beforeAfter || {} });
      list.appendChild(item);
    });
  }

  function renderGates() {
    var r = state.lastResult;
    if (!r || !r.hardGates) return;
    var list = $('gates-list');
    clear(list);
    var passCount = 0;
    r.hardGates.forEach(function (g) {
      if (g.status === 'pass') passCount++;
      var li = el('li', 'gate-item gate-' + g.status);
      li.setAttribute('data-gate', g.key);
      li.setAttribute('data-gate-status', g.status);

      var head = el('div', 'gate-head');
      var ico = el('span', 'gate-ico', g.status === 'pass' ? '✅' : '⚠️');
      ico.setAttribute('aria-hidden', 'true');
      head.appendChild(ico);
      head.appendChild(el('span', 'gate-label', g.label));
      head.appendChild(el('span', 'gate-badge gate-' + g.status, t(g.status === 'pass' ? 'gates.pass' : 'gates.hold')));
      li.appendChild(head);

      li.appendChild(el('p', 'gate-detail', g.detail));
      if (g.status === 'hold' && g.fix) li.appendChild(el('p', 'gate-fix', t('gates.fix') + ': ' + g.fix));
      if (g.count) li.appendChild(el('span', 'gate-count', g.count));
      list.appendChild(li);
    });
    $('gates-summary').textContent = t('gates.summary', { pass: passCount, total: r.hardGates.length });
  }

  /* ------------------------------------------------------------------ *
   * 3-beat building blocks (v0.2)
   *   🔥 roast  →  🎯 evidence (quote)  →  🛠️ suggestion + Before → After
   * ------------------------------------------------------------------ */
  function appendBeforeAfter(parent, ba) {
    ba = ba || {};
    var box = el('div', 'ba');
    box.setAttribute('data-beat', 'before-after');
    var rowB = el('div', 'ba-row ba-before');
    rowB.appendChild(el('span', 'ba-tag ba-tag-before', t('beat.before')));
    rowB.appendChild(el('span', 'ba-text ba-text-before', ba.before || ''));
    var arrow = el('div', 'ba-arrow', '↓');
    arrow.setAttribute('aria-hidden', 'true');
    var rowA = el('div', 'ba-row ba-after');
    rowA.appendChild(el('span', 'ba-tag ba-tag-after', t('beat.after')));
    rowA.appendChild(el('span', 'ba-text ba-text-after', ba.after || ''));
    box.appendChild(rowB);
    box.appendChild(arrow);
    box.appendChild(rowA);
    parent.appendChild(box);
    return box;
  }

  function appendBeat(parent, kind, labelKey, opts) {
    opts = opts || {};
    var beatName = kind === 'fix' ? 'suggestion' : kind;
    var wrap = el('div', 'beat beat-' + kind + (opts.compact ? ' beat-compact' : ''));
    wrap.setAttribute('data-beat', beatName);
    wrap.appendChild(el('span', 'beat-label', t(labelKey)));
    if (kind === 'roast') {
      wrap.appendChild(el('p', 'beat-text beat-roast-text', opts.text || ''));
    } else if (kind === 'evidence') {
      if (opts.quote) wrap.appendChild(el('blockquote', 'beat-quote', '“' + opts.quote + '”'));
      var found = opts.found || [];
      var missing = opts.missing || [];
      if (found.length || missing.length) {
        var ev = el('div', 'evidence-row');
        if (found.length) {
          ev.appendChild(el('span', 'evidence-label', t('truths.found')));
          found.forEach(function (f) { ev.appendChild(el('span', 'ev-chip', f)); });
        }
        if (missing.length) {
          ev.appendChild(el('span', 'evidence-label', t('truths.missing')));
          missing.forEach(function (m) { ev.appendChild(el('span', 'ev-chip ev-missing', t('ev.' + m))); });
        }
        wrap.appendChild(ev);
      }
    } else {
      wrap.appendChild(el('p', 'beat-text beat-fix-text', opts.suggestion || ''));
      appendBeforeAfter(wrap, opts.beforeAfter || {});
    }
    parent.appendChild(wrap);
    return wrap;
  }

  function beatProblemsForItem(it) {
    var missing = 0;
    function bad(x) { return !x || (typeof x === 'string' && !x.trim()); }
    if (bad(it.roast)) missing++;
    if (!it.evidence || bad(it.evidence.quote)) missing++;
    if (bad(it.suggestion)) missing++;
    if (!it.beforeAfter || bad(it.beforeAfter.before) || bad(it.beforeAfter.after)) missing++;
    return missing;
  }

  function countBeatProblems(result) {
    var missing = 0;
    (result.truths || []).forEach(function (t) { missing += beatProblemsForItem(t); });
    (result.fixes || []).forEach(function (f) { missing += beatProblemsForItem(f); });
    (result.personas || []).forEach(function (p) {
      var fake = { roast: p.roast, evidence: { quote: p.evidenceQuote }, suggestion: p.suggestion, beforeAfter: p.beforeAfter };
      missing += beatProblemsForItem(fake);
    });
    return missing;
  }

  function countFineBeatProblems(result) {
    var missing = 0;
    (result.flags || []).forEach(function (f) {
      var fake = { roast: f.roast, evidence: { quote: f.evidenceQuote }, suggestion: f.suggestion, beforeAfter: f.beforeAfter };
      missing += beatProblemsForItem(fake);
    });
    return missing;
  }

  function renderTruths() {
    var r = state.lastResult;
    var list = $('truths-list');
    clear(list);
    r.truths.forEach(function (item) {
      var li = el('li', 'truth-item' + (item.praise ? ' truth-praise' : ''));
      li.setAttribute('data-issue', item.key);
      li.setAttribute('data-beat-card', 'truth');
      li.setAttribute('data-praise', item.praise ? 'true' : 'false');
      li.appendChild(el('span', 'truth-rank', String(item.rank)));

      var body = el('div', 'truth-body');
      var head = el('div', 'truth-head');
      head.appendChild(el('span', 'sev-badge sev-' + item.sevLabel, t(sevKey(item.sevLabel))));
      head.appendChild(el('span', 'truth-title', item.title));
      body.appendChild(head);

      appendBeat(body, 'roast', item.praise ? 'beat.roastPraise' : 'beat.roast', { text: item.roast || item.line });
      appendBeat(body, 'evidence', 'beat.evidence', {
        quote: (item.evidence && item.evidence.quote) || '',
        found: (item.evidence && item.evidence.found) || [],
        missing: (item.evidence && item.evidence.missing) || []
      });
      appendBeat(body, 'fix', 'beat.fix', { suggestion: item.suggestion || '', beforeAfter: item.beforeAfter || {} });

      li.appendChild(body);
      list.appendChild(li);
    });
  }

  function renderFixes() {
    var r = state.lastResult;
    var list = $('fixes-list');
    clear(list);
    r.fixes.forEach(function (f) {
      var isPraise = String(f.key).indexOf('praise-') === 0;
      var li = el('li', 'fix-item');
      li.setAttribute('data-fix', f.key);
      li.setAttribute('data-beat-card', 'fix');
      li.appendChild(el('span', 'fix-num', String(f.rank)));
      var body = el('div', 'fix-body');
      body.appendChild(el('div', 'fix-title', f.title || ''));
      appendBeat(body, 'roast', isPraise ? 'beat.roastPraise' : 'beat.roast', { text: f.roast || '', compact: true });
      appendBeat(body, 'evidence', 'beat.evidence', { quote: (f.evidence && f.evidence.quote) || '', compact: true });
      appendBeat(body, 'fix', 'beat.fix', { suggestion: f.suggestion || f.text || '', beforeAfter: f.beforeAfter || {} });
      li.appendChild(body);
      list.appendChild(li);
    });
  }

  /* ------------------------------------------------------------------ *
   * Personas
   * ------------------------------------------------------------------ */
  function renderPersonaChips() {
    var r = state.lastResult;
    var row = $('persona-chips');
    clear(row);
    var counts = {};
    r.personas.forEach(function (p) { counts[p.group] = (counts[p.group] || 0) + 1; });

    function makeChip(key, label, count) {
      var b = el('button', 'filter-chip');
      b.type = 'button';
      b.setAttribute('data-group', key);
      b.setAttribute('aria-pressed', state.personaGroup === key ? 'true' : 'false');
      b.appendChild(document.createTextNode(label));
      b.appendChild(el('span', 'count', String(count)));
      return b;
    }

    row.appendChild(makeChip('all', t('persona.all'), r.personas.length));
    Object.keys(C.groups).forEach(function (g) {
      var label = C.groups[g].emoji + ' ' + C.groups[g][state.lang];
      row.appendChild(makeChip(g, label, counts[g] || 0));
    });
  }

  function renderPersonas() {
    var r = state.lastResult;
    if (!r) return;
    renderPersonaChips();

    var q = state.personaQuery.trim().toLowerCase();
    var filtered = r.personas.filter(function (p) {
      if (state.personaGroup !== 'all' && p.group !== state.personaGroup) return false;
      if (!q) return true;
      var hay = (p.name + ' ' + p.role + ' ' + p.groupLabel + ' ' + p.review).toLowerCase();
      return hay.indexOf(q) !== -1;
    });

    var shown = Math.min(state.personaShown, filtered.length);
    $('persona-count').textContent = t('persona.showing', { shown: shown, total: filtered.length });

    var grid = $('persona-grid');
    clear(grid);
    if (!filtered.length) {
      grid.appendChild(el('div', 'persona-empty', t('persona.empty')));
    } else {
      filtered.slice(0, state.personaShown).forEach(function (p) {
        var card = el('article', 'persona-card');
        card.setAttribute('data-persona-id', p.id);
        card.setAttribute('data-group', p.group);
        card.setAttribute('data-tier', p.tier);

        var top = el('div', 'persona-top');
        var av = el('span', 'persona-avatar', p.emoji);
        av.setAttribute('aria-hidden', 'true');
        top.appendChild(av);

        var idBox = el('div', 'persona-id');
        idBox.appendChild(el('div', 'persona-name', p.name));
        idBox.appendChild(el('div', 'persona-group', p.groupLabel + ' · ' + p.role));
        top.appendChild(idBox);

        var sc = el('span', 'persona-score tier-' + p.tier, p.score + '/100');
        sc.setAttribute('aria-label', t('persona.score') + ' ' + p.score + ' / 100');
        top.appendChild(sc);

        card.appendChild(top);
        appendBeat(card, 'roast', 'beat.roast', { text: p.roast || p.review, compact: true });
        appendBeat(card, 'evidence', 'beat.evidence', { quote: p.evidenceQuote || '', compact: true });
        appendBeat(card, 'fix', 'beat.fix', { suggestion: p.suggestion || '', beforeAfter: p.beforeAfter || {}, compact: true });
        card.setAttribute('data-beat-card', 'persona');
        grid.appendChild(card);
      });
    }

    var more = $('persona-more');
    more.hidden = shown >= filtered.length;
    more.textContent = t('persona.more');
  }

  /* ------------------------------------------------------------------ *
   * Baseline & Compare
   * ------------------------------------------------------------------ */
  function updateBaselineUI() {
    var hasBaseline = !!state.baseline;
    $('btn-baseline').disabled = !state.lastResult;
    $('btn-baseline-label').textContent = hasBaseline ? t('btn.baselineSaved') : t('btn.saveBaseline');
    $('btn-compare').disabled = !hasBaseline;
    $('btn-compare').setAttribute('aria-expanded', state.showCompare ? 'true' : 'false');
  }

  function saveBaseline() {
    if (!state.lastResult) {
      roast({ quiet: true });
    }
    if (!state.lastResult) return;
    state.baseline = { result: state.lastResult, input: state.lastResult.input };
    state.showCompare = false;
    updateBaselineUI();
    renderCompare();
    setStatus(t('status.baselineSaved', { score: state.lastResult.overall }));
  }

  function toggleCompare() {
    if (!state.baseline) {
      setStatus(t('compare.noBaseline'));
      return;
    }
    state.showCompare = !state.showCompare;
    updateBaselineUI();
    renderCompare();
    if (state.showCompare) {
      setStatus(t('status.compareOn'));
      var panel = $('compare-panel');
      if (panel && panel.scrollIntoView) {
        try { panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (e) { /* noop */ }
      }
    } else {
      setStatus(t('status.compareOff'));
    }
  }

  function renderCompare() {
    var panel = $('compare-panel');
    var body = $('compare-body');
    if (!panel || !body) return;
    if (!state.showCompare || !state.baseline || !state.lastResult) {
      panel.hidden = true;
      return;
    }
    panel.hidden = false;
    clear(body);

    var a = state.baseline.result;
    var b = state.lastResult;
    var sameInput = state.baseline.input === b.input;

    var head = el('div', 'block-head');
    head.appendChild(el('span', 'compare-pill' + (sameInput ? '' : ' changed'), t(sameInput ? 'compare.inputSame' : 'compare.inputChanged')));
    body.appendChild(head);

    var wrap = el('div', 'compare-scroll');
    var table = el('table', 'compare-table');
    var thead = document.createElement('thead');
    var htr = document.createElement('tr');
    ['', t('compare.baseline'), t('compare.current'), t('compare.delta')].forEach(function (txt, i) {
      var th = document.createElement('th');
      th.scope = 'col';
      th.textContent = txt;
      if (i === 0) th.setAttribute('aria-label', 'Metric');
      htr.appendChild(th);
    });
    thead.appendChild(htr);
    table.appendChild(thead);

    var tbody = document.createElement('tbody');
    var anyChange = false;

    function addRow(label, v1, v2, diff, unit, opts) {
      opts = opts || {};
      if (diff !== 0) anyChange = true;
      var tr = document.createElement('tr');
      if (opts.sep) tr.className = 'compare-sep';
      tr.setAttribute('data-compare-row', opts.key || '');
      tr.appendChild(el('td', '', label));
      tr.appendChild(el('td', '', v1));
      tr.appendChild(el('td', '', v2));
      var dm = deltaMeta(diff, unit);
      var td = el('td', 'delta ' + dm.cls, dm.text);
      td.setAttribute('data-delta', String(diff));
      tr.appendChild(td);
      tbody.appendChild(tr);
    }

    /* overall */
    addRow(t('compare.overall'), String(a.overall), String(b.overall), b.overall - a.overall, t('compare.points'), { key: 'overall' });

    /* verdict */
    var vtr = document.createElement('tr');
    vtr.setAttribute('data-compare-row', 'verdict');
    vtr.appendChild(el('td', '', t('compare.verdict')));
    vtr.appendChild(el('td', '', t('results.verdict.' + a.verdict)));
    vtr.appendChild(el('td', '', t('results.verdict.' + b.verdict)));
    var changed = a.verdict !== b.verdict;
    vtr.appendChild(el('td', 'delta ' + (changed ? 'delta-pos' : 'delta-zero'), changed ? '→' : '—'));
    tbody.appendChild(vtr);

    /* funnel */
    FUNNEL_KEYS.forEach(function (k, i) {
      addRow(t('funnel.' + k), String(a.funnel[k]), String(b.funnel[k]), b.funnel[k] - a.funnel[k], t('funnel.' + k), {
        key: 'funnel-' + k,
        sep: i === 0
      });
    });

    /* dims */
    DIM_KEYS.forEach(function (k, i) {
      addRow(t('dims.' + k), String(a.dims[k]), String(b.dims[k]), b.dims[k] - a.dims[k], '', {
        key: 'dim-' + k,
        sep: i === 0
      });
    });

    table.appendChild(tbody);
    wrap.appendChild(table);
    body.appendChild(wrap);

    if (!anyChange) {
      body.appendChild(el('p', 'compare-note', t('compare.unchanged')));
    }
  }

  /* ------------------------------------------------------------------ *
   * Share card
   * ------------------------------------------------------------------ */
  function buildShareText() {
    var r = state.lastResult;
    var lines = [];
    lines.push('🔥 RoastPanel — ' + t('results.panelLabel'));
    lines.push(t('results.overall') + ': ' + r.overall + '/100 · ' + t('compare.verdict') + ': ' + t('results.verdict.' + r.verdict));
    var regLabel = state.lang === 'ko' ? t('regional.ko.label') : t('regional.en.label');
    lines.push(t('spice.' + r.spice) + ' · ' + (state.lang === 'ko' ? 'KO' : 'EN') + ' · ' + regLabel + ': ' +
      (r.regional ? t('regional.on') : t('regional.off')) + ' · ' + t('beep.label') + ': ' +
      (r.beep ? t('regional.on') : t('regional.off')));
    lines.push(t('funnel.title') + ' (' + t('funnel.sub') + '): ' +
      FUNNEL_KEYS.map(function (k) { return t('funnel.' + k) + ' ' + r.funnel[k]; }).join(' · '));
    if (r.quietCheck) {
      lines.push(t('quiet.title') + ': ' + t(quietVerdictKey(r.quietCheck.verdict)) + ' (' +
        t('quiet.summary', { pass: r.quietCheck.passed, n: r.quietCheck.total }) + ')');
      r.quietCheck.checks.forEach(function (c) {
        lines.push('   ' + t(quietVerdictKey(c.verdict)) + ' · ' + c.title + ' — ' + c.roast);
      });
    }
    if (r.hardGates) {
      var gatePass = 0;
      r.hardGates.forEach(function (g) { if (g.status === 'pass') gatePass++; });
      lines.push(t('gates.title') + ': ' + t('gates.summary', { pass: gatePass, total: r.hardGates.length }));
      r.hardGates.forEach(function (g) {
        lines.push('   ' + (g.status === 'pass' ? t('gates.pass') : t('gates.hold')) + ' · ' + g.label + ' — ' + g.detail);
      });
    }
    lines.push('');
    lines.push(t('truths.title') + '  ·  ' + t('beat.legend'));
    r.truths.forEach(function (item) {
      lines.push(item.rank + '. [' + t(sevKey(item.sevLabel)) + '] ' + item.title);
      lines.push('   🔥 ' + item.roast);
      lines.push('   🎯 “' + ((item.evidence && item.evidence.quote) || '') + '”');
      lines.push('   🛠️ ' + item.suggestion);
      lines.push('   Before: ' + (item.beforeAfter ? item.beforeAfter.before : ''));
      lines.push('   After: ' + (item.beforeAfter ? item.beforeAfter.after : ''));
    });
    lines.push('');
    lines.push(t('fixes.title') + ':');
    r.fixes.forEach(function (f) { lines.push(f.rank + '. ' + f.text); });
    lines.push('');
    lines.push('— ' + t('footer.note'));
    return lines.join('\n');
  }

  function openShare() {
    if (!state.lastResult) return;
    $('share-text').textContent = buildShareText();
    $('share-copy').textContent = t('share.copy');
    var dlg = $('share-dialog');
    if (dlg && typeof dlg.showModal === 'function') {
      if (!dlg.open) dlg.showModal();
    } else if (dlg) {
      dlg.setAttribute('open', '');
    }
    $('share-copy').focus();
  }

  function closeShare() {
    var dlg = $('share-dialog');
    if (!dlg) return;
    if (typeof dlg.close === 'function' && dlg.open) dlg.close();
    else dlg.removeAttribute('open');
  }

  function copyShare() {
    var text = $('share-text').textContent || '';
    var done = function (ok) {
      if (ok) {
        $('share-copy').textContent = t('share.copied');
        setStatus(t('status.copied'));
        showToast(t('status.copied'));
      } else {
        setStatus(t('status.copyFail'));
        showToast(t('status.copyFail'));
      }
    };
    var fallback = function () {
      var ok = false;
      try {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.top = '-1000px';
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand('copy');
        document.body.removeChild(ta);
      } catch (e) { ok = false; }
      done(ok);
    };
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { done(true); }, fallback);
      } else {
        fallback();
      }
    } catch (e) {
      fallback();
    }
  }

  /* ------------------------------------------------------------------ *
   * FinePrint Check
   * ------------------------------------------------------------------ */
  function setFpStatus(text) {
    var n = $('fp-status');
    if (n) n.textContent = text || '';
  }

  function loadFinePreset(name) {
    var pack = E.FINE_PRESETS[name];
    if (!pack) return;
    $('fp-input').value = pack[state.lang];
    $('fp-uses-ai').checked = (name === 'caption');
    var chips = document.querySelectorAll('[data-fp-preset]');
    for (var i = 0; i < chips.length; i++) {
      chips[i].classList.toggle('is-active', chips[i].getAttribute('data-fp-preset') === name);
    }
    setFpStatus(t(name === 'tos' ? 'fine.tosLoaded' : 'fine.captionLoaded'));
  }

  function runFine(opts) {
    opts = opts || {};
    var text = $('fp-input').value;
    if (!text.trim()) {
      setFpStatus(t('fine.empty'));
      return;
    }
    var res = E.runFinePrintCheck(text, {
      lang: state.lang,
      regional: state.regional,
      usesAI: $('fp-uses-ai').checked,
      spice: state.spice,
      beep: state.beep
    });
    state.fineResult = res;
    $('fp-results').hidden = false;
    $('fp-results').setAttribute('data-risk', String(res.risk));
    $('fp-results').setAttribute('data-level', res.level);
    $('fp-results').setAttribute('data-fp-spice', String(res.spice));
    $('fp-results').setAttribute('data-fp-beep', res.beep ? 'on' : 'off');
    $('fp-results').setAttribute('data-beat-missing', String(countFineBeatProblems(res)));
    $('fp-results').setAttribute('data-wording-source', 'local');
    $('fp-run-label').textContent = t('fine.rerun');
    renderFine();
    setSourceBadge('fp-source-badge', 'local');
    requestFineWording(res, text);
    if (!opts.quiet) setFpStatus(t('status.fineRan', { n: res.flags.length }));
  }

  function renderFine() {
    var r = state.fineResult;
    if (!r) return;

    $('fp-risk-num').textContent = String(r.risk);
    var gauge = document.querySelector('.risk-gauge');
    gauge.className = 'risk-gauge level-' + r.level;
    gauge.style.setProperty('--risk', String(r.risk));

    var badge = $('fp-level-badge');
    badge.textContent = t('fine.' + r.level);
    badge.className = 'verdict-badge level-' + r.level;

    $('fp-counts').textContent = t('fine.counts', { h: r.counts.high, m: r.counts.med, l: r.counts.low }) +
      ' · ' + t('fine.flags', { n: r.flags.length });

    var box = $('fp-summary-box');
    clear(box);

    var plainBox = el('div', 'fp-box fp-box-plain');
    plainBox.appendChild(el('h3', '', t('fine.summary')));
    if (r.flags.length) {
      var ul = document.createElement('ul');
      r.summary.forEach(function (s) { ul.appendChild(el('li', '', s)); });
      plainBox.appendChild(ul);
    } else {
      plainBox.appendChild(el('p', '', t('fine.noFlags')));
    }
    box.appendChild(plainBox);

    if (r.regional && r.regionalSummary && r.regionalSummary.length) {
      var regBox = el('div', 'fp-box fp-box-regional');
      regBox.appendChild(el('h3', '', t(state.lang === 'ko' ? 'fine.summaryChung' : 'fine.summaryMidwest')));
      var rul = document.createElement('ul');
      r.regionalSummary.forEach(function (s) { rul.appendChild(el('li', '', s)); });
      regBox.appendChild(rul);
      box.appendChild(regBox);
    }

    var flagsBox = $('fp-flags');
    clear(flagsBox);
    if (!r.flags.length) {
      flagsBox.appendChild(el('div', 'fp-empty', t('fine.noFlags')));
      return;
    }

    r.flags.forEach(function (f) {
      var card = el('article', 'fp-flag sev-border-' + f.severity.toLowerCase());
      card.setAttribute('data-flag-key', f.key);
      card.setAttribute('data-severity', f.severity);
      card.setAttribute('data-beat-card', 'fineprint');

      var head = el('div', 'fp-flag-head');
      head.appendChild(el('span', 'sev-badge sev-' + f.severity.toLowerCase(), f.severity));
      head.appendChild(el('h3', 'fp-flag-title', f.title));
      card.appendChild(head);

      appendBeat(card, 'roast', 'beat.roast', { text: f.roast || '' });
      appendBeat(card, 'evidence', 'beat.evidence', { quote: f.evidenceQuote || '' });

      var whyField = el('div', 'fp-field');
      whyField.appendChild(el('span', 'fp-field-label', t('fine.why')));
      whyField.appendChild(el('p', 'fp-field-text', f.why));
      card.appendChild(whyField);

      var plain = el('div', 'fp-plain');
      plain.appendChild(el('span', 'fp-field-label', t('fine.plain')));
      plain.appendChild(el('p', 'fp-field-text', f.plain));
      card.appendChild(plain);

      if (f.regionalText) {
        var reg = el('div', 'fp-regional');
        reg.appendChild(el('span', 'fp-field-label', t(state.lang === 'ko' ? 'fine.chung' : 'fine.midwest')));
        reg.appendChild(el('p', 'fp-field-text', f.regionalText));
        card.appendChild(reg);
      }

      appendBeat(card, 'fix', 'beat.fix', { suggestion: f.suggestion || f.fix || '', beforeAfter: f.beforeAfter || {} });

      flagsBox.appendChild(card);
    });
  }

  /* ------------------------------------------------------------------ *
   * preview — Bedrock wording via /api/roast & /api/fineprint.
   * The deterministic engine result is rendered first and stays as the fallback:
   * only a 2xx { ok:true, source:'bedrock', result } reply replaces the wording.
   * Opened over file:// (or if fetch is unavailable) no request is made at all.
   * ------------------------------------------------------------------ */
  var AI_CACHE_KEY = 'roastpanel.ai.preview.v1';
  var AI_TTL_MS = 6 * 60 * 60 * 1000;
  var aiRoastSeq = 0;
  var aiFineSeq = 0;

  function aiEnabled() {
    return typeof fetch === 'function' && typeof location !== 'undefined' &&
      (location.protocol === 'http:' || location.protocol === 'https:');
  }

  function shortModel(id) {
    return String(id || '').replace(/^[a-z]+\./, '').replace(/:0$/, '');
  }

  function setSourceBadge(id, source, model) {
    var badge = $(id);
    if (!badge) return;
    var isBedrock = source === 'bedrock';
    var isFallback = source === 'fallback';
    var key = isBedrock ? 'source.bedrock' : 'source.local';
    var label = t(key);
    if (isBedrock && model) label += ' · ' + shortModel(model);
    if (isFallback) label += ' · ' + t('source.fallback');
    badge.textContent = label;
    badge.title = t('source.hint') + (model ? ' (' + model + ')' : '');
    badge.classList.toggle('source-bedrock', isBedrock);
    badge.classList.toggle('source-fallback', isFallback);
    badge.setAttribute('data-wording-state', source || 'local');
  }

  function aiCacheGet(key) {
    try {
      if (!window.localStorage) return null;
      var raw = window.localStorage.getItem(AI_CACHE_KEY);
      if (!raw) return null;
      var box = JSON.parse(raw);
      var hit = box[key];
      if (!hit || !hit.value || hit.expires < Date.now()) return null;
      return hit.value;
    } catch (e) { return null; }
  }

  function aiCacheSet(key, value) {
    try {
      if (!window.localStorage) return;
      var raw = window.localStorage.getItem(AI_CACHE_KEY);
      var box = raw ? JSON.parse(raw) : {};
      var now = Date.now();
      Object.keys(box).forEach(function (k) { if (!box[k].value || box[k].expires < now) delete box[k]; });
      box[key] = { value: value, expires: now + AI_TTL_MS };
      var keys = Object.keys(box);
      if (keys.length > 30) delete box[keys[0]];
      window.localStorage.setItem(AI_CACHE_KEY, JSON.stringify(box));
    } catch (e) { /* storage unavailable — no cache */ }
  }

  function fnv(text) {
    var h = 2166136261;
    var s = String(text || '');
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0).toString(16);
  }

  function requestRoastWording(result) {
    if (!aiEnabled()) return;
    var seq = ++aiRoastSeq;
    var cacheKey = ['roast', result.inputHash, result.lang, result.spice, result.beep ? 1 : 0, result.regional ? 1 : 0].join('|');
    var apply = function (data) {
      if (!data || data.ok !== true || data.source !== 'bedrock' || !data.result) return;
      if (seq !== aiRoastSeq || !state.lastResult) return;
      if (state.lastResult.input !== data.result.input) return;
      if (state.lastResult.lang !== result.lang || state.lastResult.spice !== result.spice ||
          state.lastResult.beep !== result.beep || state.lastResult.regional !== result.regional) return;
      state.lastResult = data.result;
      renderSummary();
      renderFunnel();
      renderDims();
      renderQuiet();
      renderGates();
      renderTruths();
      renderFixes();
      renderPersonas();
      renderCompare();
      $('roast-results').setAttribute('data-wording-source', 'bedrock');
      setSourceBadge('source-badge', 'bedrock', data.model);
    };
    /* Any non-2xx reply, invalid body, timeout or network error keeps the local engine
     * wording and marks the badge as the fallback (never claims Bedrock when it did not answer). */
    var markFallback = function () {
      if (seq !== aiRoastSeq) return;
      var box = $('roast-results');
      if (!box || box.getAttribute('data-wording-source') === 'bedrock') return;
      setSourceBadge('source-badge', 'fallback');
    };
    var cached = aiCacheGet(cacheKey);
    if (cached) { apply(cached); return; }
    var payload = { text: result.input, lang: result.lang, spice: result.spice, beep: result.beep, regional: result.regional };
    try {
      fetch('/api/roast', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }).then(function (res) { return res && res.ok ? res.json() : null; })
        .then(function (data) {
          if (!data || data.ok !== true || data.source !== 'bedrock' || !data.result) { markFallback(); return; }
          aiCacheSet(cacheKey, data);
          apply(data);
          if ($('roast-results').getAttribute('data-wording-source') !== 'bedrock') markFallback();
        })
        .catch(markFallback);
    } catch (e) { markFallback(); }
  }

  function requestFineWording(result, text) {
    if (!aiEnabled()) return;
    var seq = ++aiFineSeq;
    var cacheKey = ['fp', fnv(text), result.lang, result.spice, result.beep ? 1 : 0, result.regional ? 1 : 0, result.usesAI ? 1 : 0].join('|');
    var apply = function (data) {
      if (!data || data.ok !== true || data.source !== 'bedrock' || !data.result) return;
      if (seq !== aiFineSeq || !state.fineResult) return;
      state.fineResult = data.result;
      renderFine();
      $('fp-results').setAttribute('data-wording-source', 'bedrock');
      setSourceBadge('fp-source-badge', 'bedrock', data.model);
    };
    var markFallback = function () {
      if (seq !== aiFineSeq) return;
      var box = $('fp-results');
      if (!box || box.getAttribute('data-wording-source') === 'bedrock') return;
      setSourceBadge('fp-source-badge', 'fallback');
    };
    var cached = aiCacheGet(cacheKey);
    if (cached) { apply(cached); return; }
    var payload = { text: text, lang: result.lang, spice: result.spice, beep: result.beep, regional: result.regional, usesAI: !!result.usesAI };
    try {
      fetch('/api/fineprint', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }).then(function (res) { return res && res.ok ? res.json() : null; })
        .then(function (data) {
          if (!data || data.ok !== true || data.source !== 'bedrock' || !data.result) { markFallback(); return; }
          aiCacheSet(cacheKey, data);
          apply(data);
          if ($('fp-results').getAttribute('data-wording-source') !== 'bedrock') markFallback();
        })
        .catch(markFallback);
    } catch (e) { markFallback(); }
  }

  /* ------------------------------------------------------------------ *
   * Settings switches
   * ------------------------------------------------------------------ */
  function refreshActive() {
    if (state.lastResult) roast({ quiet: true });
    if (state.fineResult && !state.fineResult.empty && $('fp-input').value.trim()) {
      runFine({ quiet: true });
    }
  }

  function setLang(lang) {
    if (lang !== 'en' && lang !== 'ko') return;
    if (state.lang === lang) return;
    var m = presetForCurrentText();
    state.lang = lang;
    if (m) {
      var pack = E.PRESETS[m.name][lang];
      $('roast-input').value = m.version === 'v2' ? pack.v2 : pack.v1;
    }
    var fpActive = document.querySelector('[data-fp-preset].is-active');
    if (fpActive && state.fineResult) {
      var name = fpActive.getAttribute('data-fp-preset');
      $('fp-input').value = E.FINE_PRESETS[name][lang];
    }
    applyStaticI18n();
    renderControls();
    updateWordCount();
    updateV2Button();
    refreshActive();
    setStatus(t(lang === 'ko' ? 'status.langSwitched' : 'status.langEn'));
  }

  function setSpice(n) {
    n = Math.max(1, Math.min(4, n));
    if (state.spice === n) return;
    state.spice = n;
    renderControls();
    refreshActive();
  }

  function toggleBeep() {
    state.beep = !state.beep;
    renderControls();
    refreshActive();
  }

  function toggleRegional() {
    state.regional = !state.regional;
    renderControls();
    refreshActive();
  }

  function toggleTheme() {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = state.theme;
    renderControls();
    showToast(t(state.theme === 'dark' ? 'status.themeDark' : 'status.themeLight'));
  }

  function setTab(tab) {
    if (tab !== 'roast' && tab !== 'fine') return;
    state.tab = tab;
    var tabs = document.querySelectorAll('[role="tab"]');
    for (var i = 0; i < tabs.length; i++) {
      var isThis = tabs[i].getAttribute('data-tab') === tab;
      tabs[i].setAttribute('aria-selected', isThis ? 'true' : 'false');
      tabs[i].setAttribute('tabindex', isThis ? '0' : '-1');
      tabs[i].classList.toggle('is-active', isThis);
    }
    $('panel-roast').hidden = tab !== 'roast';
    $('panel-fine').hidden = tab !== 'fine';
  }

  /* ------------------------------------------------------------------ *
   * Events & init
   * ------------------------------------------------------------------ */
  function bind() {
    document.querySelectorAll('[data-lang]').forEach(function (b) {
      b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); });
    });
    $('theme-toggle').addEventListener('click', toggleTheme);

    document.querySelectorAll('[role="tab"]').forEach(function (b) {
      b.addEventListener('click', function () { setTab(b.getAttribute('data-tab')); });
      b.addEventListener('keydown', function (ev) {
        if (ev.key !== 'ArrowRight' && ev.key !== 'ArrowLeft') return;
        ev.preventDefault();
        var next = b.getAttribute('data-tab') === 'roast' ? 'fine' : 'roast';
        setTab(next);
        $('tab-' + next).focus();
      });
    });

    document.querySelectorAll('[data-spice]').forEach(function (b) {
      b.addEventListener('click', function () { setSpice(Number(b.getAttribute('data-spice'))); });
    });
    $('beep-toggle').addEventListener('click', toggleBeep);
    $('regional-toggle').addEventListener('click', toggleRegional);

    document.querySelectorAll('[data-preset]').forEach(function (b) {
      b.addEventListener('click', function () { loadPreset(b.getAttribute('data-preset')); });
    });

    $('roast-input').addEventListener('input', function () {
      updateWordCount();
      updateV2Button();
    });
    $('btn-run').addEventListener('click', function () { roast(); });
    $('btn-baseline').addEventListener('click', saveBaseline);
    $('btn-compare').addEventListener('click', toggleCompare);
    $('btn-v2').addEventListener('click', loadV2);
    $('btn-share').addEventListener('click', openShare);
    $('compare-hide').addEventListener('click', function () {
      if (state.showCompare) toggleCompare();
    });

    $('persona-search').addEventListener('input', function (ev) {
      state.personaQuery = ev.target.value || '';
      state.personaShown = 12;
      renderPersonas();
    });
    $('persona-chips').addEventListener('click', function (ev) {
      var target = ev.target;
      while (target && target !== this && !target.getAttribute('data-group')) target = target.parentNode;
      if (!target || target === this) return;
      state.personaGroup = target.getAttribute('data-group');
      state.personaShown = 12;
      renderPersonas();
    });
    $('persona-more').addEventListener('click', function () {
      state.personaShown += 12;
      renderPersonas();
    });

    document.querySelectorAll('[data-fp-preset]').forEach(function (b) {
      b.addEventListener('click', function () { loadFinePreset(b.getAttribute('data-fp-preset')); });
    });
    $('fp-run').addEventListener('click', function () { runFine(); });
    $('fp-uses-ai').addEventListener('change', function () {
      if (state.fineResult && $('fp-input').value.trim()) runFine({ quiet: true });
    });

    $('share-copy').addEventListener('click', copyShare);
    $('share-close').addEventListener('click', closeShare);
    $('share-close-x').addEventListener('click', closeShare);
    var dlg = $('share-dialog');
    if (dlg) {
      dlg.addEventListener('click', function (ev) {
        if (ev.target === dlg) closeShare();
      });
    }
  }

  function init() {
    document.documentElement.dataset.theme = state.theme;
    bind();

    /* Default: EN, Lv.3 Brutal Roast, BEEP on, regional off — preload the first preset */
    state.loadedPreset = 'bloated';
    $('roast-input').value = E.PRESETS.bloated.en.v1;

    applyStaticI18n();
    renderControls();
    updateWordCount();
    updateV2Button();
    updateBaselineUI();
    setStatus('');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  /* Expose for tests/debug (read-only-ish) */
  window.RoastPanelApp = { state: state };
})();
