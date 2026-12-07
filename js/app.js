/* ==========================================================
   Building Your First PC: app logic
   - Hash-based page routing (works on GitHub Pages, no server needed)
   - Progress saved in the browser (localStorage)
   - Key-term pop-ups, activities with feedback, final quiz
   ========================================================== */
(function () {
  'use strict';

  const M = window.MODULE;                       // all content lives in content.js
  const app = document.getElementById('app');
  const STORE_KEY = 'byfpc-progress-v1';

  /* ---------- Saved progress (wrapped in try/catch: storage can be blocked) ---------- */
  function loadState() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) return Object.assign(blankState(), JSON.parse(raw));
    } catch (e) { /* private window or blocked storage: start fresh */ }
    return blankState();
  }
  function blankState() { return { visited: {}, done: {}, last: null, quizBest: null, checks: {} }; }
  let state = loadState();
  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
  }
  function markDone(key) {
    if (!state.done[key]) { state.done[key] = true; save(); }
  }

  /* ---------- Lookups ---------- */
  const pages = M.pages;                                   // ordered learning path
  const pageById = {};
  pages.forEach((p, i) => { p.index = i; pageById[p.id] = p; });
  const sectionById = {};
  M.sections.forEach((s, i) => { s.index = i; sectionById[s.id] = s; });
  function sectionPages(sid) { return pages.filter(p => p.section === sid); }

  // How far along a section is: pages visited + activities completed
  function sectionProgress(sid) {
    const ps = sectionPages(sid);
    let total = 0, got = 0;
    ps.forEach(p => {
      total++; if (state.visited[p.id]) got++;
      if (p.activity) { total++; if (state.done[p.activity]) got++; }
    });
    return { total, got, pct: total ? Math.round((got / total) * 100) : 0 };
  }

  const money = n => '$' + Number(n).toLocaleString('en-US');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- Router ---------- */
  const SPECIAL = {
    glossary: renderGlossary,
    sections: renderSections,
    progress: renderProgress,
    checklist: renderChecklistPage,
    about: () => renderStatic(M.staticPages.about),
    references: () => renderStatic(M.staticPages.references)
  };

  function currentId() {
    const h = location.hash.replace(/^#\/?/, '');
    return h || null;
  }

  function route() {
    // Ignore in-page anchors such as the skip link (#main); only #/page hashes are routes
    if (location.hash && !location.hash.startsWith('#/')) return;
    let id = currentId();
    if (!id) { id = pages[0].id; }
    if (SPECIAL[id]) {
      hideStepBar();
      SPECIAL[id]();
      setNav(id);
    } else if (pageById[id]) {
      renderLesson(pageById[id]);
      setNav(null);
    } else {
      renderNotFound();
      setNav(null);
    }
    afterRender();
  }

  function afterRender() {
    window.scrollTo(0, 0);
    const h1 = app.querySelector('h1');
    if (h1) {
      h1.setAttribute('tabindex', '-1');
      document.title = h1.textContent + ' | Building Your First PC';
      // Move focus to the new heading so keyboard and screen-reader users start at the top
      if (!firstLoad) h1.focus({ preventScroll: true });
    }
    firstLoad = false;
  }
  let firstLoad = true;

  function setNav(id) {
    document.querySelectorAll('[data-nav]').forEach(a => {
      if (a.dataset.nav === id) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
  }

  /* ---------- Step bar: progress within the current section ---------- */
  function showStepBar(page) {
    const sec = sectionById[page.section];
    const ps = sectionPages(page.section);
    const pos = ps.indexOf(page) + 1;
    const pct = Math.round((pos / ps.length) * 100);
    document.getElementById('step-bar').hidden = false;
    document.getElementById('step-label').textContent = `${sec.title} · Step ${pos} of ${ps.length}`;
    document.getElementById('step-fill').style.width = pct + '%';
    const bar = document.getElementById('step-progress');
    bar.setAttribute('aria-valuenow', pct);
    bar.setAttribute('aria-valuetext', `Step ${pos} of ${ps.length} in ${sec.title}`);
  }
  function hideStepBar() { document.getElementById('step-bar').hidden = true; }

  /* ---------- Lesson page ---------- */
  function renderLesson(page) {
    const sec = sectionById[page.section];
    state.visited[page.id] = true;
    state.last = page.id;
    save();
    showStepBar(page);

    const obj = sec.objective
      ? `<div class="objective"><span aria-hidden="true">🎯</span><div><strong>Learning objective:</strong> ${sec.objective}</div></div>`
      : '';
    const html = typeof page.html === 'function' ? page.html() : page.html;
    const prev = pages[page.index - 1];
    const next = pages[page.index + 1];
    const endOfSection = !next || next.section !== page.section;

    // Back / Next as two cards: a small label on top, the screen title below
    const pagerCard = (cls, dir, arrowLeft, target, title) => `<a class="pager-card ${cls}" href="#/${target}">
        <span class="pager-dir">${arrowLeft ? '<span aria-hidden="true">← </span>' : ''}${dir}<span class="visually-hidden">:</span>${arrowLeft ? '' : '<span aria-hidden="true"> →</span>'}</span>
        <span class="pager-title">${title}</span></a>`;

    app.innerHTML = `
      <div class="lesson-layout ${page.wide ? 'is-wide' : ''}">
      <article class="content ${page.wide ? 'wide' : ''}">
        ${page.hideEyebrow ? '' : `<p class="eyebrow">Section ${sec.num} · ${sec.title}</p>`}
        <h1>${page.title}</h1>
        ${page.hideObjective ? '' : obj}
        ${html}
        ${endOfSection && next ? `<div class="callout callout-tip"><span class="callout-title">Section complete</span><p>Nice work. Next up: <strong>${sectionById[next.section].title}</strong>. You can also jump anywhere from <a href="#/sections">Sections</a>.</p></div>` : ''}
        <nav class="pager" aria-label="Page navigation">
          ${prev ? pagerCard('pager-prev', 'Back', true, prev.id, prev.title) : '<span class="pager-spacer"></span>'}
          ${next ? pagerCard('pager-next', 'Next', false, next.id, next.title) : pagerCard('pager-next', 'Finished', false, 'progress', 'See my progress')}
        </nav>
      </article>
      ${page.wide ? '' : sectionTocHTML(page, sec)}
      </div>`;
    initActivities(app);
  }

  /* ---------- "In this section" side list (wide screens only, hidden by CSS on smaller ones) ---------- */
  function sectionTocHTML(page, sec) {
    const items = sectionPages(sec.id).map(p => {
      const cur = p === page;
      // A screen counts as done once it was opened and its activity (if any) was finished
      const done = !cur && state.visited[p.id] && (!p.activity || state.done[p.activity]);
      return `<li><a href="#/${p.id}" class="${cur ? 'current' : ''}${done ? ' done' : ''}"${cur ? ' aria-current="page"' : ''}>
        <span class="toc-mark" aria-hidden="true">${done ? '✓' : ''}</span><span class="toc-text">${p.title}${done ? '<span class="visually-hidden"> (done)</span>' : ''}</span></a></li>`;
    }).join('');
    return `<nav class="toc" aria-label="Screens in ${sec.title}">
        <p class="toc-head">Section ${sec.num} of ${M.sections.length}</p>
        <p class="toc-title">${sec.title}</p>
        <ol class="toc-list">${items}</ol>
        <p class="toc-links"><a href="#/sections">All sections</a> · <a href="#/glossary">Glossary</a></p>
      </nav>`;
  }

  function renderNotFound() {
    hideStepBar();
    app.innerHTML = `<article class="content"><h1>Page not found</h1>
      <p>That page doesn't exist. It may have been renamed.</p>
      <p class="btn-row"><a class="btn" href="#/welcome-1">Go to the start</a><a class="btn btn-secondary" href="#/sections">Browse sections</a></p></article>`;
  }

  function renderStatic(html) {
    app.innerHTML = `<article class="content">${typeof html === 'function' ? html() : html}</article>`;
    initActivities(app);
  }

  /* ---------- Sections menu (stacked like the Figma prototype) ---------- */
  function sectionGridHTML() {
    const items = M.sections.map((s, i) => {
      const n = sectionPages(s.id).length;
      const pr = sectionProgress(s.id);
      const first = sectionPages(s.id)[0];
      const state = pr.pct === 100 ? 'done' : pr.got ? 'partial' : '';
      const status = pr.pct === 100 ? 'Complete' : pr.got ? `${pr.pct}% done` : 'Not started';
      const full = (i === M.sections.length - 1 && M.sections.length % 2 === 1) ? ' full' : '';
      return `<li class="${full.trim()}"><a class="section-btn ${state}" href="#/${first.id}">
          <span class="sb-num" aria-hidden="true">${state === 'done' ? '✓' : s.num}</span>
          <span class="sb-text"><span class="sb-title">${s.title}</span>
          <span class="sb-short">${s.short}</span>
          <span class="sb-meta">${n} screen${n > 1 ? 's' : ''} · ${status}</span>
          <span class="sb-bar" aria-hidden="true"><span style="width:${pr.pct}%"></span></span></span>
          <span class="visually-hidden">, section ${s.num} of ${M.sections.length}</span></a></li>`;
    }).join('');
    return `<div class="howto">
        <h2>How to use this module</h2>
        <ul>
          <li>Pick a section below. New to building? Start with <strong>Know Your Components</strong>.</li>
          <li>Use <strong>Next</strong> and <strong>Back</strong> at the bottom of each screen to move between screens.</li>
          <li>Get instant feedback after each practice activity.</li>
          <li>Track your progress with the bar at the top and on <a href="#/progress">My Progress</a>.</li>
        </ul>
      </div>
      <ul class="section-grid" aria-label="Sections">${items}</ul>`;
  }

  function renderSections() {
    app.innerHTML = `<article class="content">
      <h1>What do you want to learn?</h1>
      ${sectionGridHTML()}
      <div class="welcome-actions">
        <a class="btn btn-secondary" href="#/welcome-1">Back</a>
        <a class="btn" href="#/budget-3">Plan My PC</a>
      </div></article>`;
  }

  /* ---------- My Progress ---------- */
  function renderProgress() {
    let total = 0, got = 0;
    const rows = M.sections.map(s => {
      const pr = sectionProgress(s.id);
      total += pr.total; got += pr.got;
      // Compact card: number, title link, bar and status on one tidy row
      return `<li class="card section-card progress-card${pr.pct === 100 ? ' done' : ''}">
        <div class="section-num" aria-hidden="true">${pr.pct === 100 ? '✓' : (s.num || '★')}</div>
        <div class="pc-body">
          <h3><a href="#/${sectionPages(s.id)[0].id}">${s.title}</a></h3>
          <div class="mini-bar" role="img" aria-label="${pr.pct} percent complete"><div class="mini-fill" style="width:${pr.pct}%"></div></div>
        </div>
        ${pr.pct === 100 ? '<span class="status done">✓ Complete</span>' : pr.got ? `<span class="status partial">${pr.pct}%</span>` : '<span class="status new">Not started</span>'}
        </li>`;
    }).join('');
    const overall = total ? Math.round(got / total * 100) : 0;
    const resume = state.last && pageById[state.last] ? pageById[state.last] : pages[0];
    const quiz = state.quizBest == null ? 'Not taken yet' : `${state.quizBest} out of ${M.quiz.length}`;
    app.innerHTML = `<article class="content">
      <p class="eyebrow">Your progress</p>
      <h1>My Progress</h1>
      <p class="lead">Progress only counts what you have actually done: screens you opened and practice activities you finished. It is saved in this browser only.</p>
      <div class="card">
        <p class="total-big">${overall}% complete</p>
        <div class="budget-bar" role="img" aria-label="Overall ${overall} percent complete"><div class="budget-fill" style="width:${overall}%"></div></div>
        <p>Best final-quiz score: <strong>${quiz}</strong></p>
        <p class="btn-row"><a class="btn" href="#/${resume.id}">Resume: ${resume.title}</a></p>
      </div>
      <h2>By section</h2>
      <ul class="progress-grid">${rows}</ul>
      <h2>Start over</h2>
      <p>This clears your progress, quiz score and checklist ticks in this browser.</p>
      <div class="btn-row"><button type="button" class="btn btn-secondary" id="reset-btn">Reset my progress</button></div>
      <div id="reset-confirm" hidden class="callout callout-warn"><p><strong>Are you sure?</strong> This can't be undone.</p>
        <div class="btn-row"><button type="button" class="btn" id="reset-yes">Yes, reset</button><button type="button" class="btn btn-secondary" id="reset-no">Cancel</button></div></div>
    </article>`;
    const conf = document.getElementById('reset-confirm');
    document.getElementById('reset-btn').onclick = () => { conf.hidden = false; document.getElementById('reset-no').focus(); };
    document.getElementById('reset-no').onclick = () => { conf.hidden = true; document.getElementById('reset-btn').focus(); };
    document.getElementById('reset-yes').onclick = () => { state = blankState(); save(); announce('Progress reset.'); renderProgress(); afterRender(); };
  }

  /* ---------- Glossary page with search ---------- */
  function renderGlossary() {
    const entries = Object.entries(M.glossary).sort((a, b) => a[1].term.localeCompare(b[1].term));
    app.innerHTML = `<article class="content">
      <p class="eyebrow">Reference</p>
      <h1>Glossary</h1>
      <p class="lead">Every key term in the module, in plain English. Type to filter the list.</p>
      <label class="block" for="gl-search">Search terms</label>
      <input type="search" id="gl-search" placeholder="e.g. socket, DDR5, PSU" style="width:100%;max-width:420px" aria-describedby="gl-count">
      <p id="gl-count" aria-live="polite" class="lead" style="font-size:.95rem;margin-top:8px"></p>
      <nav class="letter-nav" id="gl-jump" aria-label="Jump to a letter"></nav>
      <div id="gl-list"></div></article>`;
    const list = document.getElementById('gl-list');
    const count = document.getElementById('gl-count');
    const jump = document.getElementById('gl-jump');
    const letterOf = t => /[a-z]/i.test(t[0]) ? t[0].toUpperCase() : '#';   // "12V", "80 Plus" go under 0–9
    function draw(q) {
      q = (q || '').trim().toLowerCase();
      const shown = entries.filter(([k, v]) => !q || v.term.toLowerCase().includes(q) || v.def.toLowerCase().includes(q));
      // Group the terms by first letter, numbers first
      const groups = {};
      shown.forEach(e => { const L = letterOf(e[1].term); (groups[L] = groups[L] || []).push(e); });
      const letters = Object.keys(groups).sort((a, b) => a === '#' ? -1 : b === '#' ? 1 : a.localeCompare(b));
      const name = L => L === '#' ? '0–9' : L;
      const slug = L => L === '#' ? 'num' : L;
      jump.innerHTML = letters.map(L => `<button type="button" class="letter-btn" data-jump="${slug(L)}" aria-label="Jump to ${L === '#' ? 'numbers' : 'letter ' + L}">${name(L)}</button>`).join('');
      list.innerHTML = letters.map(L => `<h2 class="letter" id="gl-${slug(L)}" tabindex="-1">${name(L)}</h2>
        <dl class="glossary-list">${groups[L].map(([k, v]) => `<dt id="term-${k}">${v.term}</dt><dd>${v.def}</dd>`).join('')}</dl>`).join('');
      count.textContent = `${shown.length} of ${entries.length} terms shown`;
    }
    draw('');
    document.getElementById('gl-search').addEventListener('input', e => draw(e.target.value));
    // Letter buttons scroll to that group without changing the page address
    jump.addEventListener('click', e => {
      const b = e.target.closest('[data-jump]');
      if (!b) return;
      const h = document.getElementById('gl-' + b.dataset.jump);
      if (h) { h.scrollIntoView({ block: 'start' }); h.focus({ preventScroll: true }); }
    });
  }

  /* ---------- Checklist page ---------- */
  function renderChecklistPage() {
    app.innerHTML = `<article class="content">
      <p class="eyebrow">Printable tools</p>
      <h1>Compatibility and Build Checklists</h1>
      <p class="lead">Use these before you buy and before you press the power button for the first time. Your ticks are saved in this browser.</p>
      <div class="btn-row no-print">
        <button type="button" class="btn" onclick="window.print()">🖨 Print checklists</button>
        <a class="btn btn-secondary" href="https://pcpartpicker.com/list/" target="_blank" rel="noopener">Open PCPartPicker (new tab)</a>
      </div>
      <div data-activity="checklist:compat"></div>
      <div data-activity="checklist:build"></div>
    </article>`;
    initActivities(app);
  }

  /* ---------- Key-term pop-up ---------- */
  const dlg = document.getElementById('term-dialog');
  let lastTrigger = null;
  function openTerm(key, trigger) {
    const t = M.glossary[key];
    if (!t) return;
    lastTrigger = trigger;
    document.getElementById('term-title').textContent = t.term;
    document.getElementById('term-body').innerHTML = t.def;
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
    document.getElementById('term-close').focus();
  }
  function closeTerm() {
    if (dlg.open) { if (dlg.close) dlg.close(); else dlg.removeAttribute('open'); }
  }
  dlg.addEventListener('close', () => { if (lastTrigger) lastTrigger.focus(); });
  document.getElementById('term-close').addEventListener('click', closeTerm);
  document.getElementById('term-glossary-link').addEventListener('click', closeTerm);
  // Clicking the dark area outside the box closes it (revision: easier to close pop-ups)
  dlg.addEventListener('click', e => {
    const r = dlg.getBoundingClientRect();
    const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    if (!inside) closeTerm();
  });
  document.addEventListener('click', e => {
    const b = e.target.closest('.term');
    if (b) { e.preventDefault(); openTerm(b.dataset.term, b); }
  });

  /* ---------- Screen-reader announcements ---------- */
  function announce(msg) {
    const a = document.getElementById('sr-announcer');
    a.textContent = '';
    setTimeout(() => { a.textContent = msg; }, 50);
  }

  /* ==========================================================
     Activities: each placeholder <div data-activity="type:id">
     ========================================================== */
  function initActivities(root) {
    root.querySelectorAll('[data-activity]').forEach(el => {
      const [type, id] = el.dataset.activity.split(':');
      // Built-in activity types first, then any extra types a lesson file registers
      const fn = ACTIVITIES[type] || (M.customActivities && M.customActivities[type]);
      if (fn) fn(el, id);
    });
  }

  function activityShell(key, tag, title, intro) {
    return `<section class="activity" aria-labelledby="h-${key.replace(/[:]/g, '-')}">
      <div class="activity-head"><span class="activity-tag">${tag}</span>
      <span class="done-slot">${state.done[key] ? '<span class="done-badge">✓ Completed</span>' : ''}</span></div>
      <h2 id="h-${key.replace(/[:]/g, '-')}">${title}</h2>${intro ? `<p>${intro}</p>` : ''}<div class="activity-body"></div></section>`;
  }
  function setDoneBadge(el, key) {
    markDone(key);
    const slot = el.querySelector('.done-slot');
    if (slot) slot.innerHTML = '<span class="done-badge">✓ Completed</span>';
  }

  const ACTIVITIES = {};

  /* ----- Section menu inside a lesson page ----- */
  ACTIVITIES.sectiongrid = function (el) { el.innerHTML = sectionGridHTML(); };

  /* ----- Multiple-choice knowledge checks with per-answer feedback ----- */
  ACTIVITIES.mcq = function (el, id) {
    const set = M.mcq[id];
    const key = 'mcq:' + id;
    el.innerHTML = activityShell(key, set.tag || 'Knowledge check', set.title, set.intro);
    const body = el.querySelector('.activity-body');
    const solved = set.questions.map(() => false);
    body.innerHTML = set.questions.map((q, qi) => `
      <fieldset>
        <legend>${qi + 1}. ${q.q}</legend>
        ${q.options.map((o, oi) => `<label class="choice"><input type="radio" name="${id}-${qi}" value="${oi}"><span>${o.t}</span></label>`).join('')}
        <button type="button" class="btn btn-small" data-check="${qi}">Check answer</button>
        <div class="feedback" role="status" aria-live="polite" id="${id}-fb-${qi}"></div>
      </fieldset>`).join('');
    body.querySelectorAll('[data-check]').forEach(btn => {
      btn.addEventListener('click', () => {
        const qi = +btn.dataset.check;
        const q = set.questions[qi];
        const picked = body.querySelector(`input[name="${id}-${qi}"]:checked`);
        const fb = document.getElementById(`${id}-fb-${qi}`);
        if (!picked) {
          fb.className = 'feedback show info';
          fb.innerHTML = 'Choose an answer first, then select <em>Check answer</em>.';
          return;
        }
        const o = q.options[+picked.value];
        fb.className = 'feedback show ' + (o.ok ? 'good' : 'bad');
        fb.innerHTML = `<strong>${o.ok ? '✓ Correct.' : '✗ Not quite.'}</strong>${o.fb}${o.ok ? '' : ' Try another answer.'}`;
        if (o.ok) solved[qi] = true;
        if (solved.every(Boolean)) setDoneBadge(el, key);
      });
    });
  };

  /* ----- Matching: pick the part that does each job ----- */
  ACTIVITIES.match = function (el, id) {
    const set = M.match[id];
    const key = 'match:' + id;
    el.innerHTML = activityShell(key, 'Practice', set.title, set.intro);
    const body = el.querySelector('.activity-body');
    body.innerHTML = set.items.map((it, i) => `
      <div class="match-row">
        <label for="${id}-m${i}">${i + 1}. ${it.job}</label>
        <select id="${id}-m${i}"><option value="">Choose a part…</option>${set.choices.map(c => `<option>${c}</option>`).join('')}</select>
        <div class="mark" id="${id}-mk${i}" aria-live="polite"></div>
      </div>`).join('') + `<div class="btn-row"><button type="button" class="btn" id="${id}-go">Check my answers</button></div>
      <div class="feedback" role="status" aria-live="polite" id="${id}-sum"></div>`;
    document.getElementById(`${id}-go`).onclick = () => {
      let right = 0;
      set.items.forEach((it, i) => {
        const v = document.getElementById(`${id}-m${i}`).value;
        const mk = document.getElementById(`${id}-mk${i}`);
        if (v === it.answer) { right++; mk.className = 'mark good'; mk.textContent = '✓ Correct. ' + it.why; }
        else if (!v) { mk.className = 'mark bad'; mk.textContent = 'Pick a part for this one.'; }
        else { mk.className = 'mark bad'; mk.textContent = `✗ Not the ${v}. Hint: ${it.hint}`; }
      });
      const sum = document.getElementById(`${id}-sum`);
      sum.className = 'feedback show ' + (right === set.items.length ? 'good' : 'info');
      sum.innerHTML = right === set.items.length
        ? '<strong>All correct!</strong>You can name every main part and what it does.'
        : `<strong>${right} of ${set.items.length} correct.</strong>Fix the ones marked ✗ and check again.`;
      if (right === set.items.length) setDoneBadge(el, key);
    };
  };

  /* ----- Ordering: put the assembly steps in a workable order ----- */
  ACTIVITIES.order = function (el, id) {
    const set = M.order[id];
    const key = 'order:' + id;
    el.innerHTML = activityShell(key, 'Practice', set.title, set.intro);
    const body = el.querySelector('.activity-body');
    let order = set.start.slice();
    const text = {}; set.items.forEach(it => { text[it.id] = it.text; });

    function draw(focusId, focusDir) {
      body.innerHTML = `<ol class="order-list" aria-label="Assembly steps, in your chosen order">${order.map((sid, i) => `
        <li class="order-item"><span class="order-num" aria-hidden="true">${i + 1}</span>
          <span class="order-text">${text[sid]}</span>
          <span class="order-btns">
            <button type="button" class="icon-btn" data-up="${sid}" ${i === 0 ? 'disabled' : ''} aria-label="Move up: ${esc(text[sid])}">↑</button>
            <button type="button" class="icon-btn" data-down="${sid}" ${i === order.length - 1 ? 'disabled' : ''} aria-label="Move down: ${esc(text[sid])}">↓</button>
          </span></li>`).join('')}</ol>
        <div class="btn-row"><button type="button" class="btn" id="${id}-check">Check my order</button>
        <button type="button" class="btn btn-secondary" id="${id}-reset">Shuffle again</button></div>
        <div class="feedback" role="status" aria-live="polite" id="${id}-fb"></div>`;
      body.querySelectorAll('[data-up],[data-down]').forEach(b => b.onclick = () => {
        const sid = b.dataset.up || b.dataset.down;
        const i = order.indexOf(sid);
        const j = b.dataset.up ? i - 1 : i + 1;
        [order[i], order[j]] = [order[j], order[i]];
        draw(sid, b.dataset.up ? 'up' : 'down');
        announce(`${text[sid]} moved to position ${j + 1}.`);
      });
      document.getElementById(`${id}-reset`).onclick = () => { order = set.start.slice(); draw(); };
      document.getElementById(`${id}-check`).onclick = check;
      if (focusId) {
        let btn = body.querySelector(`[data-${focusDir}="${focusId}"]`);
        if (!btn || btn.disabled) btn = body.querySelector(`[data-${focusDir === 'up' ? 'down' : 'up'}="${focusId}"]`);
        if (btn) btn.focus();
      }
    }
    function check() {
      const pos = {}; order.forEach((sid, i) => { pos[sid] = i; });
      const broken = set.rules.filter(r => pos[r.first] > pos[r.then]);
      const fb = document.getElementById(`${id}-fb`);
      if (!broken.length) {
        fb.className = 'feedback show good';
        fb.innerHTML = '<strong>✓ That order works!</strong>Every step comes after the parts it depends on. Real builds allow small swaps (for example, RAM before or after the SSD), and you followed every rule that matters.';
        setDoneBadge(el, key);
      } else {
        fb.className = 'feedback show bad';
        fb.innerHTML = `<strong>Almost. ${broken.length} step${broken.length > 1 ? 's are' : ' is'} out of order:</strong><ul>${broken.map(r => `<li>${r.why}</li>`).join('')}</ul>Use the ↑ and ↓ buttons to fix it, then check again.`;
      }
    }
    draw();
  };

  /* ----- Plan My PC: purpose, budget, parts, compatibility check ----- */
  ACTIVITIES.planner = function (el) {
    const P = M.planner;
    const key = 'planner';
    el.innerHTML = activityShell(key, 'Interactive tool', 'Plan My PC', P.intro);
    const body = el.querySelector('.activity-body');
    const sel = Object.assign({}, P.defaults);
    const get = (kind, id) => P.parts[kind].find(p => p.id === id);

    const radios = (name, opts, cur) => `<div class="option-cards" role="radiogroup" aria-label="${name}">${opts.map(o => `
      <div class="option-card"><input type="radio" name="pl-${name}" id="pl-${name}-${o.id}" value="${o.id}" ${o.id === cur ? 'checked' : ''}>
      <label for="pl-${name}-${o.id}"><span class="opt-title">${o.label}</span><span class="opt-sub">${o.sub}</span></label></div>`).join('')}</div>`;
    // The price beside the label only shows on phones, where long option text gets cut off
    const select = (kind, label) => `<div class="part-row"><label for="pl-${kind}">${label}<span class="part-price" id="pl-price-${kind}" aria-hidden="true"></span></label>
      <select id="pl-${kind}" data-kind="${kind}">${P.parts[kind].map(p => `<option value="${p.id}" ${p.id === sel[kind] ? 'selected' : ''}>${p.name}${p.price ? ' · ' + money(p.price) : ''}</option>`).join('')}</select></div>`;

    body.innerHTML = `
      <div class="planner">
        <div>
          <h3>Step 1: What is the PC for?</h3>
          ${radios('purpose', P.purposes, sel.purpose)}
          <h3>Step 2: What is your budget?</h3>
          ${radios('budget', P.budgets.map(b => ({ id: String(b.amount), label: money(b.amount), sub: b.sub })), String(sel.budget))}
          <h3>Step 3: Pick your parts</h3>
          <p style="font-size:.95rem;color:var(--muted)">Example US prices from early December 2026. They change weekly, so treat them as practice numbers.</p>
          ${select('cpu', 'Processor (CPU)')}${select('board', 'Motherboard')}${select('ram', 'Memory (RAM)')}${select('gpu', 'Graphics card')}${select('ssd', 'Storage')}${select('psu', 'Power supply')}
          <p style="font-size:.95rem">Included in every build: ${P.fixed.map(f => `${f.name} (${money(f.price)})`).join(' and ')}.</p>
          <div class="btn-row"><button type="button" class="btn" id="pl-check">Check compatibility</button></div>
          <div id="pl-result" aria-live="polite"></div>
        </div>
        <aside class="planner-side card" aria-label="Running total">
          <h3 style="margin-top:0">Running total</h3>
          <div id="pl-lines"></div>
          <p class="total-big" id="pl-total"></p>
          <div class="budget-bar" aria-hidden="true"><div class="budget-fill" id="pl-fill"></div></div>
          <p id="pl-left" style="font-size:.95rem"></p>
          <p id="pl-watts" style="font-size:.95rem"></p>
        </aside>
      </div>`;

    const result = body.querySelector('#pl-result');

    function totals() {
      const parts = ['cpu', 'board', 'ram', 'gpu', 'ssd', 'psu'].map(k => get(k, sel[k]));
      const sum = parts.reduce((a, p) => a + p.price, 0) + P.fixed.reduce((a, f) => a + f.price, 0);
      return { parts, sum };
    }
    function watts() {
      const est = get('cpu', sel.cpu).watts + get('gpu', sel.gpu).watts + 100;
      const rec = Math.ceil(est * 1.4 / 50) * 50;
      return { est, rec };
    }
    function drawSide() {
      const { sum } = totals();
      const labels = { cpu: 'CPU', board: 'Motherboard', ram: 'RAM', gpu: 'Graphics', ssd: 'Storage', psu: 'Power supply' };
      body.querySelector('#pl-lines').innerHTML = Object.keys(labels).map(k => `<div class="total-line"><span>${labels[k]}</span><span>${money(get(k, sel[k]).price)}</span></div>`).join('')
        + P.fixed.map(f => `<div class="total-line"><span>${f.short}</span><span>${money(f.price)}</span></div>`).join('');
      Object.keys(labels).forEach(k => { body.querySelector('#pl-price-' + k).textContent = money(get(k, sel[k]).price); });
      body.querySelector('#pl-total').textContent = money(sum);
      const pct = Math.min(100, Math.round(sum / sel.budget * 100));
      const fill = body.querySelector('#pl-fill');
      fill.style.width = pct + '%';
      fill.classList.toggle('over', sum > sel.budget);
      const left = sel.budget - sum;
      body.querySelector('#pl-left').innerHTML = left >= 0 ? `<strong>${money(left)}</strong> left of your ${money(sel.budget)} budget` : `<strong style="color:var(--bad)">${money(-left)} over</strong> your ${money(sel.budget)} budget`;
      const w = watts();
      body.querySelector('#pl-watts').innerHTML = `Estimated power: about <strong>${w.est} W</strong>. Suggested power supply: <strong>${w.rec} W or more</strong>.`;
    }

    // The cheapest build in the tool that still works (used for the "consider a prebuilt" message)
    function cheapestWorking(needGpu) {
      let best = null;
      P.parts.cpu.forEach(c => P.parts.board.filter(b => b.socket === c.socket).forEach(b => {
        const ram = P.parts.ram.filter(r => r.type === b.mem).sort((x, y) => x.price - y.price)[0];
        if (!ram) return;
        P.parts.gpu.filter(g => (needGpu ? g.id !== 'none' : true)).forEach(g => {
          if (g.id === 'none' && !c.igpu) return;
          const est = c.watts + g.watts + 100, rec = Math.ceil(est * 1.4 / 50) * 50;
          const psu = P.parts.psu.filter(p => p.watts >= rec).sort((x, y) => x.price - y.price)[0];
          if (!psu) return;
          const ssd = P.parts.ssd.slice().sort((x, y) => x.price - y.price)[0];
          const sum = c.price + b.price + ram.price + g.price + ssd.price + psu.price + P.fixed.reduce((a, f) => a + f.price, 0);
          if (!best || sum < best.sum) best = { sum };
        });
      }));
      return best;
    }

    function check() {
      const cpu = get('cpu', sel.cpu), board = get('board', sel.board), ram = get('ram', sel.ram);
      const gpu = get('gpu', sel.gpu), psu = get('psu', sel.psu);
      const issues = [];
      if (cpu.socket !== board.socket) {
        const fixB = P.parts.board.filter(b => b.socket === cpu.socket).sort((x, y) => x.price - y.price)[0];
        issues.push({ lvl: 'bad', title: 'Socket mismatch: the CPU won\'t fit this motherboard', text: `The ${cpu.name} uses the <strong>${cpu.socket}</strong> socket, but the ${board.name} has an <strong>${board.socket}</strong> socket. The pins and shape are different, so it physically cannot be installed.`, fixText: `Switch to the ${fixB.name} (${money(fixB.price)})`, fix: () => { sel.board = fixB.id; } });
      }
      const boardForRam = cpu.socket !== board.socket ? P.parts.board.filter(b => b.socket === cpu.socket)[0] : board;
      if (ram.type !== board.mem) {
        const fixR = P.parts.ram.filter(r => r.type === board.mem).sort((x, y) => x.price - y.price)[0];
        issues.push({ lvl: 'bad', title: 'Memory type mismatch', text: `This motherboard takes <strong>${board.mem}</strong> memory, but you picked <strong>${ram.type}</strong>. The notch in the stick is in a different place, so it won't go in. DDR4 is cheaper right now, but it only works on DDR4 boards.`, fixText: `Switch to ${fixR.name} (${money(fixR.price)})`, fix: () => { sel.ram = fixR.id; } });
      }
      if (gpu.id === 'none' && !cpu.igpu) {
        const fixC = P.parts.cpu.filter(c => c.socket === cpu.socket && c.igpu).sort((x, y) => x.price - y.price)[0];
        issues.push({ lvl: 'bad', title: 'No way to show a picture', text: `The ${cpu.name} has <strong>no built-in graphics</strong> (that's what the "F" means), and you didn't pick a graphics card. Your monitor would show nothing.`, fixText: fixC ? `Switch to the ${fixC.name} (${money(fixC.price)})` : 'Add a graphics card', fix: () => { if (fixC) sel.cpu = fixC.id; else sel.gpu = P.parts.gpu[1].id; } });
      }
      const w = watts();
      if (psu.watts < w.rec) {
        const fixP = P.parts.psu.filter(p => p.watts >= w.rec).sort((x, y) => x.price - y.price)[0];
        issues.push({ lvl: psu.watts < w.est * 1.15 ? 'bad' : 'warn', title: 'Power supply is too small', text: `Your parts draw about ${w.est} W. With safe headroom you want <strong>${w.rec} W or more</strong>, but this power supply is ${psu.watts} W.`, fixText: fixP ? `Switch to the ${fixP.name} (${money(fixP.price)})` : null, fix: fixP ? () => { sel.psu = fixP.id; } : null });
      }
      if (sel.purpose === 'gaming' && gpu.id === 'none') {
        issues.push({ lvl: 'warn', title: 'Built-in graphics are weak for gaming', text: 'The graphics built into a CPU can run simple games and video, but most modern games need a graphics card. Expect low settings and low frame rates.' });
      }
      if (sel.purpose === 'creator' && ram.size < 32) {
        issues.push({ lvl: 'warn', title: '16 GB is tight for editing', text: 'Video and photo editing work much better with 32 GB of RAM. It costs more right now, so you may need to save elsewhere.' });
      }
      const { sum } = totals();
      if (sum > sel.budget) {
        const cheap = cheapestWorking(sel.purpose === 'gaming');
        const impossible = cheap && cheap.sum > sel.budget;
        issues.push({ lvl: 'bad', title: `Over budget by ${money(sum - sel.budget)}`, text: impossible
          ? `Even the cheapest working ${sel.purpose === 'gaming' ? 'gaming ' : ''}build in this tool costs about ${money(cheap.sum)}. At late-2026 memory and storage prices, <strong>a ${money(sel.budget)} budget is a case where a prebuilt PC may be the better buy.</strong> <a href="#/budget-5">Learn when to buy a prebuilt</a>.`
          : 'Try a cheaper graphics card tier, 16 GB of RAM instead of 32 GB, or a smaller SSD. Spend first on the part that matters most for your purpose.' });
      }

      const bad = issues.filter(i => i.lvl === 'bad').length;
      result.innerHTML = issues.map((it, i) => `<div class="issue ${it.lvl}"><strong>${it.lvl === 'bad' ? '✗' : '⚠'} ${it.title}</strong><p>${it.text}</p>${it.fix ? `<button type="button" class="btn btn-small" data-fix="${i}">Fix it: ${it.fixText}</button>` : ''}</div>`).join('');
      if (!bad) {
        result.innerHTML += `<div class="issue good"><strong>✓ Parts match!</strong><p>Every part fits together, the power supply has headroom, and the build costs ${money(sum)} of your ${money(sel.budget)} budget.${issues.length ? ' Read the warnings above, but nothing will stop this PC from working.' : ''}</p>
          <p><a href="#/checklist">Open the printable compatibility checklist</a> or <a href="https://pcpartpicker.com/list/" target="_blank" rel="noopener">check your own parts on PCPartPicker (new tab)</a>.</p></div>`;
        setDoneBadge(el, key);
      }
      result.querySelectorAll('[data-fix]').forEach(b => b.onclick = () => {
        issues[+b.dataset.fix].fix();
        syncSelects(); drawSide(); check();
        announce('Fix applied. Compatibility re-checked.');
        const first = result.querySelector('.issue');
        if (first) { first.setAttribute('tabindex', '-1'); first.focus(); }
      });
    }

    function syncSelects() {
      ['cpu', 'board', 'ram', 'gpu', 'ssd', 'psu'].forEach(k => { body.querySelector('#pl-' + k).value = sel[k]; });
    }

    body.querySelectorAll('input[name="pl-purpose"]').forEach(r => r.onchange = () => { sel.purpose = r.value; result.innerHTML = ''; drawSide(); });
    body.querySelectorAll('input[name="pl-budget"]').forEach(r => r.onchange = () => { sel.budget = +r.value; result.innerHTML = ''; drawSide(); });
    body.querySelectorAll('select[data-kind]').forEach(s => s.onchange = () => { sel[s.dataset.kind] = s.value; result.innerHTML = ''; drawSide(); });
    body.querySelector('#pl-check').onclick = check;
    drawSide();
  };

  /* ----- Build or buy? A short decision helper ----- */
  ACTIVITIES.decide = function (el) {
    const D = M.decide;
    const key = 'decide';
    el.innerHTML = activityShell(key, 'Decision tool', D.title, D.intro);
    const body = el.querySelector('.activity-body');
    body.innerHTML = D.questions.map((q, qi) => `<fieldset><legend>${qi + 1}. ${q.q}</legend>
      ${q.options.map((o, oi) => `<label class="choice"><input type="radio" name="dc-${qi}" value="${oi}"><span>${o.t}</span></label>`).join('')}</fieldset>`).join('')
      + `<div class="btn-row"><button type="button" class="btn" id="dc-go">Get my recommendation</button></div><div class="feedback" role="status" aria-live="polite" id="dc-out"></div>`;
    body.querySelector('#dc-go').onclick = () => {
      let score = 0; const reasons = []; let missing = false;
      D.questions.forEach((q, qi) => {
        const p = body.querySelector(`input[name="dc-${qi}"]:checked`);
        if (!p) { missing = true; return; }
        const o = q.options[+p.value];
        score += o.score; if (o.why) reasons.push(o.why);
      });
      const out = body.querySelector('#dc-out');
      if (missing) { out.className = 'feedback show info'; out.innerHTML = 'Answer all four questions first.'; return; }
      const verdict = score >= 2 ? D.verdicts.buy : score <= -2 ? D.verdicts.build : D.verdicts.close;
      out.className = 'feedback show info';
      out.innerHTML = `<strong>${verdict.title}</strong><p>${verdict.text}</p><p><strong>Why:</strong></p><ul>${reasons.map(r => `<li>${r}</li>`).join('')}</ul>`;
      setDoneBadge(el, key);
    };
  };

  /* ----- Final review quiz ----- */
  ACTIVITIES.quiz = function (el) {
    const Q = M.quiz;
    const key = 'quiz';
    el.innerHTML = activityShell(key, 'Final quiz', 'Final review quiz', `${Q.length} questions, one for each big idea in the module. Answer them all, then select <em>Submit quiz</em>. Score 8 or higher to complete the module. You can retake it as many times as you like.`);
    const body = el.querySelector('.activity-body');
    function draw() {
      body.innerHTML = Q.map((q, qi) => `<fieldset class="quiz-q"><legend>${qi + 1}. ${q.q}</legend>
        ${q.options.map((o, oi) => `<label class="choice"><input type="radio" name="qz-${qi}" value="${oi}"><span>${o}</span></label>`).join('')}
        <div class="feedback" id="qz-fb-${qi}"></div></fieldset>`).join('')
        // Sticky bar: shows how many are answered and keeps Submit within reach
        + `<div class="quiz-bar"><span class="quiz-count" id="qz-count">Answered 0 of ${Q.length}</span><button type="button" class="btn" id="qz-submit">Submit quiz</button></div>
        <div class="feedback" role="status" aria-live="polite" id="qz-score"></div>`;
      body.querySelector('#qz-submit').onclick = grade;
      body.onchange = () => {
        const n = Q.filter((q, qi) => body.querySelector(`input[name="qz-${qi}"]:checked`)).length;
        body.querySelector('#qz-count').textContent = `Answered ${n} of ${Q.length}`;
      };
    }
    function grade() {
      let right = 0, blank = 0;
      Q.forEach((q, qi) => {
        const p = body.querySelector(`input[name="qz-${qi}"]:checked`);
        const fb = body.querySelector('#qz-fb-' + qi);
        if (!p) { blank++; fb.className = 'feedback show info'; fb.innerHTML = 'Not answered.'; return; }
        const ok = +p.value === q.answer;
        if (ok) right++;
        fb.className = 'feedback show ' + (ok ? 'good' : 'bad');
        fb.innerHTML = `<strong>${ok ? '✓ Correct.' : '✗ Incorrect. The answer is: ' + q.options[q.answer]}</strong>${q.why} <a href="#/${q.review}">Review this topic</a>`;
      });
      const out = body.querySelector('#qz-score');
      if (blank) { out.className = 'feedback show info'; out.innerHTML = `<strong>You left ${blank} question${blank > 1 ? 's' : ''} blank.</strong>Answer every question, then submit again.`; return; }
      if (state.quizBest == null || right > state.quizBest) { state.quizBest = right; save(); }
      const pass = right >= 8;
      out.className = 'feedback show ' + (pass ? 'good' : 'bad');
      out.innerHTML = `<strong class="score-box">You scored ${right} out of ${Q.length}.</strong>${pass ? 'You passed! You have the knowledge to plan, build and start your first PC.' : 'Review the topics linked under the questions you missed, then try again.'}
        <div class="btn-row"><button type="button" class="btn btn-secondary" id="qz-retake">Retake quiz</button></div>`;
      body.querySelector('#qz-retake').onclick = () => { draw(); body.querySelector('input').focus(); };
      if (pass) setDoneBadge(el, key);
      out.setAttribute('tabindex', '-1'); out.focus();
    }
    draw();
  };

  /* ----- Tick-box checklists (saved, printable) ----- */
  ACTIVITIES.checklist = function (el, id) {
    const C = M.checklists[id];
    state.checks[id] = state.checks[id] || {};
    el.innerHTML = `<section class="card"><h2 style="margin-top:0">${C.title}</h2><p>${C.intro}</p>
      <ul class="checklist">${C.items.map((it, i) => `<li><input type="checkbox" id="ck-${id}-${i}" ${state.checks[id][i] ? 'checked' : ''}><label for="ck-${id}-${i}">${it}</label></li>`).join('')}</ul></section>`;
    el.querySelectorAll('input[type=checkbox]').forEach((cb, i) => cb.onchange = () => {
      state.checks[id][i] = cb.checked; save();
      if (C.items.every((_, j) => state.checks[id][j])) markDone('checklist:' + id);
    });
  };

  /* ---------- Helpers lesson files can use for their own activities ---------- */
  M.api = { activityShell, setDoneBadge, markDone, announce, esc, money, isDone: k => !!state.done[k] };

  /* ---------- Skip link: move focus to the main content without changing the page ---------- */
  document.querySelector('.skip-link').addEventListener('click', e => {
    e.preventDefault();
    const h1 = app.querySelector('h1');
    (h1 || document.getElementById('main')).focus();
  });

  /* ---------- Start ---------- */
  window.addEventListener('hashchange', route);
  if (!location.hash && state.last && pageById[state.last] && state.last !== pages[0].id) {
    // Returning learner: offer to resume on the welcome page instead of jumping automatically
    M.resumeFrom = pageById[state.last];
  }
  route();
})();
