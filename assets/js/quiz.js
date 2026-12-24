// Runs the quiz list (/quiz/) and the quiz player (/quiz/play/?quiz=ID).
(function () {
  'use strict';
  var ALL = window.QUIZZES;
  var PASS = 80; // percent shown as the target on the results page
  var PARTS = [
    ['Gathering your tools', 1, 4], ['Starting up and configuring your system', 5, 9],
    ['Managing your system', 10, 14], ['Securing your system', 15, 19],
    ['Troubleshooting your system', 20, 24], ['Automating your system', 25, 28],
    ['Virtual and cloud environments', 29, 31]
  ];

  // Private browsing can block storage, so quizzes must work without it.
  function read(key) { try { return JSON.parse(localStorage.getItem('lpq-' + key)); } catch (e) { return null; } }
  function write(key, value) { try { localStorage.setItem('lpq-' + key, JSON.stringify(value)); } catch (e) { /* not saved */ } }
  function byId(id) { return ALL.filter(function (z) { return z.id === id; })[0]; }
  function shuffle(list) {
    for (var i = list.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), t = list[i];
      list[i] = list[j]; list[j] = t;
    }
    return list;
  }
  function range(n) { return Array.from({ length: n }, function (_, i) { return i; }); }

  /* ---------- quiz list ---------- */
  function status(id) {
    var run = read('run-' + id), best = read('best-' + id);
    if (run && !run.done && run.items.some(function (x) { return x.checked; })) return 'In progress';
    return best === null ? '' : 'Best ' + best + '%';
  }
  var list = document.getElementById('chapters');
  if (list) {
    list.innerHTML = PARTS.map(function (p) {
      var rows = '';
      for (var n = p[1]; n <= p[2]; n++) {
        var z = byId('ch' + (n < 10 ? '0' : '') + n);
        rows += '<li><a href="play/?quiz=' + z.id + '"><span class="n">' + n + '</span><span>' + z.title +
          '</span><span class="s">' + (status(z.id) || z.q.length + ' questions') + '</span></a></li>';
      }
      return '<h3>' + p[0] + '</h3><ul class="qlist">' + rows + '</ul>';
    }).join('');
    document.querySelectorAll('[data-score]').forEach(function (e) { e.textContent = status(e.dataset.score); });
  }

  /* ---------- quiz player ---------- */
  var app = document.getElementById('quiz');
  if (!app) return;
  var id = new URLSearchParams(location.search).get('quiz');
  var quiz = id === 'mixed' ? { id: id, title: 'Mixed practice' } : byId(id);
  if (!quiz) { app.innerHTML = '<h1>Quiz not found</h1><p>Pick one from the <a href="../">list of quizzes</a>.</p>'; return; }
  var name = /^ch/.test(id) ? 'Chapter ' + Number(id.slice(2)) + ': ' + quiz.title : quiz.title;
  document.title = name + ' · Linux+ quizzes';

  // Each item remembers its question (quiz id + position), answer order, picks and whether it was checked.
  function item(ref) {
    return { ref: ref, order: shuffle(range(byId(ref[0]).q[ref[1]][1].length)), picks: [], checked: false };
  }
  function question(x) { var z = byId(x.ref[0]); return z && z.q[x.ref[1]]; }
  function fresh(refs) {
    if (!refs) {
      if (id === 'mixed') {
        refs = [];
        ALL.forEach(function (z) { z.q.forEach(function (_, i) { refs.push([z.id, i]); }); });
        refs = shuffle(refs).slice(0, 90);
      } else refs = quiz.q.map(function (_, i) { return [id, i]; });
    }
    return { at: 0, items: refs.map(item), done: false, retry: false };
  }
  function valid(r) {
    return r && Array.isArray(r.items) && r.items.length > 0 && r.at < r.items.length && r.items.every(function (x) {
      var q = question(x); return q && q[1].length === x.order.length;
    }) && (r.retry || id === 'mixed' || r.items.length === quiz.q.length);
  }
  function correct(x) {
    var want = question(x)[2];
    return x.checked && x.picks.length === want.length && want.every(function (w) { return x.picks.indexOf(w) >= 0; });
  }

  var run = read('run-' + id);
  if (!valid(run)) run = fresh();
  function save() { write('run-' + id, run); }
  function on(sel, fn) { app.querySelectorAll(sel).forEach(function (b) { b.onclick = function () { fn(b); }; }); }
  function begin(refs) { run = fresh(refs); run.retry = !!refs; save(); show(true); }

  function show(focus) {
    if (run.done) results(); else ask();
    if (focus) { var h = app.querySelector('[tabindex]'); window.scrollTo(0, 0); h.focus({ preventScroll: true }); }
  }

  function ask() {
    var x = run.items[run.at], q = question(x), n = run.items.length, need = q[2].length;
    var answered = run.items.filter(function (y) { return y.checked; }).length;
    var last = run.at === n - 1;
    app.innerHTML = '<h1>' + name + '</h1><div class="count">Question ' + (run.at + 1) + ' of ' + n + (run.retry ? ' (missed questions)' : '') +
      '</div><div class="bar"><i style="width:' + answered / n * 100 + '%"></i></div>' +
      '<div class="q" tabindex="-1">' + q[0] + '</div><div class="opts">' + x.order.map(function (o, k) {
        var picked = x.picks.indexOf(o) >= 0, right = q[2].indexOf(o) >= 0, cls = '', mark = '';
        if (x.checked && right) { cls = ' right'; mark = picked ? 'Correct' : 'Correct answer'; }
        else if (x.checked && picked) { cls = ' wrong'; mark = 'Not correct'; }
        return '<button type="button" class="opt' + cls + '" data-o="' + o + '" aria-pressed="' + picked + '"' + (x.checked ? ' disabled' : '') + '><b>' +
          'ABCDEF'[k] + '</b><span>' + q[1][o] + '</span>' + (mark ? '<span class="mark">' + mark + '</span>' : '') + '</button>';
      }).join('') + '</div><div aria-live="polite">' + (x.checked ? '<div class="why"><strong class="' + (correct(x) ? 'good">Correct.' : 'no">Not quite.') +
      '</strong> ' + q[3] + '</div>' : '') + '</div><div class="row">' +
      '<button type="button" class="btn ghost" id="back"' + (run.at ? '' : ' disabled') + '>Back</button>' +
      (x.checked ? '' : '<button type="button" class="btn" id="check"' + (x.picks.length === need ? '' : ' disabled') + '>Check answer</button>') +
      '<button type="button" class="btn' + (x.checked ? '' : ' ghost') + '" id="next">' + (last ? 'See results' : x.checked ? 'Next question' : 'Skip') + '</button></div>';
    on('.opt', function (b) {
      var o = Number(b.dataset.o), i = x.picks.indexOf(o);
      if (need === 1) x.picks = [o];
      else if (i >= 0) x.picks.splice(i, 1);
      else if (x.picks.length < need) x.picks.push(o);
      else return;
      save(); ask(); app.querySelector('[data-o="' + o + '"]').focus();
    });
    on('#check', function () { x.checked = true; save(); ask(); app.querySelector('#next').focus({ preventScroll: true }); });
    on('#back', function () { run.at--; save(); show(true); });
    on('#next', function () {
      if (!last) run.at++;
      else {
        run.done = true;
        var pct = percent(), best = read('best-' + id);
        if (!run.retry && (best === null || pct > best)) write('best-' + id, pct);
      }
      save(); show(true);
    });
  }

  function percent() { return Math.round(run.items.filter(correct).length / run.items.length * 100); }

  function results() {
    var n = run.items.length, miss = run.items.filter(function (x) { return !correct(x); }), pct = percent();
    var skipped = run.items.filter(function (x) { return !x.checked; }).length;
    app.innerHTML = '<h1 tabindex="-1">' + name + ': results</h1><div class="total"><b>' + (n - miss.length) + '/' + n + '</b>' + pct + '% correct</div>' +
      '<p>' + (pct >= PASS ? 'You are at or above the ' + PASS + '% target.' : 'Aim for ' + PASS + '% before you move on. Review the questions below, then try the missed ones again.') +
      (skipped ? ' ' + skipped + ' unanswered ' + (skipped === 1 ? 'question counts' : 'questions count') + ' as missed.' : '') + '</p><div class="row">' +
      (miss.length ? '<button type="button" class="btn" id="retry">Retry missed (' + miss.length + ')</button>' : '') +
      (skipped ? '<button type="button" class="btn ghost" id="resume">Go back to unanswered</button>' : '') +
      '<button type="button" class="btn ghost" id="again">' + (id === 'mixed' ? 'New set of 90' : 'Start again') + '</button></div>' +
      (miss.length ? '<h2>Review</h2>' : '<p>Nothing missed. Nice work.</p>') + miss.map(function (x) {
        var q = question(x), say = function (a) { return a.map(function (o) { return q[1][o]; }).join(', '); };
        return '<div class="miss"><p><strong>' + q[0] + '</strong></p><p class="no">Your answer: ' + (x.checked ? say(x.picks) : 'none') +
          '</p><p class="good">Correct answer: ' + say(q[2]) + '</p><p>' + q[3] + '</p></div>';
      }).join('');
    on('#retry', function () { begin(miss.map(function (x) { return x.ref; })); });
    on('#again', function () { begin(); });
    on('#resume', function () {
      run.done = false; run.at = run.items.findIndex(function (x) { return !x.checked; }); save(); show(true);
    });
  }
  show(false);
})();
