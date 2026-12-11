/*
 * Binomial Builder (Lesson 7: adding binomials, C2.1)
 * Key move: x-terms together, numbers together. Perimeter means ALL the sides.
 * Traps from the handout: the sign belongs to the term ((2x + 3) + (x − 5) is 3x − 2, NOT 3x + 8);
 * perimeter means all the sides, not just two.
 */
(function () {
  'use strict';
  var U = window.U4, f = U.fmt, E = U.fmtExpr;

  function bin(minA, maxA) { return [U.randInt(minA || 1, maxA || 6), U.nonZero(-9, 9)]; }
  function show(b) { return '(' + E([[b[0], 'x'], [b[1], '']]) + ')'; }
  function plain(b) { return E([[b[0], 'x'], [b[1], '']]); }
  function sum(list) { return list.reduce(function (s, b) { return [s[0] + b[0], s[1] + b[1]]; }, [0, 0]); }
  function work(list) {
    var t = sum(list);
    return U.steps(['x-terms: ' + list.map(function (b) { return E([[b[0], 'x']]); }).join(' + ') + ' = ' + E([[t[0], 'x']]),
      'Numbers: ' + E(list.map(function (b) { return [b[1], '']; })) + ' = ' + f(t[1]),
      '<strong>' + plain(t) + '</strong>']);
  }
  function signSlip(list) { var t = sum(list.map(function (b) { return [b[0], Math.abs(b[1])]; })); return plain(t); }

  function addQ(name, k) {
    var list = [];
    for (var i = 0; i < k; i++) list.push(bin());
    // Make sure at least one number is negative so the sign matters.
    if (list.every(function (b) { return b[1] > 0; })) list[1][1] = -list[1][1];
    var t = sum(list), ans = plain(t);
    var m = [];
    if (signSlip(list) !== ans) m.push({ value: signSlip(list), msg: 'The sign belongs to the term: a − number is subtracted.' });
    return new U.Q({
      prompt: name + ' joins path pieces. Simplify ' + list.map(show).join(' + ') + '.',
      fields: [{ label: 'Simplest form', kind: 'expr', answer: ans, mistakes: m }],
      success: list.map(show).join(' + ') + ' = ' + ans + '.',
      hint: '<p>Combine like terms: x-terms together, numbers together. Keep each sign with its number.</p>',
      solution: work(list)
    });
  }

  function triangleQ(name) {
    var list = [bin(1, 4), bin(1, 4), bin(1, 4)];
    var t = sum(list), ans = plain(t);
    return new U.Q({
      prompt: 'A triangle-shaped level in ' + name + '’s world has sides ' + list.map(plain).join(', ') + '. Write its perimeter in simplest form.',
      fields: [{ label: 'Perimeter', kind: 'expr', answer: ans,
        mistakes: [{ value: plain(sum(list.slice(0, 2))), msg: 'Perimeter means ALL the sides: add all three.' }] }],
      success: 'All three sides: ' + ans + '.',
      hint: '<p>Perimeter: add every side. Then combine like terms.</p>',
      solution: work(list)
    });
  }

  function rectQ(name) {
    var L = [U.randInt(2, 5), U.randInt(1, 6)], W = [U.randInt(1, 3), U.nonZero(-4, 6)];
    var t = [2 * L[0] + 2 * W[0], 2 * L[1] + 2 * W[1]], ans = plain(t);
    return new U.Q({
      prompt: 'Pixie fences a rectangular map ' + plain(L) + ' long and ' + plain(W) + ' wide. Write the perimeter in simplest form.',
      fields: [{ label: 'Perimeter', kind: 'expr', answer: ans,
        mistakes: [{ value: plain(sum([L, W])), msg: 'Perimeter means ALL the sides. A rectangle has two lengths and two widths.' },
          { value: plain([L[0] * 2 + W[0] * 2, L[1] + W[1]]), msg: 'Double the numbers too: there are two lengths and two widths.' }] }],
      success: '2 lengths + 2 widths: ' + show(L) + ' + ' + show(W) + ' + ' + show(L) + ' + ' + show(W) + ' = ' + ans + '.',
      hint: '<p>A rectangle has 4 sides: length + width + length + width.</p>',
      solution: work([L, W, L, W])
    });
  }

  function missingQ(name) {
    var a = bin(1, 4), m = bin(1, 5), t = sum([a, m]);
    return new U.Q({
      prompt: name + ' needs one more path piece. Find the missing binomial: ' + show(a) + ' + ( ? ) = ' + plain(t),
      fields: [{ label: 'Missing binomial', kind: 'expr', answer: plain(m),
        mistakes: [{ value: plain([t[0] + a[0], t[1] + a[1]]), msg: 'Find what you ADD to ' + plain(a) + ' to get ' + plain(t) + '.' },
          { value: plain([t[0] - a[0], t[1] + a[1]]), msg: 'Numbers: from ' + f(a[1]) + ' to ' + f(t[1]) + '. What do you add?' }] }],
      success: 'From ' + E([[a[0], 'x']]) + ' to ' + E([[t[0], 'x']]) + ' is ' + E([[m[0], 'x']]) + '; from ' + f(a[1]) + ' to ' + f(t[1]) + ' is ' + f(m[1]) + '.',
      hint: '<p>x-terms: what do you add to ' + E([[a[0], 'x']]) + ' to get ' + E([[t[0], 'x']]) + '? Numbers: what do you add to ' + f(a[1]) + ' to get ' + f(t[1]) + '?</p>',
      solution: U.steps(['x-terms: ' + E([[t[0], 'x']]) + ' − ' + E([[a[0], 'x']]) + ' = ' + E([[m[0], 'x']]), 'Numbers: ' + f(t[1]) + ' − (' + f(a[1]) + ') = ' + f(m[1]), '<strong>' + plain(m) + '</strong>'])
    });
  }

  function valueQ(name) {
    var a = bin(1, 4), b = bin(1, 4), t = sum([a, b]), x = U.randInt(2, 6);
    return new U.Q({
      prompt: 'Level 1 takes ' + plain(a) + ' seconds and level 2 takes ' + plain(b) + ' seconds. Write the total time, then find it when x = ' + x + '.',
      fields: [
        { label: 'Total time', kind: 'expr', answer: plain(t) },
        { label: 'When x = ' + x, kind: 'num', answer: t[0] * x + t[1], suffix: 's' }
      ],
      success: plain(t) + ', and ' + t[0] + '(' + x + ') ' + (t[1] < 0 ? '− ' + f(-t[1]) : '+ ' + t[1]) + ' = ' + (t[0] * x + t[1]) + ' seconds.',
      hint: '<p>Add the binomials (x-terms together, numbers together). Then put x = ' + x + ' into your answer.</p>',
      solution: work([a, b]) + '<p>When x = ' + x + ': ' + t[0] + '(' + x + ') ' + (t[1] < 0 ? '− ' + f(-t[1]) : '+ ' + t[1]) + ' = <strong>' + (t[0] * x + t[1]) + ' s</strong></p>'
    });
  }

  function make(index, nextName) {
    var name = nextName();
    if (index === 0) return addQ(name, 2);
    if (index === 1) return addQ(name, 2);
    if (index === 2) return triangleQ(name);
    if (index === 3) return rectQ(name);
    if (index === 4) return missingQ(name);
    return Math.random() < 0.5 ? valueQ(name) : addQ(name, 3);
  }
  U.BANK.l7 = make;
})();
