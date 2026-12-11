/*
 * Rule Breaker (Lesson 3: pattern rules, predict and solve for unknowns, C1.3)
 * Key move: to predict, put the step into the rule. To find the step, undo the rule in reverse order:
 * subtract first, then divide.
 * Traps from the handout: 51 ÷ 4 − 3 is wrong; not a whole number means never;
 * "more than": if the answer comes out whole, that step is EQUAL, so the first step MORE is the next one.
 */
(function () {
  'use strict';
  var U = window.U4, f = U.fmt;

  var THINGS = [['g', 'gems'], ['c', 'coins'], ['p', 'points'], ['x', 'XP']];

  function ruleOf() { var t = U.pick(THINGS); return { a: U.randInt(3, 9), b: U.randInt(1, 15), v: t[0], what: t[1] }; }
  function show(r) { return r.v + ' = ' + U.rule(r.a, r.b, 'n'); }

  function predictQ(name) {
    var r = ruleOf(), n = U.randInt(12, 40), ans = r.a * n + r.b;
    return new U.Q({
      prompt: 'The rule for ' + name + '’s ' + r.what + ' is ' + show(r) + ', where n is the level. How many ' + r.what + ' at level ' + n + '?',
      fields: [{ label: 'Level ' + n, kind: 'num', answer: ans, suffix: r.what,
        mistakes: [{ value: r.a * n, msg: 'Don’t forget the + ' + r.b + '.' }, { value: (r.a + r.b) * n, msg: 'Multiply first, then add: ' + r.a + ' × ' + n + ' + ' + r.b + '.' },
          { value: r.a * (n + r.b), msg: 'Multiply first, then add: ' + r.a + ' × ' + n + ' + ' + r.b + '.' }] }],
      success: r.a + ' × ' + n + ' + ' + r.b + ' = ' + ans + '. No need to list every level.',
      hint: '<p>Put the level into the rule: n = ' + n + '. ' + r.a + 'n means ' + r.a + ' × n.</p>',
      solution: U.steps([r.a + ' × ' + n + ' = ' + r.a * n, r.a * n + ' + ' + r.b + ' = <strong>' + ans + '</strong>'])
    });
  }

  function backwardsQ(name) {
    var r = ruleOf(), n = U.randInt(9, 30), target = r.a * n + r.b;
    var mistakes = [{ value: (target + r.b) / r.a, msg: 'Undo + ' + r.b + ' by SUBTRACTING ' + r.b + '.' },
      { value: target / r.a - r.b, msg: 'Undo in reverse order: subtract ' + r.b + ' first, then divide by ' + r.a + '.' }];
    return new U.Q({
      prompt: 'The rule is ' + show(r) + '. Which level gives exactly ' + target + ' ' + r.what + '?',
      fields: [{ label: 'Level', kind: 'num', answer: n, mistakes: mistakes, wrong: 'Check: put your level back into the rule.' }],
      success: target + ' − ' + r.b + ' = ' + (target - r.b) + ', and ' + (target - r.b) + ' ÷ ' + r.a + ' = ' + n + '. Check: ' + r.a + ' × ' + n + ' + ' + r.b + ' = ' + target + '.',
      hint: '<p>The rule does × ' + r.a + ', then + ' + r.b + '. Undo in reverse order: − ' + r.b + ', then ÷ ' + r.a + '.</p>' +
        '<p class="flow">' + target + ' → − ' + r.b + ' → ? → ÷ ' + r.a + ' → level ?</p>',
      solution: U.steps([target + ' − ' + r.b + ' = ' + (target - r.b), (target - r.b) + ' ÷ ' + r.a + ' = <strong>level ' + n + '</strong>',
        'Check: ' + r.a + ' × ' + n + ' + ' + r.b + ' = ' + target + ' ✓'])
    });
  }

  function everQ(name) {
    var r = ruleOf(), n = U.randInt(10, 30), yes = Math.random() < 0.5;
    var target = r.a * n + r.b + (yes ? 0 : U.randInt(1, r.a - 1));
    var q = (target - r.b) / r.a;
    var shown = yes ? String(q) : f(Math.round(q * 100) / 100) + (Math.abs(q * 100 - Math.round(q * 100)) > 1e-6 ? '…' : '');
    return new U.Q({
      prompt: 'Rule Breaker! The rule is ' + show(r) + '. Can a player ever have exactly ' + target + ' ' + r.what + '?',
      fields: [{ label: 'Pick one', kind: 'choice', options: ['Yes, at one level', 'No, never'], answer: yes ? 0 : 1,
        mistakes: [{ value: 0, msg: 'Work backwards: is the level a whole number?' }, { value: 1, msg: 'Work backwards: subtract ' + r.b + ', then divide by ' + r.a + '. Is it a whole number?' }] }],
      success: target + ' − ' + r.b + ' = ' + (target - r.b) + ', ÷ ' + r.a + ' = ' + shown + '. ' + (yes ? 'A whole number: level ' + q + '.' : 'Not a whole number, so never. Rule broken!'),
      hint: '<p>Work backwards: subtract ' + r.b + ', then divide by ' + r.a + '. A whole number means yes. Not a whole number means never.</p>',
      solution: U.steps([target + ' − ' + r.b + ' = ' + (target - r.b), (target - r.b) + ' ÷ ' + r.a + ' = ' + shown,
        yes ? 'A whole number, so <strong>yes, at level ' + q + '</strong>.' : 'Not a whole number, so <strong>never</strong>.'])
    });
  }

  function firstMoreQ(name, exact) {
    var r = ruleOf(), target, n;
    if (exact) { n = U.randInt(10, 30); target = r.a * n + r.b; }
    else { target = 10 * U.randInt(6, 20); if ((target - r.b) % r.a === 0) target += 1; }
    var q = (target - r.b) / r.a, ans = exact ? q + 1 : Math.ceil(q);
    return new U.Q({
      prompt: 'The rule is ' + show(r) + '. Which is the first level with MORE than ' + target + ' ' + r.what + '?',
      fields: [{ label: 'First level', kind: 'num', answer: ans,
        mistakes: exact ? [{ value: q, msg: 'Level ' + q + ' gives exactly ' + target + ', not MORE than ' + target + '.' }]
          : [{ value: Math.floor(q), msg: 'Level ' + Math.floor(q) + ' gives ' + (r.a * Math.floor(q) + r.b) + ', which isn’t more than ' + target + '. Round UP.' }] }],
      success: 'Check both: level ' + (ans - 1) + ' gives ' + (r.a * (ans - 1) + r.b) + ' and level ' + ans + ' gives ' + (r.a * ans + r.b) + '.',
      hint: '<p>Work backwards: − ' + r.b + ', then ÷ ' + r.a + '. Not whole? Round UP. Whole? That level is EQUAL, so the first level MORE is the next one.</p>',
      solution: U.steps([target + ' − ' + r.b + ' = ' + (target - r.b) + ', ÷ ' + r.a + ' = ' + f(Math.round(q * 100) / 100) + (exact ? '' : '…'),
        exact ? 'Level ' + q + ' gives exactly ' + target + ', so the first level with MORE is <strong>' + ans + '</strong>.' : 'Round up: <strong>level ' + ans + '</strong>.',
        'Check: level ' + (ans - 1) + ' gives ' + (r.a * (ans - 1) + r.b) + ', level ' + ans + ' gives ' + (r.a * ans + r.b) + '.'])
    });
  }

  function shrinkQ(name) {
    var a = U.randInt(3, 9), n = U.randInt(5, 14), t = U.randInt(4, 30), b = t + a * n;
    return new U.Q({
      prompt: name + '’s shield follows s = ' + b + ' − ' + a + 'n, where n is the number of hits. After how many hits is the shield at ' + t + '?',
      fields: [{ label: 'Hits', kind: 'num', answer: n,
        mistakes: [{ value: (b + t) / a, msg: 'The shield has LOST ' + b + ' − ' + t + ' = ' + (b - t) + '. Divide that by ' + a + '.' }, { value: t / a, msg: 'Find how much it lost first: ' + b + ' − ' + t + '.' }] }],
      success: 'It lost ' + b + ' − ' + t + ' = ' + (b - t) + ', and ' + (b - t) + ' ÷ ' + a + ' = ' + n + ' hits.',
      hint: '<p>Shrinking: how much has it lost? Subtract, then divide by the drop per hit.</p>',
      solution: U.steps(['Lost: ' + b + ' − ' + t + ' = ' + (b - t), (b - t) + ' ÷ ' + a + ' = <strong>' + n + ' hits</strong>', 'Check: ' + b + ' − ' + a + ' × ' + n + ' = ' + t + ' ✓'])
    });
  }

  function make(index, nextName) {
    var name = nextName();
    if (index === 0) return predictQ(name);
    if (index === 1) return backwardsQ(name);
    if (index === 2) return everQ(name);
    if (index === 3) return firstMoreQ(name, false);
    if (index === 4) return shrinkQ(name);
    return firstMoreQ(name, true);
  }
  U.BANK.l3 = make;
})();
