/*
 * Equation Quick Draw (Lesson 2: tables, graphs, expressions and equations, C1.2)
 * Key move: expression = rate × n + initial value. Check it with the table: n = 0 must give the initial value.
 * Traps from the handout: start 20, +5 is 5n + 20 (NOT 20n + 5); use the step-0 value; 5n means 5 × n.
 */
(function () {
  'use strict';
  var U = window.U4, f = U.fmt;

  var STORIES = [
    { what: 'XP', start: 'starts with', each: 'earns', per: 'each quest', step: 'quests', v: 'x' },
    { what: 'coins', start: 'starts with', each: 'collects', per: 'each level', step: 'levels', v: 'c' },
    { what: 'gems', start: 'has', each: 'finds', per: 'in each chest', step: 'chests', v: 'g' }
  ];
  var SHRINKS = [
    { what: 'shield strength', start: 'starts at', each: 'drops', per: 'with each hit', step: 'hits', v: 's' },
    { what: 'seconds left', start: 'starts at', each: 'loses', per: 'each level', step: 'levels', v: 't' }
  ];

  function tableFor(r, b, from, to, head) {
    var rows = [];
    for (var n = from; n <= to; n++) rows.push([n, f(b + r * n)]);
    return U.table(['Step n', head], rows);
  }
  function exprMistakes(r, b, v) {
    var m = [
      { value: U.rule(b, r, v), msg: 'The rate goes with n. Start ' + f(b) + ', change ' + f(r) + ' each step is ' + U.rule(r, b, v) + ', not ' + U.rule(b, r, v) + '.' },
      { value: U.rule(r, b + r, v), msg: 'Use the step-0 value for the number on its own, not the step-1 value.' }
    ];
    if (r < 0) m.push({ value: U.rule(-r, b, v), msg: 'It shrinks, so the rate is negative: ' + U.rule(r, b, v) + '.' },
      { value: U.fmtExpr([[-r, v], [-b, '']]), msg: 'Check with n = 0: it must give the starting value, ' + f(b) + '.' });
    return m;
  }
  function checkLine(r, b, v) {
    return 'Check: n = 0 gives ' + f(b) + ' and n = 1 gives ' + f(r) + ' + ' + f(b) + ' = ' + f(b + r) + '.';
  }

  /** Table with steps 0..3 → expression. */
  function tableQ(name, shrink) {
    var r = shrink ? -U.randInt(2, 6) : U.randInt(2, 9), b = shrink ? U.randInt(30, 60) : U.randInt(3, 25);
    var fromOne = Math.random() < 0.5;
    var from = fromOne ? 1 : 0;
    return new U.Q({
      prompt: name + ' made a table of a pattern in Pixel Run. Write an expression for the value at step n.',
      before: tableFor(r, b, from, from + 3, 'Value'),
      fields: [{ label: 'Expression', kind: 'expr', answer: U.rule(r, b, 'n'), mistakes: exprMistakes(r, b, 'n'), wrong: 'Find the rate (the change each step), then the step-0 value.' }],
      success: 'Rate ' + f(r) + ', step 0 is ' + f(b) + ': ' + U.rule(r, b, 'n') + '. ' + checkLine(r, b),
      hint: '<p>Expression = rate × n + initial value. ' + (fromOne ? 'This table starts at step 1, so work back one step to find step 0.' : 'The step-0 row is the initial value.') + '</p>',
      solution: U.steps(['Rate: ' + f(b + 2 * r) + ' − ' + f(b + r) + ' = ' + f(r) + ' each step.',
        'Initial value (step 0): ' + (fromOne ? f(b + r) + (r < 0 ? ' + ' + f(-r) : ' − ' + f(r)) + ' = ' : '') + f(b) + '.',
        'Expression: <strong>' + U.rule(r, b, 'n') + '</strong>. ' + checkLine(r, b)])
    });
  }

  /** Story → equation. */
  function storyQ(name, shrink) {
    var s = U.pick(shrink ? SHRINKS : STORIES);
    var r = shrink ? -U.randInt(2, 8) : U.randInt(2, 9), b = shrink ? 5 * U.randInt(8, 16) : U.randInt(5, 30);
    if (!shrink && b === r) b++;
    return new U.Q({
      prompt: (shrink ? name + '’s ' + s.what + ' ' + s.start + ' ' + f(b) + ' and ' + s.each + ' ' + f(Math.abs(r)) + ' ' + s.per
        : name + ' starts with ' + f(b) + ' ' + s.what + ' and ' + s.each + ' ' + f(r) + ' ' + s.what + ' ' + s.per) +
        '. Write an equation for ' + s.v + ', the ' + s.what + ' after n ' + s.step + '.',
      fields: [{ label: s.v + ' =', kind: 'expr', answer: U.rule(r, b, 'n'), mistakes: exprMistakes(r, b, 'n'), prefix: s.v + ' =' }],
      success: s.v + ' = ' + U.rule(r, b, 'n') + '. ' + checkLine(r, b),
      hint: '<p>Rate × n + initial value. The rate is how much it changes each step' + (shrink ? ' (negative, because it drops)' : '') + '. The initial value is where it starts.</p>',
      solution: U.steps(['Starts at ' + f(b) + ': that’s the initial value.', 'Changes by ' + f(r) + ' each step: that’s the rate, so it goes with n.',
        '<strong>' + s.v + ' = ' + U.rule(r, b, 'n') + '</strong>'])
    });
  }

  /** Dot graph → expression. */
  function graphQ(name) {
    var shrink = Math.random() < 0.35;
    var r = shrink ? -U.randInt(2, 5) : U.randInt(2, 6), b = shrink ? U.randInt(20, 30) : U.randInt(1, 12);
    var pts = [0, 1, 2, 3, 4].map(function (n) { return [n, b + r * n]; });
    return new U.Q({
      prompt: name + ' graphed a pattern. Write an expression for the value at step n.',
      before: U.dotGraph(pts),
      fields: [{ label: 'Expression', kind: 'expr', answer: U.rule(r, b, 'n'), mistakes: exprMistakes(r, b, 'n') }],
      success: 'It meets the vertical axis at ' + f(b) + ' and goes ' + (r > 0 ? 'up' : 'down') + ' ' + f(Math.abs(r)) + ' each step: ' + U.rule(r, b, 'n') + '.',
      hint: '<p>The graph meets the vertical axis (step 0) at the initial value. It goes up (or down) by the rate each step.</p>',
      solution: U.steps(['Step 0: ' + f(b) + ' (initial value).', 'Each step: ' + (r > 0 ? 'up ' : 'down ') + f(Math.abs(r)) + ' (rate ' + f(r) + ').', '<strong>' + U.rule(r, b, 'n') + '</strong>'])
    });
  }

  /** Expression → values (5n means 5 × n). */
  function useQ(name) {
    var r = U.randInt(3, 9), b = U.randInt(2, 20), n1 = U.randInt(3, 6), n2 = U.randInt(10, 15);
    var e = U.rule(r, b, 'n');
    return new U.Q({
      prompt: 'Pixie’s XP rule is x = ' + e + ', where n is the number of quests. Find the XP after ' + n1 + ' quests and after ' + n2 + ' quests.',
      fields: [
        { label: 'n = ' + n1, kind: 'num', answer: r * n1 + b, prefix: 'x =',
          mistakes: [{ value: +(String(r) + String(n1)) + b, msg: r + 'n means ' + r + ' × n, not ' + r + ' next to ' + n1 + '.' },
            { value: r * n1, msg: 'Don’t forget the + ' + b + '.' }, { value: (r + b) * n1, msg: 'Multiply first: ' + r + ' × ' + n1 + ', then add ' + b + '.' }] },
        { label: 'n = ' + n2, kind: 'num', answer: r * n2 + b, prefix: 'x =',
          mistakes: [{ value: r * n2, msg: 'Don’t forget the + ' + b + '.' }, { value: (r + b) * n2, msg: 'Multiply first, then add ' + b + '.' }] }
      ],
      success: r + ' × ' + n1 + ' + ' + b + ' = ' + (r * n1 + b) + ' and ' + r + ' × ' + n2 + ' + ' + b + ' = ' + (r * n2 + b) + '.',
      hint: '<p>Put the number of quests in for n. ' + r + 'n means ' + r + ' × n. Multiply first, then add.</p>',
      solution: U.steps(['n = ' + n1 + ': ' + r + ' × ' + n1 + ' + ' + b + ' = ' + (r * n1) + ' + ' + b + ' = <strong>' + (r * n1 + b) + '</strong>',
        'n = ' + n2 + ': ' + r + ' × ' + n2 + ' + ' + b + ' = ' + (r * n2) + ' + ' + b + ' = <strong>' + (r * n2 + b) + '</strong>'])
    });
  }

  /** Which expression matches the table? (choices include the traps) */
  function matchQ(name) {
    var r = U.randInt(2, 7), b = U.randInt(3, 12);
    if (b === r) b++;
    var right = U.rule(r, b, 'n');
    var opts = U.shuffle([right, U.rule(b, r, 'n'), U.rule(r, b + r, 'n'), U.rule(1, b, 'n')]);
    var msgs = {};
    msgs[U.rule(b, r, 'n')] = 'The rate goes with n: the number with n is how much it changes each step.';
    msgs[U.rule(r, b + r, 'n')] = 'That one uses the step-1 value. Check n = 0: it must give ' + b + '.';
    msgs[U.rule(1, b, 'n')] = 'That one only grows by 1 each step.';
    return new U.Q({
      prompt: name + ' made this table. Which expression matches it?',
      before: tableFor(r, b, 1, 4, 'Value'),
      fields: [{
        label: 'Pick one', kind: 'choice', options: opts, answer: opts.indexOf(right),
        mistakes: opts.filter(function (o) { return o !== right; }).map(function (o) { return { value: opts.indexOf(o), msg: msgs[o] }; })
      }],
      success: right + ': n = 1 gives ' + (r + b) + ', n = 2 gives ' + (2 * r + b) + '.',
      hint: '<p>The table starts at step 1. Find the rate, then work back to step 0. Test each choice with n = 1.</p>',
      solution: U.steps(['Rate: ' + (2 * r + b) + ' − ' + (r + b) + ' = ' + r + '.', 'Step 0: ' + (r + b) + ' − ' + r + ' = ' + b + '.', '<strong>' + right + '</strong>'])
    });
  }

  function make(index, nextName) {
    var name = nextName();
    if (index === 0) return tableQ(name, false);
    if (index === 1) return storyQ(name, false);
    if (index === 2) return storyQ(name, true);
    if (index === 3) return graphQ(name);
    if (index === 4) return useQ(name);
    return Math.random() < 0.5 ? matchQ(name) : tableQ(name, true);
  }
  U.BANK.l2 = make;
})();
