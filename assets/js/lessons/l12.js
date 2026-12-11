/*
 * Fix the Code (Lesson 12: reading and altering code, C3.2)
 * Key move: a loop visits every value; the if line picks which values count.
 * Change one line, change the outcome.
 * Traps from the handout: total = c replaces the total (use total = total + c);
 * indents matter: a line under the if only runs when the if is true.
 */
(function () {
  'use strict';
  var U = window.U4;
  var LISTS = [['coins', 'c'], ['gems', 'g'], ['players', 'p'], ['scores', 's']];

  function listOf(k, lo, hi) { var a = []; for (var i = 0; i < k; i++) a.push(U.randInt(lo, hi)); return a; }
  function pyList(a) { return '[' + a.join(', ') + ']'; }
  function sum(a) { return a.reduce(function (s, x) { return s + x; }, 0); }

  function totalQ() {
    var L = U.pick(LISTS), a = listOf(U.randInt(4, 6), 2, 20);
    return new U.Q({
      prompt: 'What does this program print?',
      before: U.code(L[0] + ' = ' + pyList(a) + '\ntotal = 0\nfor ' + L[1] + ' in ' + L[0] + ':\n    total = total + ' + L[1] + '\nprint(total)'),
      fields: [{ label: 'Output', kind: 'num', answer: sum(a), mistakes: [{ value: a[a.length - 1], msg: 'total = total + ' + L[1] + ' ADDS each value on.' }, { value: a.length, msg: 'It adds the values, not counts them.' }] }],
      success: 'It adds every value: ' + a.join(' + ') + ' = ' + sum(a) + '. print(sum(' + L[0] + ')) does the same job in one line.',
      hint: '<p>Follow total through the loop: start at 0, add each value.</p>',
      solution: U.steps(a.map(function (x, i) { return 'total = ' + sum(a.slice(0, i)) + ' + ' + x + ' = ' + sum(a.slice(0, i + 1)); }).concat(['print(total) shows <strong>' + sum(a) + '</strong>']))
    });
  }

  function bugQ() {
    var L = U.pick(LISTS), a = listOf(U.randInt(4, 5), 2, 20);
    var lineOpts = ['total = total + ' + L[1], 'total = ' + L[1] + ' + 1', 'total = 0', 'print(' + L[1] + ')'];
    var opts = U.shuffle(lineOpts);
    return new U.Q({
      prompt: 'This program should print the total of ' + L[0] + ', but it has a bug. What does it print now, and which line fixes the bug?',
      before: U.code(L[0] + ' = ' + pyList(a) + '\ntotal = 0\nfor ' + L[1] + ' in ' + L[0] + ':\n    total = ' + L[1] + '\nprint(total)'),
      fields: [
        { label: 'It prints', kind: 'num', answer: a[a.length - 1], mistakes: [{ value: sum(a), msg: 'Not yet: total = ' + L[1] + ' REPLACES the total each time.' }] },
        { label: 'Change line 4 to', kind: 'choice', options: opts.map(function (o) { return '<code>' + U.esc(o) + '</code>'; }), answer: opts.indexOf(lineOpts[0]),
          mistakes: [{ test: function () { return true; }, msg: 'The total has to keep what it had AND add the new value.' }] }
      ],
      success: 'total = ' + L[1] + ' replaces the total, so only the last value (' + a[a.length - 1] + ') is left. total = total + ' + L[1] + ' adds each one on.',
      hint: '<p>total = ' + L[1] + ' replaces the total with the newest value. Which line keeps the old total and adds?</p>',
      solution: U.steps(['Each pass replaces total, so it ends as the last value: <strong>' + a[a.length - 1] + '</strong>', 'Fix: <strong><code>total = total + ' + L[1] + '</code></strong>, which prints ' + sum(a) + '.'])
    });
  }

  function ifTotalQ() {
    var L = U.pick(LISTS), a = listOf(U.randInt(5, 6), 1, 18), k = U.randInt(6, 12), v = L[1];
    var picked = a.filter(function (x) { return x >= k; });
    if (!picked.length) { a[0] = k + 3; picked = a.filter(function (x) { return x >= k; }); }
    return new U.Q({
      prompt: 'The if line picks which values count. What does this print?',
      before: U.code(L[0] + ' = ' + pyList(a) + '\ntotal = 0\nfor ' + v + ' in ' + L[0] + ':\n    if ' + v + ' >= ' + k + ':\n        total = total + ' + v + '\nprint(total)'),
      fields: [{ label: 'Output', kind: 'num', answer: sum(picked),
        mistakes: [{ value: sum(a), msg: 'Only the values where ' + v + ' >= ' + k + ' get added.' }, { value: picked.length, msg: 'It adds the values that pass, it doesn’t count them.' },
          { value: sum(a.filter(function (x) { return x > k; })), msg: '>= includes ' + k + ' itself.' }] }],
      success: 'Values with ' + v + ' >= ' + k + ': ' + picked.join(', ') + '. Total: ' + sum(picked) + '.',
      hint: '<p>Go through the list. Only add the values where the if is true.</p>',
      solution: U.steps([v + ' >= ' + k + ' for: ' + picked.join(', '), picked.join(' + ') + ' = <strong>' + sum(picked) + '</strong>'])
    });
  }

  function changeQ() {
    var L = U.pick(LISTS), v = L[1], k = U.randInt(3, 8);
    var jobs = [
      { want: 'at least ' + k, right: 'if ' + v + ' >= ' + k + ':', wrong: ['if ' + v + ' > ' + k + ':', 'if ' + v + ' <= ' + k + ':', 'if ' + v + ' == ' + k + ':'] },
      { want: 'under ' + k, right: 'if ' + v + ' < ' + k + ':', wrong: ['if ' + v + ' <= ' + k + ':', 'if ' + v + ' > ' + k + ':', 'count = count - 1'] },
      { want: 'more than ' + k, right: 'if ' + v + ' > ' + k + ':', wrong: ['if ' + v + ' >= ' + k + ':', 'if ' + v + ' < ' + k + ':', 'if ' + k + ' > ' + v + ':'] }
    ];
    var j = U.pick(jobs), opts = U.shuffle([j.right].concat(j.wrong));
    return new U.Q({
      prompt: 'Pixie wants this loop to count the ' + L[0] + ' that are ' + j.want + '. Which if line should go on line 3?',
      before: U.code('count = 0\nfor ' + v + ' in ' + L[0] + ':\n    ???\n        count = count + 1\nprint(count)'),
      fields: [{ label: 'Line 3', kind: 'choice', options: opts.map(function (o) { return '<code>' + U.esc(o) + '</code>'; }), answer: opts.indexOf(j.right),
        mistakes: [{ test: function () { return true; }, msg: '“At least” is >=, “more than” is >, “under” is <.' }] }],
      success: j.want + ' is <code>' + U.esc(j.right) + '</code>.',
      hint: '<p>At least ' + k + ': ' + k + ' counts (>=). More than ' + k + ': ' + k + ' doesn’t count (>). Under ' + k + ': <.</p>',
      solution: '<p><code>' + U.esc(j.right) + '</code></p>'
    });
  }

  function bestQ() {
    var L = U.pick(LISTS), a = listOf(U.randInt(5, 6), 3, 40), v = L[1];
    var mx = Math.max.apply(null, a);
    var trace = [], best = 0;
    a.forEach(function (x) { if (x > best) { best = x; trace.push(x); } });
    return new U.Q({
      prompt: 'This loop keeps a “best so far”. What does it print?',
      before: U.code(L[0] + ' = ' + pyList(a) + '\nbest = 0\nfor ' + v + ' in ' + L[0] + ':\n    if ' + v + ' > best:\n        best = ' + v + '\nprint(best)'),
      fields: [{ label: 'Output', kind: 'num', answer: mx, mistakes: [{ value: a[a.length - 1], msg: 'best only changes when a value is BIGGER than best so far.' }] }],
      success: 'best goes ' + trace.join(' → ') + '. It ends as the biggest value, ' + mx + '. print(max(' + L[0] + ')) does the same job.',
      hint: '<p>Follow best: it starts at 0 and only changes when a value is bigger than it.</p>',
      solution: U.steps(['best changes: ' + trace.join(' → '), 'print(best) shows <strong>' + mx + '</strong>'])
    });
  }

  function loopVsLinesQ() {
    var L = U.pick(LISTS), a = listOf(U.randInt(4, 5), 2, 12);
    var lines = 'total = 0\n' + a.map(function (x) { return 'total = total + ' + x; }).join('\n') + '\nprint(total)';
    var opts = U.shuffle(['print(sum(' + L[0] + '))', 'print(len(' + L[0] + '))', 'print(max(' + L[0] + '))', 'print(' + L[0] + ')']);
    return new U.Q({
      prompt: 'This program adds ' + L[0] + ' = ' + pyList(a) + ' one line at a time. What does it print, and which ONE line does the same job for the list?',
      before: U.code(lines),
      fields: [
        { label: 'It prints', kind: 'num', answer: sum(a) },
        { label: 'One line', kind: 'choice', options: opts.map(function (o) { return '<code>' + U.esc(o) + '</code>'; }), answer: opts.indexOf('print(sum(' + L[0] + '))'),
          mistakes: [{ test: function () { return true; }, msg: 'Which function adds up a list?' }] }
      ],
      success: a.join(' + ') + ' = ' + sum(a) + '. print(sum(' + L[0] + ')) gives the same in one line, and still works when the list changes.',
      hint: '<p>Add the numbers. sum adds a list, len counts it, max finds the biggest.</p>',
      solution: U.steps([a.join(' + ') + ' = <strong>' + sum(a) + '</strong>', 'Same job in one line: <strong><code>print(sum(' + L[0] + '))</code></strong>'])
    });
  }

  function make(index) {
    if (index === 0) return totalQ();
    if (index === 1) return bugQ();
    if (index === 2) return ifTotalQ();
    if (index === 3) return changeQ();
    if (index === 4) return bestQ();
    return loopVsLinesQ();
  }
  U.BANK.l12 = make;
})();
