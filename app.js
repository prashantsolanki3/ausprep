/* Australian Citizenship Prep — app.js
   Pure vanilla JS. Reads window.QUESTIONS + window.CONTENT, renders modes
   into #app based on the hash route. Persists session stats in localStorage.
*/
(function () {
  'use strict';

  const $ = (sel, root) => (root || document).querySelector(sel);
  const el = (tag, attrs, children) => {
    const node = document.createElement(tag);
    if (attrs) {
      for (const k in attrs) {
        if (k === 'class') node.className = attrs[k];
        else if (k === 'text') node.textContent = attrs[k];
        else if (k === 'html') node.innerHTML = attrs[k];
        else if (k.startsWith('on') && typeof attrs[k] === 'function') {
          node.addEventListener(k.slice(2).toLowerCase(), attrs[k]);
        } else if (attrs[k] !== undefined && attrs[k] !== null) {
          node.setAttribute(k, attrs[k]);
        }
      }
    }
    if (children) {
      const arr = Array.isArray(children) ? children : [children];
      for (const c of arr) {
        if (c == null || c === false) continue;
        node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
      }
    }
    return node;
  };

  // ---------- Data access ----------
  const QS = Array.isArray(window.QUESTIONS) ? window.QUESTIONS : [];
  const CONTENT = window.CONTENT || { chapters: [] };

  const VALUES_POOL = QS.filter((q) => q.isValuesMandatory);
  const GENERAL_POOL = QS.filter((q) => !q.isValuesMandatory);

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function pickMockSet() {
    const values = shuffle(VALUES_POOL).slice(0, 5);
    const general = shuffle(GENERAL_POOL).slice(0, 20);
    // keep values distinct from general; interleave
    return shuffle([...general, ...values]);
  }

  // ---------- Stats store ----------
  const STATS_KEY = 'ausprep:stats:v1';
  const DEFAULT_STATS = { perQuestion: {}, sessions: [], wrongIds: [] };

  const Store = {
    read() {
      try {
        const raw = localStorage.getItem(STATS_KEY);
        if (!raw) return { ...DEFAULT_STATS };
        const parsed = JSON.parse(raw);
        return {
          perQuestion: parsed.perQuestion || {},
          sessions: Array.isArray(parsed.sessions) ? parsed.sessions : [],
          wrongIds: Array.isArray(parsed.wrongIds) ? parsed.wrongIds : [],
        };
      } catch (_) {
        return { ...DEFAULT_STATS };
      }
    },
    write(s) {
      try {
        localStorage.setItem(STATS_KEY, JSON.stringify(s));
      } catch (_) {
        /* quota / private mode — ignore */
      }
    },
    recordAnswer(qId, isCorrect) {
      const s = Store.read();
      const rec = s.perQuestion[qId] || { attempts: 0, correct: 0, lastSeen: 0 };
      rec.attempts += 1;
      if (isCorrect) rec.correct += 1;
      rec.lastSeen = Date.now();
      s.perQuestion[qId] = rec;
      s.wrongIds = s.wrongIds.filter((id) => id !== qId);
      if (!isCorrect) s.wrongIds.unshift(qId);
      if (s.wrongIds.length > 50) s.wrongIds = s.wrongIds.slice(0, 50);
      Store.write(s);
    },
    recordSession(entry) {
      const s = Store.read();
      s.sessions.unshift({ ...entry, end: Date.now() });
      if (s.sessions.length > 20) s.sessions = s.sessions.slice(0, 20);
      Store.write(s);
    },
    reset() {
      Store.write({ ...DEFAULT_STATS });
    },
  };

  // ---------- Router ----------
  const routes = {
    '/home': renderHome,
    '/study': renderStudyIndex,
    '/practice': renderPractice,
    '/mock': renderMock,
    '/values': renderValuesDrill,
    '/review': renderReview,
    '/stats': renderStats,
  };

  function parseHash() {
    const raw = (location.hash || '#/home').replace(/^#/, '');
    const parts = raw.split('/').filter(Boolean);
    return { base: '/' + (parts[0] || 'home'), rest: parts.slice(1) };
  }

  function navigate(hash) {
    if (location.hash !== hash) location.hash = hash;
    else handleRoute();
  }

  let currentCleanup = null;
  function handleRoute() {
    if (typeof currentCleanup === 'function') {
      try { currentCleanup(); } catch (_) {}
      currentCleanup = null;
    }
    const { base, rest } = parseHash();
    const root = $('#app');
    root.innerHTML = '';
    updateNav(base);

    if (base === '/study' && rest.length) {
      currentCleanup = renderStudyChapter(root, Number(rest[0])) || null;
    } else if (routes[base]) {
      currentCleanup = routes[base](root, rest) || null;
    } else {
      currentCleanup = renderHome(root) || null;
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function updateNav(base) {
    document.querySelectorAll('.top-nav a').forEach((a) => {
      const key = a.getAttribute('data-nav');
      a.classList.toggle('is-active', '/' + key === base);
    });
  }

  // ---------- Shared components ----------
  function backLink(hash, label) {
    const a = el('a', { class: 'back-link', href: hash }, [
      el('span', { html: '&larr;', 'aria-hidden': 'true' }), ' ' + (label || 'Back')
    ]);
    return a;
  }

  function topicLabel(topic) {
    return String(topic || '').replace(/-/g, ' ').replace(/\bvalues\b/i, 'Values:');
  }

  function questionCard(q, onAnswer, opts) {
    opts = opts || {};
    const container = el('div');
    const bar = el('div', { class: 'quiz-bar' }, [
      el('div', { class: 'left' }, [
        el('span', { class: 'badge badge-mute', text: 'Part ' + q.chapter }),
        el('span', { class: 'badge' + (q.isValuesMandatory ? ' badge-values' : ''), text: topicLabel(q.topic) }),
      ]),
      opts.right ? el('div', { class: 'right' }, opts.right) : null,
    ]);
    container.appendChild(bar);

    const qEl = el('div', { class: 'quiz-question', text: q.question });
    container.appendChild(qEl);

    const optsBox = el('div', { class: 'options', role: 'group', 'aria-label': 'Answer options' });
    const marks = ['A', 'B', 'C', 'D'];
    const btns = [];

    q.options.forEach((opt, i) => {
      const btn = el('button', {
        type: 'button',
        class: 'option',
        role: 'radio',
        'aria-checked': 'false',
        onClick: () => {
          if (btn.disabled) return;
          const correct = i === q.correctIndex;
          btns.forEach((b, bi) => {
            b.disabled = true;
            b.setAttribute('aria-checked', bi === i ? 'true' : 'false');
            if (bi === q.correctIndex) b.classList.add('is-correct');
            else if (bi === i) b.classList.add('is-wrong');
          });
          if (opts.showFeedback !== false) {
            const exp = el('div', { class: 'explanation', role: 'status' }, [
              el('h3', { text: correct ? 'Correct' : 'Not quite' }),
              el('p', { text: q.explanation || '' }),
            ]);
            container.appendChild(exp);
          }
          onAnswer(i, correct);
        },
      }, [
        el('span', { class: 'marker', text: marks[i] }),
        el('span', { text: opt }),
      ]);
      btns.push(btn);
      optsBox.appendChild(btn);
    });

    container.appendChild(optsBox);
    return { root: container, buttons: btns };
  }

  // ---------- HOME ----------
  function renderHome(root) {
    const stats = Store.read();
    const answered = Object.values(stats.perQuestion).reduce((n, r) => n + r.attempts, 0);
    const correct = Object.values(stats.perQuestion).reduce((n, r) => n + r.correct, 0);
    const pct = answered ? Math.round((correct / answered) * 100) : 0;

    const hero = el('section', { class: 'hero' }, [
      el('h1', { text: 'Australian Citizenship Prep' }),
      el('p', { text: 'Study every testable topic from “Our Common Bond” and practise until you’re ready for the real test (15 of 20, plus all 5 Australian values).' }),
    ]);

    const cards = el('div', { class: 'grid grid-2' }, [
      modeCard('#/study', 'Study', 'Read the testable content by chapter.', CONTENT.chapters.length + ' chapters'),
      modeCard('#/practice', 'Practice', 'Endless random questions with instant feedback.', QS.length + ' questions ready'),
      modeCard('#/mock', 'Mock exam', '20 random + 5 values · 45 minutes · real pass rules.', 'Simulate the real test'),
      modeCard('#/values', 'Values drill', 'Master the 5 mandatory values questions.', VALUES_POOL.length + ' values questions'),
      modeCard('#/review', 'Review wrong', 'Revisit questions you got wrong recently.', stats.wrongIds.length + ' queued'),
      modeCard('#/stats', 'Stats', 'See how you’re tracking by topic.', answered ? (pct + '% of ' + answered) : 'No attempts yet'),
    ]);

    root.appendChild(hero);
    root.appendChild(cards);
  }

  function modeCard(href, title, sub, stat) {
    return el('a', { class: 'card', href }, [
      el('div', { class: 'card-title', text: title }),
      el('div', { class: 'card-sub', text: sub }),
      el('div', { class: 'card-stat', text: stat }),
    ]);
  }

  // ---------- STUDY ----------
  function renderStudyIndex(root) {
    root.appendChild(backLink('#/home', 'Home'));
    root.appendChild(el('h1', { text: 'Study' }));
    root.appendChild(el('p', { class: 'muted', text: 'The four testable Parts of the Our Common Bond booklet.' }));

    const grid = el('div', { class: 'grid' });
    CONTENT.chapters.forEach((ch) => {
      const card = el('a', { class: 'card', href: '#/study/' + ch.id }, [
        el('div', { class: 'card-title', text: ch.title }),
        el('div', { class: 'card-sub', text: ch.intro || '' }),
        el('div', { class: 'card-stat', text: (ch.sections ? ch.sections.length : 0) + ' sections' }),
      ]);
      grid.appendChild(card);
    });
    root.appendChild(grid);
  }

  function renderStudyChapter(root, id) {
    const ch = CONTENT.chapters.find((c) => c.id === id);
    if (!ch) {
      root.appendChild(el('p', { class: 'empty', text: 'Chapter not found.' }));
      root.appendChild(backLink('#/study', 'Back to Study'));
      return;
    }
    root.appendChild(backLink('#/study', 'Study index'));
    root.appendChild(el('h1', { text: ch.title }));
    if (ch.intro) root.appendChild(el('p', { class: 'muted', text: ch.intro }));

    (ch.sections || []).forEach((s, idx) => {
      const body = el('div', { class: 'section-body' });
      // paragraphs
      (s.body || '').split(/\n{2,}/).forEach((para) => {
        if (para.trim()) body.appendChild(el('p', { text: para.trim() }));
      });
      if (s.keyFacts && s.keyFacts.length) {
        const ul = el('ul', { class: 'keyfacts' });
        s.keyFacts.forEach((f) => ul.appendChild(el('li', { text: f })));
        body.appendChild(el('h3', { text: 'Key facts' }));
        body.appendChild(ul);
      }
      const sec = el('section', { class: 'section' + (idx === 0 ? ' is-open' : '') }, [
        el('button', {
          type: 'button', class: 'section-toggle', 'aria-expanded': idx === 0 ? 'true' : 'false',
          onClick: (e) => {
            const s2 = e.currentTarget.parentElement;
            s2.classList.toggle('is-open');
            e.currentTarget.setAttribute('aria-expanded', s2.classList.contains('is-open') ? 'true' : 'false');
          },
        }, [
          el('span', { text: s.heading }),
          el('span', { class: 'chev', html: '&rsaquo;', 'aria-hidden': 'true' }),
        ]),
        body,
      ]);
      root.appendChild(sec);
    });
  }

  // ---------- PRACTICE ----------
  function renderPractice(root) {
    if (!QS.length) return emptyState(root, 'No questions loaded.');
    root.appendChild(backLink('#/home', 'Home'));
    root.appendChild(el('h1', { text: 'Practice' }));
    const header = el('p', { class: 'muted', text: 'Tap an answer to see instant feedback. End the session any time.' });
    root.appendChild(header);

    const sessionStart = Date.now();
    let correct = 0, total = 0;
    const byTopic = {};
    const slot = el('div');

    function next() {
      slot.innerHTML = '';
      const q = pick(QS);
      const right = [
        el('span', { class: 'badge', text: correct + '/' + total + ' correct' }),
        el('button', {
          type: 'button', class: 'btn btn-ghost', text: 'End',
          onClick: () => finish(),
        }),
      ];
      const { root: card } = questionCard(q, (_chosen, wasCorrect) => {
        total += 1;
        if (wasCorrect) correct += 1;
        byTopic[q.topic] = byTopic[q.topic] || { c: 0, t: 0 };
        byTopic[q.topic].t += 1;
        if (wasCorrect) byTopic[q.topic].c += 1;
        Store.recordAnswer(q.id, wasCorrect);
        const nextBtn = el('div', { class: 'btn-row' }, [
          el('button', { type: 'button', class: 'btn btn-primary', text: 'Next question', onClick: next }),
          el('button', { type: 'button', class: 'btn', text: 'End session', onClick: finish }),
        ]);
        card.appendChild(nextBtn);
      }, { right });
      slot.appendChild(card);
    }

    function finish() {
      Store.recordSession({ mode: 'practice', start: sessionStart, score: correct, total });
      slot.innerHTML = '';
      const pct = total ? Math.round((correct / total) * 100) : 0;
      slot.appendChild(el('div', { class: 'banner ' + (pct >= 75 ? 'pass' : 'fail') }, [
        el('h2', { text: pct + '%' }),
        el('p', { text: correct + ' of ' + total + ' correct' }),
      ]));
      const rows = Object.keys(byTopic).sort().map((t) => {
        const { c, t: n } = byTopic[t];
        const p = n ? Math.round((c / n) * 100) : 0;
        return el('div', { class: 'heat-row' }, [
          el('div', { class: 'name', text: topicLabel(t) }),
          el('div', { class: 'heat-bar' }, [el('span', { style: 'width:' + p + '%' })]),
          el('div', { class: 'pct', text: p + '%' }),
        ]);
      });
      if (rows.length) {
        slot.appendChild(el('h2', { text: 'By topic' }));
        rows.forEach((r) => slot.appendChild(r));
      }
      slot.appendChild(el('div', { class: 'btn-row' }, [
        el('button', { type: 'button', class: 'btn btn-primary', text: 'New practice session', onClick: () => { correct = 0; total = 0; Object.keys(byTopic).forEach((k) => delete byTopic[k]); next(); } }),
        el('a', { class: 'btn', href: '#/home', text: 'Home' }),
      ]));
    }

    root.appendChild(slot);
    next();
  }

  // ---------- MOCK EXAM ----------
  const MOCK_DURATION_MS = 45 * 60 * 1000;

  function renderMock(root) {
    if (VALUES_POOL.length < 5 || GENERAL_POOL.length < 20) {
      return emptyState(root, 'Not enough questions loaded to run a mock exam.');
    }
    root.appendChild(backLink('#/home', 'Home'));
    root.appendChild(el('h1', { text: 'Mock exam' }));

    const slot = el('div');
    showPrestart();
    root.appendChild(slot);

    function showPrestart() {
      slot.innerHTML = '';
      slot.appendChild(el('div', { class: 'card' }, [
        el('h2', { text: 'Real test format' }),
        el('p', { text: '20 general questions + 5 Australian-values questions, 45 minutes.' }),
        el('p', { text: 'You must score at least 15 of 20 (75%) on the general questions AND get all 5 values questions correct to pass.' }),
        el('p', { class: 'muted', text: 'You will not see feedback during the exam. A timer runs in the header.' }),
        el('div', { class: 'btn-row' }, [
          el('button', { type: 'button', class: 'btn btn-primary', text: 'Start', onClick: run }),
          el('a', { class: 'btn', href: '#/home', text: 'Cancel' }),
        ]),
      ]));
    }

    let cleanup = () => {};

    function run() {
      const set = pickMockSet();
      const answers = new Array(set.length).fill(null);
      let current = 0;
      const start = Date.now();
      let deadline = start + MOCK_DURATION_MS;
      let timerId = null;

      function render() {
        slot.innerHTML = '';
        const timerEl = el('span', { class: 'timer', text: '45:00' });
        const header = el('div', { class: 'quiz-bar' }, [
          el('div', { class: 'left' }, [
            el('span', { class: 'badge badge-mute', text: 'Q ' + (current + 1) + ' / ' + set.length }),
            el('span', { class: 'badge' + (set[current].isValuesMandatory ? ' badge-values' : ''), text: set[current].isValuesMandatory ? 'Values' : 'General' }),
          ]),
          el('div', { class: 'right' }, [timerEl]),
        ]);
        slot.appendChild(header);

        const q = set[current];
        slot.appendChild(el('div', { class: 'quiz-question', text: q.question }));
        const optsBox = el('div', { class: 'options' });
        q.options.forEach((opt, i) => {
          const selected = answers[current] === i;
          const btn = el('button', {
            type: 'button',
            class: 'option',
            role: 'radio',
            'aria-pressed': selected ? 'true' : 'false',
            'aria-checked': selected ? 'true' : 'false',
            onClick: () => { answers[current] = i; render(); },
          }, [
            el('span', { class: 'marker', text: ['A','B','C','D'][i] }),
            el('span', { text: opt }),
          ]);
          optsBox.appendChild(btn);
        });
        slot.appendChild(optsBox);

        const nav = el('div', { class: 'btn-row' }, [
          el('button', { type: 'button', class: 'btn', text: 'Previous', disabled: current === 0 ? '' : null, onClick: () => { if (current > 0) { current -= 1; render(); } } }),
          el('button', { type: 'button', class: 'btn btn-primary', text: current === set.length - 1 ? 'Review answers' : 'Next', onClick: () => { if (current < set.length - 1) { current += 1; render(); } else { showGrid(); } } }),
          el('button', { type: 'button', class: 'btn btn-danger', text: 'Submit exam', onClick: () => submit(false) }),
        ]);
        slot.appendChild(nav);

        const grid = el('div', { class: 'progress-dots', role: 'navigation', 'aria-label': 'Jump to question' });
        set.forEach((qq, i) => {
          const d = el('button', {
            type: 'button',
            class: [
              answers[i] !== null ? 'is-answered' : '',
              i === current ? 'is-current' : '',
              qq.isValuesMandatory ? 'is-values' : '',
            ].filter(Boolean).join(' '),
            text: String(i + 1),
            title: qq.isValuesMandatory ? 'Values question' : ('Question ' + (i + 1)),
            onClick: () => { current = i; render(); },
          });
          grid.appendChild(d);
        });
        slot.appendChild(grid);

        // timer update
        if (timerId) clearInterval(timerId);
        const tick = () => {
          const remain = Math.max(0, deadline - Date.now());
          const m = Math.floor(remain / 60000);
          const s = Math.floor((remain % 60000) / 1000);
          timerEl.textContent = String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
          timerEl.classList.toggle('is-warn', remain < 5 * 60 * 1000);
          if (remain <= 0) submit(true);
        };
        tick();
        timerId = setInterval(tick, 500);
        cleanup = () => { if (timerId) clearInterval(timerId); };
      }

      function showGrid() {
        current = 0;
        render();
      }

      function submit(auto) {
        if (timerId) clearInterval(timerId);
        const unanswered = answers.filter((a) => a === null).length;
        if (!auto && unanswered > 0) {
          const ok = confirm(unanswered + ' question' + (unanswered === 1 ? '' : 's') + ' unanswered. Submit anyway?');
          if (!ok) { render(); return; }
        }
        const end = Date.now();
        let generalRight = 0, generalTotal = 0, valuesRight = 0, valuesTotal = 0;
        const wrong = [];
        set.forEach((q, i) => {
          const correct = answers[i] === q.correctIndex;
          Store.recordAnswer(q.id, correct);
          if (q.isValuesMandatory) {
            valuesTotal += 1;
            if (correct) valuesRight += 1;
          } else {
            generalTotal += 1;
            if (correct) generalRight += 1;
          }
          if (!correct) wrong.push({ q, chosen: answers[i] });
        });
        const passGeneral = generalTotal === 0 ? true : (generalRight / generalTotal) >= 0.75;
        const passValues = valuesTotal === 0 ? true : valuesRight === valuesTotal;
        const passed = passGeneral && passValues;
        Store.recordSession({ mode: 'mock', start, score: generalRight + valuesRight, total: set.length, passed });

        slot.innerHTML = '';
        slot.appendChild(el('div', { class: 'banner ' + (passed ? 'pass' : 'fail') }, [
          el('h2', { text: passed ? 'PASS' : 'FAIL' }),
          el('p', { text: passed
            ? 'You met both pass rules.'
            : (!passGeneral && !passValues ? 'General score below 75% AND missed a values question.'
               : (!passGeneral ? 'General score below 75%.' : 'One or more values questions wrong.')) }),
        ]));
        const pctGeneral = generalTotal ? Math.round((generalRight / generalTotal) * 100) : 0;
        const mins = Math.round((end - start) / 60000);
        slot.appendChild(el('div', { class: 'score-row' }, [
          el('div', { class: 'score-tile' }, [el('div', { class: 'v', text: generalRight + '/' + generalTotal }), el('div', { class: 'l', text: 'General (' + pctGeneral + '%)' })]),
          el('div', { class: 'score-tile' }, [el('div', { class: 'v', text: valuesRight + '/' + valuesTotal }), el('div', { class: 'l', text: 'Values' })]),
          el('div', { class: 'score-tile' }, [el('div', { class: 'v', text: mins + ' min' }), el('div', { class: 'l', text: 'Time' })]),
        ]));
        if (wrong.length) {
          slot.appendChild(el('h2', { text: 'Wrong answers' }));
          wrong.forEach((w) => {
            const chosenText = w.chosen === null ? '(no answer)' : w.q.options[w.chosen];
            slot.appendChild(el('div', { class: 'review-item' }, [
              el('h3', { text: w.q.question }),
              el('p', { class: 'ans wrong', text: 'Your answer: ' + chosenText }),
              el('p', { class: 'ans right', text: 'Correct: ' + w.q.options[w.q.correctIndex] }),
              el('p', { class: 'muted small', text: w.q.explanation || '' }),
            ]));
          });
        }
        slot.appendChild(el('div', { class: 'btn-row' }, [
          el('button', { type: 'button', class: 'btn btn-primary', text: 'Retake', onClick: run }),
          el('a', { class: 'btn', href: '#/home', text: 'Home' }),
        ]));
      }

      render();
    }

    // cleanup when navigating away
    return () => { cleanup(); };
  }

  // ---------- VALUES DRILL ----------
  function renderValuesDrill(root) {
    if (!VALUES_POOL.length) return emptyState(root, 'No values questions loaded.');
    root.appendChild(backLink('#/home', 'Home'));
    root.appendChild(el('h1', { text: 'Values drill' }));
    root.appendChild(el('p', { class: 'muted', text: 'Answer 5 values questions correctly in a row to finish. Any wrong answer resets the streak.' }));

    const streakEl = el('span', { class: 'streak' }, [
      el('span', { text: 'Streak' }),
      el('span', { class: 'dots' }, [0,1,2,3,4].map(() => el('i'))),
      el('span', { class: 'count', text: '0 / 5' }),
    ]);
    root.appendChild(el('div', { style: 'margin-bottom:12px' }, [streakEl]));
    const slot = el('div');
    root.appendChild(slot);

    const sessionStart = Date.now();
    let streak = 0, total = 0, correct = 0;

    function updateStreak() {
      const dots = streakEl.querySelectorAll('.dots i');
      dots.forEach((d, i) => d.classList.toggle('on', i < streak));
      streakEl.querySelector('.count').textContent = streak + ' / 5';
    }

    function next() {
      slot.innerHTML = '';
      const q = pick(VALUES_POOL);
      const { root: card } = questionCard(q, (_chosen, wasCorrect) => {
        total += 1;
        if (wasCorrect) correct += 1;
        streak = wasCorrect ? streak + 1 : 0;
        updateStreak();
        Store.recordAnswer(q.id, wasCorrect);
        if (streak >= 5) {
          Store.recordSession({ mode: 'values-drill', start: sessionStart, score: correct, total, passed: true });
          slot.innerHTML = '';
          slot.appendChild(el('div', { class: 'celebrate' }, [
            el('h2', { text: 'Nailed it!' }),
            el('p', { text: 'You answered 5 values questions correctly in a row.' }),
            el('div', { class: 'btn-row' }, [
              el('button', { type: 'button', class: 'btn btn-primary', text: 'Keep going', onClick: () => { streak = 0; updateStreak(); next(); } }),
              el('a', { class: 'btn', href: '#/home', text: 'Home' }),
            ]),
          ]));
          return;
        }
        card.appendChild(el('div', { class: 'btn-row' }, [
          el('button', { type: 'button', class: 'btn btn-primary', text: 'Next', onClick: next }),
        ]));
      });
      slot.appendChild(card);
    }

    updateStreak();
    next();
  }

  // ---------- REVIEW ----------
  function renderReview(root) {
    root.appendChild(backLink('#/home', 'Home'));
    root.appendChild(el('h1', { text: 'Review wrong answers' }));

    const stats = Store.read();
    const wrong = stats.wrongIds.map((id) => QS.find((q) => q.id === id)).filter(Boolean);
    if (!wrong.length) {
      root.appendChild(el('div', { class: 'empty', text: 'Nothing here yet. Your recent wrong answers will show up for re-attempt.' }));
      return;
    }

    const slot = el('div');
    root.appendChild(slot);
    let index = 0;

    function showOne() {
      slot.innerHTML = '';
      if (index >= wrong.length) {
        slot.appendChild(el('div', { class: 'empty', text: 'All caught up.' }));
        slot.appendChild(el('div', { class: 'btn-row' }, [
          el('a', { class: 'btn btn-primary', href: '#/home', text: 'Home' }),
        ]));
        return;
      }
      const q = wrong[index];
      const { root: card } = questionCard(q, (_chosen, wasCorrect) => {
        Store.recordAnswer(q.id, wasCorrect);
        card.appendChild(el('div', { class: 'btn-row' }, [
          el('button', { type: 'button', class: 'btn btn-primary', text: 'Next', onClick: () => { index += 1; showOne(); } }),
          el('a', { class: 'btn', href: '#/home', text: 'Home' }),
        ]));
      });
      slot.appendChild(card);
    }

    showOne();
  }

  // ---------- STATS ----------
  function renderStats(root) {
    root.appendChild(backLink('#/home', 'Home'));
    root.appendChild(el('h1', { text: 'Stats' }));
    const stats = Store.read();
    const byTopic = {};
    const byChapter = { 1: { c: 0, t: 0 }, 2: { c: 0, t: 0 }, 3: { c: 0, t: 0 }, 4: { c: 0, t: 0 } };
    let total = 0, correct = 0;
    Object.keys(stats.perQuestion).forEach((id) => {
      const q = QS.find((x) => x.id === id);
      if (!q) return;
      const r = stats.perQuestion[id];
      total += r.attempts;
      correct += r.correct;
      byChapter[q.chapter] = byChapter[q.chapter] || { c: 0, t: 0 };
      byChapter[q.chapter].t += r.attempts;
      byChapter[q.chapter].c += r.correct;
      byTopic[q.topic] = byTopic[q.topic] || { c: 0, t: 0 };
      byTopic[q.topic].t += r.attempts;
      byTopic[q.topic].c += r.correct;
    });

    const pct = total ? Math.round((correct / total) * 100) : 0;
    root.appendChild(el('div', { class: 'stat-tile' }, [el('span', { class: 'l', text: 'Questions attempted' }), el('span', { class: 'v', text: total })]));
    root.appendChild(el('div', { class: 'stat-tile' }, [el('span', { class: 'l', text: 'Overall accuracy' }), el('span', { class: 'v', text: pct + '%' })]));
    root.appendChild(el('div', { class: 'stat-tile' }, [el('span', { class: 'l', text: 'Recent sessions' }), el('span', { class: 'v', text: stats.sessions.length })]));

    root.appendChild(el('h2', { text: 'By chapter' }));
    Object.keys(byChapter).forEach((k) => {
      const { c, t } = byChapter[k];
      const p = t ? Math.round((c / t) * 100) : 0;
      root.appendChild(el('div', { class: 'heat-row' }, [
        el('div', { class: 'name', text: 'Part ' + k }),
        el('div', { class: 'heat-bar' }, [el('span', { style: 'width:' + p + '%' })]),
        el('div', { class: 'pct', text: t ? p + '%' : '—' }),
      ]));
    });

    const topicKeys = Object.keys(byTopic).sort();
    if (topicKeys.length) {
      root.appendChild(el('h2', { text: 'By topic' }));
      topicKeys.forEach((k) => {
        const { c, t } = byTopic[k];
        const p = t ? Math.round((c / t) * 100) : 0;
        root.appendChild(el('div', { class: 'heat-row' }, [
          el('div', { class: 'name', text: topicLabel(k) }),
          el('div', { class: 'heat-bar' }, [el('span', { style: 'width:' + p + '%' })]),
          el('div', { class: 'pct', text: p + '%' }),
        ]));
      });
    }

    root.appendChild(el('div', { class: 'btn-row' }, [
      el('button', {
        type: 'button', class: 'btn btn-danger', text: 'Reset all stats',
        onClick: () => { if (confirm('Reset all progress? This cannot be undone.')) { Store.reset(); handleRoute(); } },
      }),
    ]));
  }

  // ---------- Utilities ----------
  function emptyState(root, msg) {
    root.appendChild(backLink('#/home', 'Home'));
    root.appendChild(el('div', { class: 'empty', text: msg }));
  }

  // ---------- Boot ----------
  window.addEventListener('hashchange', handleRoute);
  window.addEventListener('DOMContentLoaded', handleRoute);
  if (document.readyState !== 'loading') handleRoute();

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }
})();
