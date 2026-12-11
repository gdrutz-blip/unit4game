/*
 * Predict Duel (Lesson 11: coding with data, C3.1)
 * Key move: predict first. len counts, sum adds, max and min find the biggest and smallest,
 * sum(x) / len(x) is the mean (/ always gives a decimal), max(x) - min(x) is the range.
 * Traps from the handout: print indented inside the loop prints every time;
 * divide by len(pts), not a typed number.
 */
(function () {
  'use strict';
  var U = window.U4, f = U.fmt;
  var LISTS = ['pts', 'coins', 'times', 'scores', 'gems'];

  function listOf(k, lo, hi) { var a = []; for (var i = 0; i < k; i++) a.push(U.randInt(lo, hi)); return a; }
  function pyList(a) { return '[' + a.join(', ') + ']'; }
  function sum(a) { return a.reduce(function (s, x) { return s + x; }, 0); }
  function max(a) { return Math.max.apply(null, a); }
  function min(a) { return Math.min.apply(null, a); }
  /** Python prints a float from / with .0 when it's whole: 9.0 */
  function pyFloat(x) { x = U.clean(x); return x === Math.round(x) ? x + '.0' : String(x); }

  function lenSumQ() {
    var L = U.pick(LISTS), a = listOf(U.randInt(4, 6), 1, 15);
    return new U.Q({
      prompt: 'Predict Duel! What does this program print?',
      before: U.code(L + ' = ' + pyList(a) + '\nprint(len(' + L + '))\nprint(sum(' + L + '))'),
      fields: [
        { label: 'First line', kind: 'num', answer: a.length, mistakes: [{ value: sum(a), msg: 'len counts how many values. sum adds them.' }, { value: max(a), msg: 'len counts how many values are in the list.' }] },
        { label: 'Second line', kind: 'num', answer: sum(a), mistakes: [{ value: a.length, msg: 'sum adds up the values.' }] }
      ],
      success: 'len counts ' + a.length + ' values. sum adds them: ' + a.join(' + ') + ' = ' + sum(a) + '.',
      hint: '<p>len(' + L + ') is how many values. sum(' + L + ') adds them all.</p>',
      solution: U.steps(['len(' + L + '): count the values: <strong>' + a.length + '</strong>', 'sum(' + L + '): ' + a.join(' + ') + ' = <strong>' + sum(a) + '</strong>'])
    });
  }

  function rangeQ() {
    var L = U.pick(LISTS), a = listOf(U.randInt(5, 7), 2, 40);
    return new U.Q({
      prompt: 'What does this program print?',
      before: U.code(L + ' = ' + pyList(a) + '\nprint(max(' + L + ') - min(' + L + '))'),
      fields: [{ label: 'Output', kind: 'num', answer: max(a) - min(a),
        mistakes: [{ value: max(a), msg: 'That’s just max. Then subtract min.' }, { value: a[a.length - 1] - a[0], msg: 'max is the BIGGEST value and min is the SMALLEST, not the last and first.' }] }],
      success: 'max is ' + max(a) + ', min is ' + min(a) + ': ' + max(a) + ' − ' + min(a) + ' = ' + (max(a) - min(a)) + '. That’s the range.',
      hint: '<p>Find the biggest value (max) and the smallest (min), then subtract.</p>',
      solution: U.steps(['max(' + L + ') = ' + max(a), 'min(' + L + ') = ' + min(a), max(a) + ' − ' + min(a) + ' = <strong>' + (max(a) - min(a)) + '</strong>'])
    });
  }

  function meanQ() {
    var L = U.pick(LISTS), k = U.randInt(4, 6), a, s;
    do { a = listOf(k, 2, 20); s = sum(a); } while ((s / k * 100) % 1 !== 0); // keep means to 2 decimal places or fewer
    var mean = U.clean(s / k);
    return new U.Q({
      prompt: 'What does this program print?',
      before: U.code(L + ' = ' + pyList(a) + '\nprint(sum(' + L + ') / len(' + L + '))'),
      fields: [{ label: 'Output', kind: 'num', answer: pyFloat(mean),
        mistakes: [{ value: s, msg: 'That’s the sum. Then divide by len, the number of values.' }, { value: U.clean(s / (k - 1)), msg: 'There are ' + k + ' values. Count again.' }] }],
      success: s + ' ÷ ' + k + ' = ' + pyFloat(mean) + '. Python shows / as a decimal, like ' + pyFloat(mean) + '.',
      hint: '<p>sum(' + L + ') adds the values. len(' + L + ') counts them. The mean is sum ÷ len.</p>',
      solution: U.steps(['sum: ' + a.join(' + ') + ' = ' + s, 'len: ' + k, s + ' / ' + k + ' = <strong>' + pyFloat(mean) + '</strong>'])
    });
  }

  function countQ() {
    var L = U.pick(LISTS), a = listOf(U.randInt(5, 7), 0, 15), op = U.pick(['>=', '>', '<']), k = U.pick(a.concat([5, 8, 10]));
    function test(x) { return op === '>=' ? x >= k : op === '>' ? x > k : x < k; }
    var cnt = a.filter(test).length;
    var alt = op === '>=' ? a.filter(function (x) { return x > k; }).length : op === '>' ? a.filter(function (x) { return x >= k; }).length : a.filter(function (x) { return x <= k; }).length;
    var v = L.charAt(0);
    return new U.Q({
      prompt: 'What does this counting loop print?',
      before: U.code(L + ' = ' + pyList(a) + '\ncount = 0\nfor ' + v + ' in ' + L + ':\n    if ' + v + ' ' + op + ' ' + k + ':\n        count = count + 1\nprint(count)'),
      fields: [{ label: 'Output', kind: 'num', answer: cnt,
        mistakes: (alt !== cnt ? [{ value: alt, msg: 'Check the values equal to ' + k + ': ' + op + (op === '>=' ? ' includes ' : ' does not include ') + k + '.' }] : [])
          .concat([{ value: a.length, msg: 'The if picks which values count. Only those add 1.' }]) }],
      success: 'The values that pass “' + v + ' ' + op + ' ' + k + '”: ' + (a.filter(test).join(', ') || 'none') + '. That’s ' + cnt + '.',
      hint: '<p>The loop visits each value. The if picks which ones count. Go through the list and tick the values where ' + v + ' ' + op + ' ' + k + ' is true.</p>',
      solution: U.steps(a.map(function (x) { return x + ' ' + op + ' ' + k + '? ' + (test(x) ? 'yes, count +1' : 'no'); }).concat(['print(count) shows <strong>' + cnt + '</strong>']))
    });
  }

  function whichLineQ() {
    var L = U.pick(['m', 't', 'nums']);
    var jobs = [
      { job: 'the mean', right: 'print(sum(' + L + ') / len(' + L + '))', wrong: ['print(sum(' + L + '))', 'print(max(' + L + ') / len(' + L + '))', 'print(sum(' + L + ') / 4)'] },
      { job: 'the range', right: 'print(max(' + L + ') - min(' + L + '))', wrong: ['print(max(' + L + '))', 'print(max(' + L + ') + min(' + L + '))', 'print(len(' + L + '))'] },
      { job: 'how many values there are', right: 'print(len(' + L + '))', wrong: ['print(sum(' + L + '))', 'print(max(' + L + '))', 'print(count)'] }
    ];
    var j = U.pick(jobs), opts = U.shuffle([j.right].concat(j.wrong));
    return new U.Q({
      prompt: 'Which line prints ' + j.job + ' of a list called ' + L + '?',
      fields: [{ label: 'Pick one', kind: 'choice', options: opts.map(function (o) { return '<code>' + U.esc(o) + '</code>'; }), answer: opts.indexOf(j.right),
        mistakes: [{ value: opts.indexOf('print(sum(' + L + ') / 4)'), msg: 'Divide by len(' + L + '), not a typed number, so it works for any list.' },
          { test: function () { return true; }, msg: 'Mean: sum ÷ len. Range: max − min. How many: len.' }] }],
      success: j.right + ' prints ' + j.job + '.',
      hint: '<p>Mean: sum(x) / len(x). Range: max(x) - min(x). How many: len(x).</p>',
      solution: '<p><code>' + U.esc(j.right) + '</code></p>'
    });
  }

  function printInsideQ() {
    var L = U.pick(LISTS), a = listOf(U.randInt(4, 5), 1, 12), k = U.randInt(4, 8), v = L.charAt(0);
    var passes = a.filter(function (x) { return x > k; }).length;
    if (passes < 2) { a[0] = k + 2; a[1] = k + 4; passes = a.filter(function (x) { return x > k; }).length; }
    return new U.Q({
      prompt: 'Look where the print line is. How many numbers does this program print, and what is the LAST number it prints?',
      before: U.code(L + ' = ' + pyList(a) + '\ncount = 0\nfor ' + v + ' in ' + L + ':\n    if ' + v + ' > ' + k + ':\n        count = count + 1\n        print(count)'),
      fields: [
        { label: 'How many numbers', kind: 'num', answer: passes, mistakes: [{ value: 1, msg: 'The print is indented inside the if, so it runs every time the if is true.' }] },
        { label: 'Last number', kind: 'num', answer: passes }
      ],
      success: 'print is inside the if, so it prints ' + Array.apply(null, { length: passes }).map(function (_, i) { return i + 1; }).join(', ') + '. To print once, move print to the far left.',
      hint: '<p>Indents matter: a line under the if only runs when the if is true. Here, print runs every time count goes up.</p>',
      solution: U.steps(['Values more than ' + k + ': ' + a.filter(function (x) { return x > k; }).join(', '), 'Each one adds 1 and prints: ' + Array.apply(null, { length: passes }).map(function (_, i) { return i + 1; }).join(', '),
        '<strong>' + passes + '</strong> numbers, and the last is <strong>' + passes + '</strong>. Fix: move print(count) to the far left.'])
    });
  }

  function make(index) {
    if (index === 0) return lenSumQ();
    if (index === 1) return rangeQ();
    if (index === 2) return meanQ();
    if (index === 3) return countQ();
    if (index === 4) return whichLineQ();
    return printInsideQ();
  }
  U.BANK.l11 = make;
})();
