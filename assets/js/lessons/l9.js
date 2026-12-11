/*
 * Equal Plans (Lesson 9: equations with multiple terms, C2.3)
 * Key move: combine like terms on each side first, then take the smaller unknown term from BOTH sides.
 * Traps from the handout: take the term from BOTH sides; no solution (4x + 7 = 4x + 9) and every x (3x + 5 = 5 + 3x).
 */
(function () {
  'use strict';
  var U = window.U4, f = U.fmt, E = U.fmtExpr;

  function both(v, neg) {
    // a·v + b = c·v + d with a > c
    var c = U.randInt(1, 5), a = c + U.randInt(1, 5), x = neg ? -U.randInt(1, 8) : U.randInt(2, 10);
    var b = U.nonZero(-12, 15), d = (a - c) * x + b;
    return { a: a, b: b, c: c, d: d, x: x, v: v };
  }
  function bothQ(neg) {
    var p = both(U.pick(['n', 'x', 'a']), neg), v = p.v;
    var swap = Math.random() < 0.5; // put the bigger term on the right sometimes
    var L = E([[p.a, v], [p.b, '']]), R = E([[p.c, v], [p.d, '']]);
    var eq = swap ? R + ' = ' + L : L + ' = ' + R;
    var k = p.a - p.c, rhs = p.d - p.b;
    return new U.Q({
      prompt: 'Solve ' + eq + '.',
      fields: [{ label: v + ' =', prefix: v + ' =', kind: 'num', answer: p.x,
        mistakes: [{ value: (p.d + p.b) / k, msg: 'Undo ' + (p.b > 0 ? '+ ' + p.b + ' by subtracting it from both sides' : '− ' + (-p.b) + ' by adding ' + (-p.b) + ' to both sides') + '.' },
          { value: rhs / p.a, msg: 'Take ' + p.c + v + ' from BOTH sides first, so the ' + v + '-terms are on one side.' },
          { value: -p.x, msg: 'Check the sign: put your answer back into both sides.' }] }],
      success: 'Take ' + E([[p.c, v]]) + ' from both sides: ' + E([[k, v], [p.b, '']]) + ' = ' + f(p.d) + '. Then ' + E([[k, v]]) + ' = ' + f(rhs) + ', so ' + v + ' = ' + f(p.x) + '.',
      hint: '<p>Do the same thing to both sides: take ' + E([[p.c, v]]) + ' from both sides. Then solve the two-step equation that’s left.</p>',
      solution: U.steps([E([[p.a, v], [p.b, '']]) + ' = ' + E([[p.c, v], [p.d, '']]), 'Take ' + E([[p.c, v]]) + ' from both sides: ' + E([[k, v], [p.b, '']]) + ' = ' + f(p.d),
        E([[k, v]]) + ' = ' + f(rhs), v + ' = <strong>' + f(p.x) + '</strong>',
        'Check: ' + p.a + '(' + f(p.x) + ') ' + (p.b < 0 ? '− ' + f(-p.b) : '+ ' + p.b) + ' = ' + f(p.a * p.x + p.b) + ' and ' + p.c + '(' + f(p.x) + ') ' + (p.d < 0 ? '− ' + f(-p.d) : '+ ' + p.d) + ' = ' + f(p.c * p.x + p.d) + ' ✓'])
    });
  }

  function combineFirstQ() {
    // a1·x + b1 − a2·x + b2 = r
    var k = U.randInt(2, 5), a2 = U.randInt(1, 3), a1 = k + a2, x = U.randInt(2, 9), b1 = U.randInt(1, 9), b2 = U.randInt(1, 9), r = k * x + b1 + b2;
    var lhs = E([[a1, 'a'], [b1, ''], [-a2, 'a'], [b2, '']]);
    return new U.Q({
      prompt: 'Solve ' + lhs + ' = ' + r + '.',
      fields: [{ label: 'a =', prefix: 'a =', kind: 'num', answer: x,
        mistakes: [{ value: (r - b1 - b2) / (a1 + a2), msg: 'The − ' + a2 + 'a is subtracted: ' + a1 + 'a − ' + a2 + 'a = ' + k + 'a.' }] }],
      success: 'Combine first: ' + E([[k, 'a'], [b1 + b2, '']]) + ' = ' + r + ', so ' + k + 'a = ' + (r - b1 - b2) + ' and a = ' + x + '.',
      hint: '<p>Combine like terms on the left side first. Then solve the two-step equation.</p>',
      solution: U.steps(['Combine: ' + E([[k, 'a'], [b1 + b2, '']]) + ' = ' + r, k + 'a = ' + r + ' − ' + (b1 + b2) + ' = ' + (r - b1 - b2), 'a = <strong>' + x + '</strong>'])
    });
  }

  function plansQ(name) {
    // Plan A: startA + rateA·n, Plan B: startB + rateB·n, tie at n
    var rb = U.randInt(4, 9), ra = U.randInt(2, rb - 1), n = U.randInt(2, 8), sb = U.randInt(0, 10), sa = sb + (rb - ra) * n;
    var cost = sa + ra * n;
    return new U.Q({
      prompt: name + ' compares two Pixel Run gem plans. Basic costs $' + sa + ' plus $' + ra + ' per pack. Pro costs $' + sb + ' plus $' + rb + ' per pack. For how many packs do they cost the same? What is that cost?',
      fields: [
        { label: 'Packs', kind: 'num', answer: n, mistakes: [{ value: (sa + sb) / (rb - ra), msg: 'Take the numbers to the other side by subtracting.' }] },
        { label: 'Cost', kind: 'num', answer: cost, prefix: '$' }
      ],
      success: sa + ' + ' + ra + 'n = ' + sb + ' + ' + rb + 'n gives ' + (sa - sb) + ' = ' + (rb - ra) + 'n, so n = ' + n + '. Both cost $' + cost + '.',
      hint: '<p>Set the costs equal: ' + sa + ' + ' + ra + 'n = ' + sb + ' + ' + rb + 'n. Take ' + ra + 'n from both sides. Check in BOTH plans.</p>',
      solution: U.steps([sa + ' + ' + ra + 'n = ' + sb + ' + ' + rb + 'n', 'Take ' + ra + 'n from both sides: ' + sa + ' = ' + sb + ' + ' + (rb - ra) + 'n',
        (sa - sb) + ' = ' + (rb - ra) + 'n, so n = <strong>' + n + '</strong>', 'Basic: ' + sa + ' + ' + ra + '(' + n + ') = ' + cost + '. Pro: ' + sb + ' + ' + rb + '(' + n + ') = ' + cost + '. <strong>$' + cost + '</strong>'])
    });
  }

  function howManyQ() {
    var a = U.randInt(2, 6), b = U.randInt(1, 9), kind = U.pick(['none', 'every', 'one']);
    var L = E([[a, 'x'], [b, '']]), R, why;
    if (kind === 'none') { var d = b + U.nonZero(-5, 5); R = E([[a, 'x'], [d, '']]); why = 'Take ' + a + 'x from both sides: ' + b + ' = ' + d + ', which is never true. No solution.'; }
    else if (kind === 'every') { R = b + ' + ' + E([[a, 'x']]); why = 'Both sides are the same expression, so every x works.'; }
    else { var c = a + U.randInt(1, 3), x = U.randInt(1, 6); R = E([[c, 'x'], [b - (c - a) * x, '']]); why = 'The x-terms are different, so there is one solution: x = ' + x + '.'; }
    var opts = ['One solution', 'No solution', 'Every x works'];
    var ans = { one: 0, none: 1, every: 2 }[kind];
    return new U.Q({
      prompt: 'Equal Plans? How many solutions does ' + L + ' = ' + R + ' have?',
      fields: [{ label: 'Pick one', kind: 'choice', options: opts, answer: ans,
        mistakes: [{ test: function () { return true; }, msg: 'Take ' + a + 'x from both sides. What is left?' }] }],
      success: why,
      hint: '<p>Take ' + a + 'x from both sides. If what’s left is never true, there’s no solution. If it’s always true, every x works.</p>',
      solution: '<p>' + why + '</p>'
    });
  }

  function decimalQ() {
    var c = U.pick([0.5, 0.2, 1.5]), a = U.clean(c + U.pick([0.5, 1, 1.5])), x = U.pick([2, 4, 6, 8, 10]), b = U.randInt(1, 6), d = U.clean((a - c) * x + b);
    return new U.Q({
      prompt: 'Solve ' + E([[a, 'x'], [b, '']]) + ' = ' + E([[c, 'x'], [d, '']]) + '.',
      fields: [{ label: 'x =', prefix: 'x =', kind: 'num', answer: x }],
      success: 'Take ' + f(c) + 'x from both sides: ' + f(U.clean(a - c)) + 'x + ' + b + ' = ' + f(d) + ', so ' + f(U.clean(a - c)) + 'x = ' + f(U.clean(d - b)) + ' and x = ' + x + '.',
      hint: '<p>Same moves with decimals: take ' + f(c) + 'x from both sides, then solve.</p>',
      solution: U.steps([f(U.clean(a - c)) + 'x + ' + b + ' = ' + f(d), f(U.clean(a - c)) + 'x = ' + f(U.clean(d - b)), 'x = <strong>' + x + '</strong>'])
    });
  }

  function make(index, nextName) {
    if (index === 0) return bothQ(false);
    if (index === 1) return combineFirstQ();
    if (index === 2) return plansQ(nextName());
    if (index === 3) return bothQ(true);
    if (index === 4) return howManyQ();
    return decimalQ();
  }
  U.BANK.l9 = make;
})();
