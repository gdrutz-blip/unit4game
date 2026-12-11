/*
 * Decimal Ladder (Lesson 4: patterns with decimals and fractions, C1.4)
 * Key move: same form as always, rate × n + initial value, with a decimal or fraction rate.
 * Traps from the handout: after 0.9 comes 1.0, not 0.10; ÷ 0.5 is the same as × 2.
 */
(function () {
  'use strict';
  var U = window.U4, f = U.fmt, c = U.clean;

  var RATES = [0.25, 0.5, 0.75, 1.5, 0.2, 0.3, 0.4, 0.6];
  var STARTS = [0.25, 0.5, 0.75, 1.25, 1.5, 2, 0.4, 0.8, 1.2];

  function seq(r, b, from, k) { var o = []; for (var n = from; n < from + k; n++) o.push(c(b + r * n)); return o; }

  function rateQ(name) {
    var r = U.pick(RATES), b = U.pick(STARTS), s = seq(r, b, 1, 4);
    return new U.Q({
      prompt: name + '’s jump boost after levels 1, 2, 3, 4 is ' + s.map(f).join(', ') + ' m. What is the rate of change?',
      fields: [{ label: 'Rate of change', kind: 'num', answer: r, suffix: 'm per level',
        mistakes: [{ value: s[0], msg: 'That’s the value at level 1. The rate is the change from one level to the next.' }] }],
      success: f(s[1]) + ' − ' + f(s[0]) + ' = ' + f(r) + ' each level.',
      hint: '<p>Subtract one value from the next. Line up the decimal points.</p>',
      solution: U.steps([f(s[1]) + ' − ' + f(s[0]) + ' = <strong>' + f(r) + '</strong>', 'Check: ' + f(s[2]) + ' − ' + f(s[1]) + ' = ' + f(r) + ' too.'])
    });
  }

  function ruleQ(name) {
    var r = U.pick(RATES), b = U.pick(STARTS), s = seq(r, b, 1, 4);
    return new U.Q({
      prompt: name + '’s boost after levels 1, 2, 3, 4 is ' + s.map(f).join(', ') + '. Write the rule for the boost b after n levels.',
      before: U.table(['Level n', 'Boost'], s.map(function (v, i) { return [i + 1, f(v)]; })),
      fields: [{ label: 'b =', prefix: 'b =', kind: 'expr', answer: U.rule(r, b, 'n'),
        mistakes: [{ value: U.rule(r, c(b + r), 'n'), msg: 'Use the step-0 value: work back one step from level 1.' },
          { value: U.rule(b, r, 'n'), msg: 'The rate goes with n.' }] }],
      success: 'Rate ' + f(r) + ', step 0 is ' + f(s[0]) + ' − ' + f(r) + ' = ' + f(b) + ': b = ' + U.rule(r, b, 'n') + '.',
      hint: '<p>Rate × n + initial value. Find the rate, then work back one step from level 1 to find step 0.</p>',
      solution: U.steps(['Rate: ' + f(s[1]) + ' − ' + f(s[0]) + ' = ' + f(r), 'Step 0: ' + f(s[0]) + ' − ' + f(r) + ' = ' + f(b), '<strong>b = ' + U.rule(r, b, 'n') + '</strong>'])
    });
  }

  function predictQ(name) {
    var r = U.pick([0.5, 0.25, 1.5, 0.2]), b = U.pick(STARTS), n = U.randInt(8, 24), ans = c(r * n + b);
    return new U.Q({
      prompt: 'The rule for ' + name + '’s jump height is h = ' + U.rule(r, b, 'n') + ' metres. Find the height at level ' + n + '.',
      fields: [{ label: 'Level ' + n, kind: 'num', answer: ans, suffix: 'm',
        mistakes: [{ value: c(r * n), msg: 'Don’t forget the + ' + f(b) + '.' }, { value: c((r + b) * n), msg: 'Multiply first: ' + f(r) + ' × ' + n + ', then add ' + f(b) + '.' }] }],
      success: f(r) + ' × ' + n + ' = ' + f(c(r * n)) + ', + ' + f(b) + ' = ' + f(ans) + ' m.',
      hint: '<p>Put n = ' + n + ' into the rule. ' + (r === 0.5 ? '0.5 × ' + n + ' is half of ' + n + '.' : r === 0.25 ? '0.25 × ' + n + ' is a quarter of ' + n + '.' : '') + '</p>',
      solution: U.steps([f(r) + ' × ' + n + ' = ' + f(c(r * n)), f(c(r * n)) + ' + ' + f(b) + ' = <strong>' + f(ans) + ' m</strong>'])
    });
  }

  function nextQ(name) {
    // Ladders that cross a whole number, like 0.3, 0.6, 0.9, 1.2.
    var r = U.pick([0.3, 0.4, 0.2, 0.25, 0.6]), b;
    var s;
    for (;;) {
      b = U.pick([0, 0.1, 0.2, 0.3, 0.4, 0.5, 1.2, 1.3, 2.1, 2.2]);
      s = seq(r, b, 1, 4);
      if (Math.floor(s[2]) !== Math.floor(s[3])) break;
    }
    var shown = s.slice(0, 3), ans = s[3];
    var bad = parseFloat(String(Math.floor(shown[2])) + '.' + String(Math.round((shown[2] % 1 + r) * 100)).replace(/0$/, ''));
    return new U.Q({
      prompt: 'Decimal Ladder! ' + name + '’s ladder goes ' + shown.map(f).join(', ') + ', … What comes next?',
      fields: [{ label: 'Next', kind: 'num', answer: ans,
        mistakes: [{ value: bad, msg: 'After 0.9 comes 1.0, not 0.10. Line up the decimal points: ' + f(shown[2]) + ' + ' + f(r) + '.' },
          { value: c(shown[2] + r / 10), msg: 'Line up the decimal points when you add ' + f(r) + '.' }] }],
      success: f(shown[2]) + ' + ' + f(r) + ' = ' + f(ans) + '.',
      hint: '<p>Find the rate, then add it. Line up the decimal points: after 0.9 comes 1.0.</p>',
      solution: U.steps(['Rate: ' + f(shown[1]) + ' − ' + f(shown[0]) + ' = ' + f(r), f(shown[2]) + ' + ' + f(r) + ' = <strong>' + f(ans) + '</strong>'])
    });
  }

  function halfQ(name) {
    // Timer t = start − 1/2 n or − 0.25n: which level shows a value?
    var r = U.pick([0.5, 0.25, 1.5]), n = U.randInt(4, 16), start = Math.ceil(r * n) + U.randInt(2, 15), t = c(start - r * n);
    var rText = r === 0.5 ? '1/2' : r === 0.25 ? '1/4' : '1.5';
    return new U.Q({
      prompt: name + '’s level timer follows t = ' + start + ' − ' + rText + 'n seconds, where n is the level. At which level does the timer show ' + f(t) + ' seconds?',
      fields: [{ label: 'Level', kind: 'num', answer: n,
        mistakes: [{ value: c((start - t) * r), msg: '÷ ' + rText + ' means “how many ' + (r === 1.5 ? 'groups of 1.5' : r === 0.5 ? 'halves' : 'quarters') + '?”' + (r === 0.5 ? ' It’s the same as × 2.' : r === 0.25 ? ' It’s the same as × 4.' : '') },
          { value: c((start + t) / r), msg: 'It has LOST ' + start + ' − ' + f(t) + ' seconds. Start there.' }] }],
      success: 'It lost ' + start + ' − ' + f(t) + ' = ' + f(start - t) + ' seconds, and ' + f(start - t) + ' ÷ ' + rText + ' = ' + n + '.',
      hint: '<p>How much has it lost? Then divide by ' + rText + '. ' + (r === 0.5 ? '÷ 1/2 is the same as × 2.' : r === 0.25 ? '÷ 1/4 is the same as × 4.' : '') + '</p>',
      solution: U.steps(['Lost: ' + start + ' − ' + f(t) + ' = ' + f(c(start - t)), f(c(start - t)) + ' ÷ ' + rText + ' = <strong>level ' + n + '</strong>'])
    });
  }

  function inPatternQ(name) {
    var r = U.pick([0.5, 0.25]), b = U.pick([0.25, 1.25, 0.75, 1.5]), yes = Math.random() < 0.5;
    var n = U.randInt(8, 30), target = c(r * n + b + (yes ? 0 : r / 2));
    var q = c((target - b) / r);
    return new U.Q({
      prompt: 'Is ' + f(target) + ' in the pattern ' + U.rule(r, b, 'n') + '?',
      fields: [{ label: 'Pick one', kind: 'choice', options: ['Yes', 'No, never'], answer: yes ? 0 : 1,
        mistakes: [{ value: 0, msg: 'Subtract ' + f(b) + ', then divide by ' + f(r) + '. Is it a whole step?' }, { value: 1, msg: 'Subtract ' + f(b) + ', then divide by ' + f(r) + '. Is it a whole step?' }] }],
      success: f(target) + ' − ' + f(b) + ' = ' + f(c(target - b)) + ', ÷ ' + f(r) + ' = ' + f(q) + '. ' + (yes ? 'A whole number: step ' + q + '.' : 'Not whole, so never.'),
      hint: '<p>Subtract the initial value, then divide by the rate. Whole number = yes. ÷ ' + f(r) + ' is the same as × ' + (1 / r) + '.</p>',
      solution: U.steps([f(target) + ' − ' + f(b) + ' = ' + f(c(target - b)), f(c(target - b)) + ' ÷ ' + f(r) + ' = ' + f(q), yes ? '<strong>Yes</strong>, at step ' + q + '.' : 'Not a whole step, so <strong>never</strong>.'])
    });
  }

  function make(index, nextName) {
    var name = nextName();
    if (index === 0) return rateQ(name);
    if (index === 1) return nextQ(name);
    if (index === 2) return ruleQ(name);
    if (index === 3) return predictQ(name);
    if (index === 4) return halfQ(name);
    return inPatternQ(name);
  }
  U.BANK.l4 = make;
})();
