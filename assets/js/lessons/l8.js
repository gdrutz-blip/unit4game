/*
 * Balance It (Lesson 8: solving one- and two-step equations, C2.3)
 * Key move: keep the balance, and undo in reverse order (subtract before you divide). Check in the ORIGINAL equation.
 * Traps from the handout: 26 ÷ 3 − 5 is wrong; 7 − 3x = 22 gives −3x = 15, so x = −5, not 5.
 */
(function () {
  'use strict';
  var U = window.U4, f = U.fmt;

  function mk(o) {
    return new U.Q({
      prompt: o.prompt,
      fields: [{ label: o.v + ' =', prefix: o.v + ' =', kind: 'num', answer: o.ans, mistakes: o.mistakes || [], wrong: 'Check: put your answer into the original equation.' }],
      success: o.success,
      hint: o.hint,
      solution: U.steps(o.steps)
    });
  }

  function oneStepQ() {
    var v = U.pick(['x', 'y', 'k', 'm']);
    if (Math.random() < 0.5) {
      var a = U.randInt(3, 9), x = U.randInt(3, 12), r = a * x;
      return mk({ v: v, ans: x, prompt: 'Balance It! Solve ' + a + v + ' = ' + r + '.',
        mistakes: [{ value: r - a, msg: a + v + ' means ' + a + ' × ' + v + ': undo it by DIVIDING by ' + a + '.' }],
        success: 'Divide both sides by ' + a + ': ' + v + ' = ' + x + '.',
        hint: '<p>' + a + v + ' means ' + a + ' × ' + v + '. Undo × ' + a + ' by dividing both sides by ' + a + '.</p>',
        steps: [r + ' ÷ ' + a + ' = ' + x, '<strong>' + v + ' = ' + x + '</strong>', 'Check: ' + a + ' × ' + x + ' = ' + r + ' ✓'] });
    }
    var d = U.randInt(3, 6), q = U.randInt(2, 9), n = d * q;
    return mk({ v: v, ans: n, prompt: 'Balance It! Solve ' + v + '/' + d + ' = ' + q + '.',
      mistakes: [{ value: q / d, msg: v + '/' + d + ' means ' + v + ' ÷ ' + d + ': undo it by MULTIPLYING by ' + d + '.' }],
      success: 'Multiply both sides by ' + d + ': ' + v + ' = ' + n + '.',
      hint: '<p>' + v + '/' + d + ' means ' + v + ' ÷ ' + d + '. Undo ÷ ' + d + ' by multiplying both sides by ' + d + '.</p>',
      steps: [q + ' × ' + d + ' = ' + n, '<strong>' + v + ' = ' + n + '</strong>'] });
  }

  function twoStepQ(neg) {
    var v = U.pick(['p', 'x', 'n', 'k']);
    var a = U.randInt(2, 9), x = neg ? -U.randInt(1, 8) : U.randInt(2, 12), b = U.nonZero(-15, 15), r = a * x + b;
    var eq = U.fmtExpr([[a, v], [b, '']]) + ' = ' + f(r);
    var m = [{ value: (r + b) / a, msg: 'Undo ' + (b > 0 ? '+ ' + b + ' by subtracting ' + b : '− ' + (-b) + ' by adding ' + (-b)) + '.' },
      { value: r / a - b, msg: 'Undo in reverse order: ' + (b > 0 ? 'subtract ' + b : 'add ' + (-b)) + ' FIRST, then divide by ' + a + '.' }];
    if (neg) m.push({ value: -x, msg: 'Keep the sign: ' + f(r - b) + ' ÷ ' + a + ' = ' + f(x) + '.' });
    return mk({ v: v, ans: x, prompt: 'Solve ' + eq + '.', mistakes: m,
      success: (b > 0 ? 'Subtract ' + b : 'Add ' + (-b)) + ': ' + a + v + ' = ' + f(r - b) + '. Divide by ' + a + ': ' + v + ' = ' + f(x) + '.',
      hint: '<p>The equation does × ' + a + ', then ' + (b > 0 ? '+ ' + b : '− ' + (-b)) + '. Undo in reverse order: ' + (b > 0 ? '− ' + b : '+ ' + (-b)) + ' first, then ÷ ' + a + '.</p>',
      steps: [eq, a + v + ' = ' + f(r) + (b > 0 ? ' − ' + b : ' + ' + (-b)) + ' = ' + f(r - b), v + ' = ' + f(r - b) + ' ÷ ' + a + ' = <strong>' + f(x) + '</strong>',
        'Check: ' + a + '(' + f(x) + ') ' + (b > 0 ? '+ ' + b : '− ' + (-b)) + ' = ' + f(r) + ' ✓'] });
  }

  function negCoefQ() {
    // 7 − 3x = 22 → x = −5
    var a = U.randInt(2, 6), x = U.nonZero(-7, 7), k = U.randInt(4, 20), r = k - a * x;
    return mk({ v: 'x', ans: x, prompt: 'Solve ' + k + ' − ' + a + 'x = ' + f(r) + '.',
      mistakes: [{ value: -x, msg: 'Keep the sign: ' + f(r) + ' − ' + k + ' = ' + f(r - k) + ', so −' + a + 'x = ' + f(r - k) + ' and x = ' + f(x) + '.' },
        { value: (r + k) / -a, msg: 'Subtract ' + k + ' from both sides first.' }],
      success: '−' + a + 'x = ' + f(r) + ' − ' + k + ' = ' + f(r - k) + ', so x = ' + f(r - k) + ' ÷ (−' + a + ') = ' + f(x) + '.',
      hint: '<p>Subtract ' + k + ' from both sides. Keep the minus with the ' + a + 'x: you get −' + a + 'x. Then divide by −' + a + '.</p>',
      steps: ['−' + a + 'x = ' + f(r) + ' − ' + k + ' = ' + f(r - k), 'x = ' + f(r - k) + ' ÷ (−' + a + ') = <strong>' + f(x) + '</strong>',
        'Check: ' + k + ' − ' + a + '(' + f(x) + ') = ' + f(r) + ' ✓'] });
  }

  function storyQ(name) {
    // had $T, bought n items at $c each, $L left: T − c·n = L
    var c = U.randInt(3, 15), n = U.randInt(2, 9), L = U.randInt(2, 20), T = c * n + L;
    var items = U.pick(['gem packs', 'skins', 'power-ups', 'shields']);
    return mk({ v: 'n', ans: n, prompt: name + ' had $' + T + ', bought some ' + items + ' at $' + c + ' each, and has $' + L + ' left. Write and solve ' + T + ' − ' + c + 'n = ' + L + '. How many ' + items + '?',
      mistakes: [{ value: (T + L) / c, msg: 'Take ' + T + ' from both sides: −' + c + 'n = ' + L + ' − ' + T + '.' }],
      success: T + ' − ' + L + ' = ' + (T - L) + ' was spent, and ' + (T - L) + ' ÷ ' + c + ' = ' + n + ' ' + items + '.',
      hint: '<p>How much did ' + name + ' spend? Then divide by the price of one.</p>',
      steps: [c + 'n = ' + T + ' − ' + L + ' = ' + (T - L), 'n = ' + (T - L) + ' ÷ ' + c + ' = <strong>' + n + '</strong>', 'Check: ' + T + ' − ' + c + ' × ' + n + ' = ' + L + ' ✓'] });
  }

  function fracQ() {
    var d = U.pick([2, 4, 5]), q = U.randInt(2, 8), b = U.randInt(1, 9), x = d * q, r = q + b;
    var lhs = d === 2 ? '1/2 x' : 'x/' + d;
    return mk({ v: 'x', ans: x, prompt: 'Solve ' + lhs + ' + ' + b + ' = ' + r + '.',
      mistakes: [{ value: q / d, msg: 'Undo ÷ ' + d + ' by MULTIPLYING by ' + d + '.' }, { value: (r * d) - b, msg: 'Undo in reverse order: subtract ' + b + ' first.' }],
      success: 'Subtract ' + b + ': ' + lhs + ' = ' + q + '. Multiply by ' + d + ': x = ' + x + '.',
      hint: '<p>Subtract ' + b + ' first. Then undo ÷ ' + d + ' by multiplying by ' + d + '.</p>',
      steps: [lhs + ' = ' + r + ' − ' + b + ' = ' + q, 'x = ' + q + ' × ' + d + ' = <strong>' + x + '</strong>'] });
  }

  function make(index, nextName) {
    if (index === 0) return oneStepQ();
    if (index === 1) return twoStepQ(false);
    if (index === 2) return twoStepQ(true);
    if (index === 3) return negCoefQ();
    if (index === 4) return fracQ();
    return storyQ(nextName());
  }
  U.BANK.l8 = make;
})();
