/*
 * Target Score (Lesson 5: evaluating expressions with rational numbers, C2.2)
 * Key move: replace each letter with its value, in brackets, then multiply before you add or subtract.
 * Traps from the handout: don't work left to right (30 − 2 × 4 is 30 − 8);
 * 10 − 2m when m = −4 is 10 − 2(−4) = 18, not 2.
 */
(function () {
  'use strict';
  var U = window.U4, f = U.fmt, br = U.br, c = U.clean;

  function oneVarQ(name) {
    // a·x + b or b − a·x with a negative x
    var a = U.randInt(2, 7), b = U.randInt(1, 12), x = -U.randInt(2, 6), minus = Math.random() < 0.5;
    var exprText = minus ? b + ' − ' + a + 'x' : a + 'x − ' + b;
    var ans = minus ? b - a * x : a * x - b;
    var mistakes = minus ? [{ value: b + a * x, msg: 'Keep the sign: ' + b + ' − ' + a + '(' + f(x) + ') = ' + b + ' + ' + f(-a * x) + '.' },
      { value: (b - a) * x, msg: 'Don’t work left to right. Multiply first: ' + a + ' × (' + f(x) + ').' }]
      : [{ value: -a * x - b, msg: a + ' × (' + f(x) + ') is negative: ' + f(a * x) + '.' }, { value: a * x + b, msg: 'It’s − ' + b + ', so subtract ' + b + '.' }];
    return new U.Q({
      prompt: 'Evaluate ' + exprText + ' when x = ' + f(x) + '.',
      fields: [{ label: 'Value', kind: 'num', answer: ans, mistakes: mistakes }],
      success: (minus ? b + ' − ' + a + '(' + f(x) + ') = ' + b + ' + ' + f(-a * x) : a + '(' + f(x) + ') − ' + b + ' = ' + f(a * x) + ' − ' + b) + ' = ' + f(ans) + '.',
      hint: '<p>Replace x with (' + f(x) + '), in brackets. Multiply first. A negative times a positive is negative.</p>',
      solution: U.steps([minus ? b + ' − ' + a + '(' + f(x) + ')' : a + '(' + f(x) + ') − ' + b,
        minus ? b + ' − (' + f(a * x) + ') = ' + b + ' + ' + f(-a * x) : f(a * x) + ' − ' + b, '= <strong>' + f(ans) + '</strong>'])
    });
  }

  function scoreQ(name, decimals) {
    // S = 3p − 2m + 0.5b
    var p = decimals ? U.pick([4.5, 5.5, 6.5, 7.5]) : U.randInt(4, 12), m = U.randInt(1, 6), b = 2 * U.randInt(1, 8);
    var ans = c(3 * p - 2 * m + 0.5 * b);
    var leftToRight = c((3 * p - 2) * m + 0.5 * b);
    return new U.Q({
      prompt: 'Pixel Run scores with S = 3p − 2m + 0.5b (p = points, m = misses, b = bonus coins). ' + name + ' has p = ' + f(p) + ', m = ' + m + ' and b = ' + b + '. Find the score.',
      fields: [{ label: 'S =', prefix: 'S =', kind: 'num', answer: ans,
        mistakes: [{ value: leftToRight, msg: 'Don’t work left to right: multiply first. 3(' + f(p) + ') − 2(' + m + ') + 0.5(' + b + ').' },
          { value: c(3 * p + 2 * m + 0.5 * b), msg: 'Each miss TAKES AWAY 2: subtract 2m.' },
          { value: c(3 * p - 2 * m + 2 * b), msg: '0.5b means 0.5 × b, which is half of b.' },
          { value: c(3 * p - 2 * m + b + 0.5), msg: '0.5b means 0.5 × b, which is half of b.' }] }],
      success: '3(' + f(p) + ') − 2(' + m + ') + 0.5(' + b + ') = ' + f(3 * p) + ' − ' + 2 * m + ' + ' + b / 2 + ' = ' + f(ans) + '.',
      hint: '<p>Substitute each value in brackets, then multiply before you add or subtract.</p><p class="flow">3(' + f(p) + ') − 2(' + m + ') + 0.5(' + b + ')</p>',
      solution: U.steps(['3(' + f(p) + ') − 2(' + m + ') + 0.5(' + b + ')', '= ' + f(3 * p) + ' − ' + 2 * m + ' + ' + b / 2, '= <strong>' + f(ans) + '</strong>'])
    });
  }

  function negTwoQ(name) {
    // −2m + 0.5b with negatives, or 10 − 2m with m negative
    var m = -U.randInt(2, 6), b = -2 * U.randInt(1, 6), k = U.randInt(6, 15);
    var ans = c(k - 2 * m + 0.5 * b);
    return new U.Q({
      prompt: 'Evaluate ' + k + ' − 2m + 0.5b when m = ' + f(m) + ' and b = ' + f(b) + '.',
      fields: [{ label: 'Value', kind: 'num', answer: ans,
        mistakes: [{ value: c(k + 2 * m + 0.5 * b), msg: '− 2(' + f(m) + ') is + ' + f(-2 * m) + ': two negatives make a positive.' },
          { value: c(k - 2 * m - 0.5 * b), msg: '0.5(' + f(b) + ') is negative: ' + f(0.5 * b) + '.' }] }],
      success: k + ' − 2(' + f(m) + ') + 0.5(' + f(b) + ') = ' + k + ' + ' + f(-2 * m) + ' + (' + f(0.5 * b) + ') = ' + f(ans) + '.',
      hint: '<p>Brackets keep the signs straight: ' + k + ' − 2(' + f(m) + ') + 0.5(' + f(b) + ').</p>',
      solution: U.steps([k + ' − 2(' + f(m) + ') + 0.5(' + f(b) + ')', '= ' + k + ' + ' + f(-2 * m) + ' + (' + f(0.5 * b) + ')', '= <strong>' + f(ans) + '</strong>'])
    });
  }

  function fractionQ(name) {
    // 1/2 x + 3, 3/4 x − 1/2 y
    var x = 4 * U.randInt(1, 6), y = -2 * U.randInt(1, 5);
    var ans = c(0.75 * x - 0.5 * y);
    return new U.Q({
      prompt: 'Evaluate 3/4 x − 1/2 y when x = ' + x + ' and y = ' + f(y) + '.',
      fields: [{ label: 'Value', kind: 'num', answer: ans,
        mistakes: [{ value: c(0.75 * x + 0.5 * y), msg: '− 1/2(' + f(y) + ') = + ' + f(-0.5 * y) + ': subtracting a negative adds.' }] }],
      success: '3/4(' + x + ') − 1/2(' + f(y) + ') = ' + f(0.75 * x) + ' − (' + f(0.5 * y) + ') = ' + f(0.75 * x) + ' + ' + f(-0.5 * y) + ' = ' + f(ans) + '.',
      hint: '<p>3/4 of ' + x + ': divide by 4, then multiply by 3. Then 1/2 of ' + f(y) + '. Keep the signs in brackets.</p>',
      solution: U.steps(['3/4(' + x + ') = ' + f(0.75 * x), '1/2(' + f(y) + ') = ' + f(0.5 * y), f(0.75 * x) + ' − (' + f(0.5 * y) + ') = ' + f(0.75 * x) + ' + ' + f(-0.5 * y) + ' = <strong>' + f(ans) + '</strong>'])
    });
  }

  function compareQ(nextName) {
    var A = nextName(), B = nextName();
    function S(p, m, b) { return c(3 * p - 2 * m + 0.5 * b); }
    var pa, ma, ba, pb, mb, bb, sa, sb;
    do {
      pa = U.randInt(5, 10); ma = U.randInt(0, 4); ba = 2 * U.randInt(0, 6);
      pb = U.randInt(5, 10); mb = U.randInt(0, 4); bb = 2 * U.randInt(0, 6);
      sa = S(pa, ma, ba); sb = S(pb, mb, bb);
    } while (sa === sb || Math.abs(sa - sb) > 6 || (pa > pb) === (sa > sb));
    var win = sa > sb ? 0 : 1;
    return new U.Q({
      prompt: 'Who scores more with S = 3p − 2m + 0.5b? ' + A + ' has p = ' + pa + ', m = ' + ma + ', b = ' + ba + '. ' + B + ' has p = ' + pb + ', m = ' + mb + ', b = ' + bb + '.',
      fields: [
        { label: A + '’s score', kind: 'num', answer: sa },
        { label: B + '’s score', kind: 'num', answer: sb },
        { label: 'Who scores more?', kind: 'choice', options: [A, B], answer: win, mistakes: [{ value: 1 - win, msg: 'More points doesn’t always win: the misses and bonus count too.' }] }
      ],
      success: A + ': ' + f(sa) + '. ' + B + ': ' + f(sb) + '. ' + [A, B][win] + ' wins.',
      hint: '<p>Evaluate S for each player: substitute in brackets, multiply first.</p>',
      solution: U.steps([A + ': 3(' + pa + ') − 2(' + ma + ') + 0.5(' + ba + ') = ' + 3 * pa + ' − ' + 2 * ma + ' + ' + ba / 2 + ' = ' + f(sa),
        B + ': 3(' + pb + ') − 2(' + mb + ') + 0.5(' + bb + ') = ' + 3 * pb + ' − ' + 2 * mb + ' + ' + bb / 2 + ' = ' + f(sb),
        '<strong>' + [A, B][win] + '</strong> scores more.'])
    });
  }

  function make(index, nextName) {
    if (index === 0) return oneVarQ(nextName());
    if (index === 1) return scoreQ(nextName(), false);
    if (index === 2) return negTwoQ(nextName());
    if (index === 3) return scoreQ(nextName(), true);
    if (index === 4) return fractionQ(nextName());
    return compareQ(nextName);
  }
  U.BANK.l5 = make;
})();
