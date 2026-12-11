/*
 * Pattern Race (Lesson 1: linear patterns, rate of change and initial value, C1.1)
 * Key move: find the change from step to step (the rate), then work back one step to step 0 (the initial value).
 * Traps from the handout: the first number is usually step 1, a shrinking pattern has a negative rate,
 * and growing is not the same as linear.
 */
(function () {
  'use strict';
  var U = window.U4, f = U.fmt;

  var GROW = [
    { thing: 'coins', after: 'after levels', who: 'collects' },
    { thing: 'gems', after: 'in chests', who: 'finds' },
    { thing: 'XP', after: 'after quests', who: 'earns' },
    { thing: 'jump height (cm)', after: 'after upgrades', who: 'unlocks' }
  ];
  var SHRINK = [
    { thing: 'shield', after: 'after hits' },
    { thing: 'seconds left', after: 'after levels' },
    { thing: 'energy', after: 'after rounds' },
    { thing: 'lava distance (m)', after: 'after jumps' }
  ];

  /** Values at steps 1..k for rate r and initial value b. */
  function vals(r, b, k) { var out = []; for (var n = 1; n <= k; n++) out.push(b + r * n); return out; }
  function list(a) { return a.map(f).join(', '); }
  function changeTable(r, b, k, head) {
    var rows = [], ch = [];
    for (var n = 1; n <= k; n++) { rows.push([n, f(b + r * n)]); if (n < k) ch.push((r > 0 ? '+' : '−') + f(Math.abs(r))); }
    return U.table(['Step n', head], rows, ch);
  }

  function growing() { return { r: U.randInt(2, 9), b: U.randInt(1, 12), c: U.pick(GROW) }; }
  function shrinking() { return { r: -U.randInt(3, 9), b: U.randInt(60, 99), c: U.pick(SHRINK) }; }

  function rateQ(name, p, shrink) {
    var v = vals(p.r, p.b, 4);
    return new U.Q({
      prompt: name + '’s ' + p.c.thing + ' ' + p.c.after + ' 1, 2, 3, 4: ' + list(v) + '. What is the rate of change?',
      fields: [{
        label: 'Rate of change', kind: 'num', answer: p.r, suffix: 'per step',
        mistakes: [
          { value: -p.r, msg: shrink ? 'It’s shrinking, so the rate is negative: ' + f(p.r) + ', not ' + f(-p.r) + '.' : 'It’s growing, so the rate is positive.' },
          { value: v[0], msg: 'That’s the value at step 1. The rate is the CHANGE from one step to the next.' },
          { value: p.b, msg: 'That’s the initial value. The rate is the change from one step to the next.' }
        ],
        wrong: 'Subtract one value from the next one.'
      }],
      success: f(v[1]) + ' − ' + f(v[0]) + ' = ' + f(p.r) + ', and it’s the same every step.',
      hint: '<p>Rate of change = next value − this value. ' + (shrink ? 'Going down? The rate is negative.' : '') + '</p>' + changeTable(p.r, p.b, 4, p.c.thing),
      solution: U.steps([f(v[1]) + ' − ' + f(v[0]) + ' = <strong>' + f(p.r) + '</strong>', 'Check: ' + f(v[2]) + ' − ' + f(v[1]) + ' = ' + f(p.r) + ' too.']) + changeTable(p.r, p.b, 4, p.c.thing)
    });
  }

  function startQ(name, p, shrink) {
    var v = vals(p.r, p.b, 4);
    return new U.Q({
      prompt: name + '’s ' + p.c.thing + ' ' + p.c.after + ' 1, 2, 3, 4: ' + list(v) + '. What is the initial value (step 0)?',
      fields: [{
        label: 'Initial value', kind: 'num', answer: p.b,
        mistakes: [
          { value: v[0], msg: 'The first number in the list is step 1, not step 0. Work back one step.' },
          { value: v[0] + p.r, msg: 'That’s step 2. Step 0 comes BEFORE step 1: ' + (shrink ? 'on a shrinking pattern, work back by adding.' : 'work back by subtracting the rate.') }
        ]
      }],
      success: 'Step 1 is ' + f(v[0]) + '. One step back: ' + f(v[0]) + (shrink ? ' + ' + f(-p.r) : ' − ' + f(p.r)) + ' = ' + f(p.b) + '.',
      hint: '<p>Initial value = the value at step 0. Find the rate, then work back one step from step 1. ' +
        (shrink ? 'Shrinking? Work back by adding.' : '') + '</p>' + changeTable(p.r, p.b, 4, p.c.thing),
      solution: U.steps(['Rate: ' + f(v[1]) + ' − ' + f(v[0]) + ' = ' + f(p.r) + '.',
        'Step 0 is one step before step 1: ' + f(v[0]) + (shrink ? ' + ' + f(-p.r) : ' − ' + f(p.r)) + ' = <strong>' + f(p.b) + '</strong>.'])
    });
  }

  function bothQ(name, p) {
    var v = vals(p.r, p.b, 4), shrink = p.r < 0;
    return new U.Q({
      prompt: 'Pixie tests a new character for ' + name + '. Its ' + p.c.thing + ' ' + p.c.after + ' 1, 2, 3, 4: ' + list(v) + '. Find the rate of change and the initial value.',
      fields: [
        { label: 'Rate of change', kind: 'num', answer: p.r,
          mistakes: [{ value: -p.r, msg: shrink ? 'It’s shrinking, so the rate is negative.' : 'It’s growing, so the rate is positive.' }] },
        { label: 'Initial value (step 0)', kind: 'num', answer: p.b,
          mistakes: [{ value: v[0], msg: 'The first number is step 1. Work back one step for step 0.' },
            { value: v[0] + p.r, msg: 'Work back the other way: step 0 comes BEFORE step 1.' }] }
      ],
      success: 'Rate ' + f(p.r) + ', and step 0 is ' + f(v[0]) + (shrink ? ' + ' + f(-p.r) : ' − ' + f(p.r)) + ' = ' + f(p.b) + '.',
      hint: '<p>Rate: the change each step. Initial value: work back one step from step 1.</p>' + changeTable(p.r, p.b, 4, p.c.thing),
      solution: U.steps(['Rate: ' + f(v[1]) + ' − ' + f(v[0]) + ' = <strong>' + f(p.r) + '</strong>',
        'Initial value: ' + f(v[0]) + (shrink ? ' + ' + f(-p.r) : ' − ' + f(p.r)) + ' = <strong>' + f(p.b) + '</strong>'])
    });
  }

  function linearQ(name) {
    var kinds = ['linear', 'linear', 'double', 'square', 'growing'];
    var k = U.pick(kinds), seq, why;
    var a = U.randInt(1, 6), r = U.randInt(2, 7);
    if (k === 'linear') { seq = [a, a + r, a + 2 * r, a + 3 * r, a + 4 * r]; why = 'It changes by +' + r + ' every step, so it is linear.'; }
    else if (k === 'double') { seq = [a, 2 * a, 4 * a, 8 * a, 16 * a]; why = 'The changes are +' + a + ', +' + 2 * a + ', +' + 4 * a + ', +' + 8 * a + ': not the same every step, so it is NOT linear.'; }
    else if (k === 'square') { seq = [1, 4, 9, 16, 25]; why = 'The changes are +3, +5, +7, +9: not the same every step, so it is NOT linear.'; }
    else { seq = [a, a + 1, a + 3, a + 6, a + 10]; why = 'The changes are +1, +2, +3, +4: growing, but not by the same amount, so it is NOT linear.'; }
    var lin = k === 'linear';
    return new U.Q({
      prompt: name + ' writes down a pattern for the bonus level: ' + list(seq) + ', … Is it linear?',
      fields: [{
        label: 'This pattern is…', kind: 'choice', options: ['Linear', 'Not linear'], answer: lin ? 0 : 1,
        mistakes: [{ value: 0, msg: 'It grows, but growing is not the same as linear. Check the change between each pair of numbers.' },
          { value: 1, msg: 'Check the change between each pair: is it the same every time?' }]
      }],
      success: why,
      hint: '<p>Linear means it changes by the SAME amount every step. Write the change between each pair of numbers.</p>',
      solution: '<p>' + why + '</p>'
    });
  }

  function nextQ(name) {
    var shrink = Math.random() < 0.4;
    var p = shrink ? { r: -U.randInt(2, 6), b: U.randInt(40, 70), c: U.pick(SHRINK) } : { r: U.randInt(3, 9), b: U.randInt(2, 15), c: U.pick(GROW) };
    var n = U.randInt(6, 8), v = vals(p.r, p.b, 4), ans = p.b + p.r * n;
    return new U.Q({
      prompt: name + '’s ' + p.c.thing + ' ' + p.c.after + ' 1, 2, 3, 4: ' + list(v) + ', … The pattern keeps going the same way. What is the value at step ' + n + '?',
      fields: [{
        label: 'Step ' + n, kind: 'num', answer: ans,
        mistakes: [{ value: v[3] + p.r, msg: 'That’s step 5. Keep going to step ' + n + '.' },
          { value: v[3] - p.r * (n - 4), msg: shrink ? 'It’s shrinking, so keep subtracting.' : 'It’s growing, so keep adding.' }]
      }],
      success: 'From step 4, add ' + (n - 4) + ' more changes of ' + f(p.r) + ': ' + f(v[3]) + (p.r < 0 ? ' − ' : ' + ') + f(Math.abs(p.r) * (n - 4)) + ' = ' + f(ans) + '.',
      hint: '<p>Find the rate, then keep adding it (subtracting if it shrinks) until step ' + n + '.</p>',
      solution: U.steps(['Rate: ' + f(p.r) + ' each step.', 'Steps 5 to ' + n + ': ' + vals(p.r, p.b, n).slice(4).map(f).join(', ') + '.', 'Step ' + n + ' is <strong>' + f(ans) + '</strong>.'])
    });
  }

  function make(index, nextName) {
    var name = nextName();
    if (index === 0) return rateQ(name, growing(), false);
    if (index === 1) return startQ(name, growing(), false);
    if (index === 2) return rateQ(name, shrinking(), true);
    if (index === 3) return startQ(name, shrinking(), true);
    if (index === 4) return linearQ(name);
    return Math.random() < 0.5 ? bothQ(name, Math.random() < 0.5 ? growing() : shrinking()) : nextQ(name);
  }
  U.BANK.l1 = make;
})();
