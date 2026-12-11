/*
 * Number Line Dash (Lesson 10: solving and graphing inequalities, C2.4)
 * Key move: solve like an equation; multiplying or dividing by a NEGATIVE flips the sign.
 * Closed dot for ≤ and ≥ (the number works), open dot for < and >.
 * Traps from the handout: the answer is a range (n ≥ 7, not n = 7); x > 3 does not include 3.
 */
(function () {
  'use strict';
  var U = window.U4, f = U.fmt;
  var OPS = ['>', '<', '≥', '≤'];
  var WORD = { '>': 'more than', '<': 'less than', '≥': 'at least', '≤': 'at most' };

  function solveQ(neg) {
    var v = neg ? 'x' : 'n', op = U.pick(OPS);
    var a = U.randInt(2, 8), x = U.nonZero(-6, 9), b = U.nonZero(-10, 12);
    if (neg) a = -a;
    var r = a * x + b;
    var lhs = U.fmtExpr([[a, v], [b, '']]);
    var ansOp = neg ? U.FLIP[op] : op;
    var ans = U.fmtIneq(v, ansOp, x);
    var m = [];
    if (neg) m.push({ value: U.fmtIneq(v, op, x), msg: 'You divided by ' + f(a) + ', a NEGATIVE number, so flip the sign.' });
    m.push({ value: U.fmtIneq(v, ansOp, (r + b) / a), msg: 'Undo ' + (b > 0 ? '+ ' + b + ' by subtracting ' + b : '− ' + (-b) + ' by adding ' + (-b)) + '.' });
    return new U.Q({
      prompt: 'Solve ' + lhs + ' ' + op + ' ' + f(r) + '.',
      fields: [{ label: 'Solution', kind: 'ineq', answer: ans, mistakes: m }],
      success: (b > 0 ? 'Subtract ' + b : 'Add ' + (-b)) + ': ' + f(a) + v + ' ' + op + ' ' + f(r - b) + '. Divide by ' + f(a) + (neg ? ' and FLIP' : '') + ': ' + ans + '.',
      hint: '<p>Solve it like an equation: undo ' + (b > 0 ? '+ ' + b : '− ' + (-b)) + ' first, then divide by ' + f(a) + '.' + (neg ? ' Dividing by a negative flips the sign.' : '') + '</p>',
      solution: U.steps([f(a) + v + ' ' + op + ' ' + f(r) + (b > 0 ? ' − ' + b : ' + ' + (-b)) + ' = ' + f(r - b), v + ' ' + ansOp + ' ' + f(r - b) + ' ÷ ' + (a < 0 ? '(' + f(a) + ')' : a) + (neg ? ' (flipped)' : ''), '<strong>' + ans + '</strong>',
        'Test a value: ' + v + ' = ' + f(x + (ansOp === '>' || ansOp === '≥' ? 2 : -2)) + ' gives ' + f(a * (x + (ansOp === '>' || ansOp === '≥' ? 2 : -2)) + b) + ' ' + op + ' ' + f(r) + ', true.'])
    });
  }

  function graphQ() {
    // Inequality → dot and arrow
    var op = U.pick(OPS), x = U.randInt(-4, 4);
    var closed = op === '≥' || op === '≤', right = op === '>' || op === '≥';
    var text = U.fmtIneq('x', op, x);
    return new U.Q({
      prompt: 'Number Line Dash! How do you graph ' + text + '?',
      fields: [
        { label: 'Dot at ' + f(x), kind: 'choice', options: ['Open dot', 'Closed dot'], answer: closed ? 1 : 0,
          mistakes: [{ value: 0, msg: op + ' includes ' + f(x) + ', so the dot is closed (filled in).' }, { value: 1, msg: op + ' does not include ' + f(x) + ', so the dot is open.' }] },
        { label: 'Arrow', kind: 'choice', options: ['To the left', 'To the right'], answer: right ? 1 : 0,
          mistakes: [{ test: function () { return true; }, msg: (right ? 'Bigger' : 'Smaller') + ' numbers work, so the arrow goes to the ' + (right ? 'right' : 'left') + '.' }] }
      ],
      success: (closed ? 'Closed dot: ' + f(x) + ' works.' : 'Open dot: ' + f(x) + ' doesn’t work.') + ' Arrow to the ' + (right ? 'right' : 'left') + '.',
      hint: '<p>Closed dot for ≤ and ≥ (the number works). Open dot for < and >. Arrow toward the numbers that work.</p>',
      solution: '<p>' + text + ': ' + (closed ? 'closed' : 'open') + ' dot at ' + f(x) + ', arrow to the ' + (right ? 'right' : 'left') + '.</p>' +
        U.ineqLine({ min: x - 5, max: x + 5, value: x, closed: closed, dir: right ? 'right' : 'left' })
    });
  }

  function readQ() {
    // Number line → inequality
    var op = U.pick(OPS), x = U.randInt(-5, 5);
    var closed = op === '≥' || op === '≤', right = op === '>' || op === '≥';
    return new U.Q({
      prompt: 'Write the inequality this number line shows.',
      before: U.ineqLine({ min: x - 5, max: x + 5, value: x, closed: closed, dir: right ? 'right' : 'left' }),
      fields: [{ label: 'Inequality', kind: 'ineq', answer: U.fmtIneq('x', op, x),
        mistakes: [{ test: function (v) { return v.op !== op && same(v.value, x) && ((v.op === '>' || v.op === '≥') === right); }, msg: closed ? 'The dot is closed, so ' + f(x) + ' is included: use ≥ or ≤.' : 'The dot is open, so ' + f(x) + ' is not included: use > or <.' },
          { test: function (v) { return same(v.value, x) && ((v.op === '>' || v.op === '≥') !== right); }, msg: 'The arrow points ' + (right ? 'right, to bigger numbers' : 'left, to smaller numbers') + '.' }] }],
      success: (closed ? 'Closed dot' : 'Open dot') + ' at ' + f(x) + ', arrow ' + (right ? 'right' : 'left') + ': x ' + op + ' ' + f(x) + '.',
      hint: '<p>Open dot: < or >. Closed dot: ≤ or ≥. Arrow right: bigger numbers (>). Arrow left: smaller numbers (<).</p>',
      solution: '<p><strong>x ' + op + ' ' + f(x) + '</strong></p>'
    });
  }
  function same(a, b) { return U.same(a, b); }

  function storyQ(name) {
    // at least: start + rate·n ≥ goal → smallest whole n
    var rate = U.randInt(4, 9), start = U.randInt(2, 15), n = U.randInt(5, 12), exact = Math.random() < 0.5;
    var goal = start + rate * n - (exact ? 0 : U.randInt(1, rate - 1));
    var need = Math.ceil((goal - start) / rate);
    return new U.Q({
      prompt: name + ' has ' + start + ' points and earns ' + rate + ' points per level. ' + name + ' needs at least ' + goal + ' points to unlock the boss. Solve ' + rate + 'n + ' + start + ' ≥ ' + goal + '. What is the fewest levels?',
      fields: [
        { label: 'Solution', kind: 'ineq', answer: U.fmtIneq('n', '≥', need),
          okTest: function (v) { return v.v === 'n' && v.op === '≥' && (Math.abs(v.value - (goal - start) / rate) < 0.01 || U.same(v.value, need)); },
          mistakes: [{ test: function (v) { return v.op === '≤' || v.op === '<'; }, msg: '“At least” means ≥.' }] },
        { label: 'Fewest levels', kind: 'num', answer: need, mistakes: exact ? [] : [{ value: need - 1, msg: 'Level ' + (need - 1) + ' gives ' + (start + rate * (need - 1)) + ', not enough. Round UP.' }] }
      ],
      success: rate + 'n ≥ ' + (goal - start) + ', so n ≥ ' + f(Math.round((goal - start) / rate * 100) / 100) + (exact ? '' : '…') + '. Fewest levels: ' + need + '.',
      hint: '<p>Solve it like an equation: subtract ' + start + ', then divide by ' + rate + '. Then pick the smallest whole number that works.</p>',
      solution: U.steps([rate + 'n ≥ ' + goal + ' − ' + start + ' = ' + (goal - start), 'n ≥ ' + (goal - start) + ' ÷ ' + rate + ' = ' + f(Math.round((goal - start) / rate * 100) / 100) + (exact ? '' : '… (not whole)'),
        'Fewest levels: <strong>' + need + '</strong>. Check: ' + start + ' + ' + rate + ' × ' + need + ' = ' + (start + rate * need) + ' ≥ ' + goal + ' ✓'])
    });
  }

  function testQ() {
    var a = U.randInt(2, 5), b = U.nonZero(-6, 6), op = U.pick(OPS), x = U.randInt(1, 6);
    var t = x + U.pick([-1, 0, 0, 1]), r = a * x + b, val = a * t + b;
    var truth = op === '>' ? val > r : op === '<' ? val < r : op === '≥' ? val >= r : val <= r;
    return new U.Q({
      prompt: 'Is x = ' + t + ' a solution of ' + U.fmtExpr([[a, 'x'], [b, '']]) + ' ' + op + ' ' + f(r) + '?',
      fields: [{ label: 'Pick one', kind: 'choice', options: ['Yes', 'No'], answer: truth ? 0 : 1,
        mistakes: [{ test: function () { return true; }, msg: 'Put x = ' + t + ' in: ' + a + '(' + t + ') ' + (b < 0 ? '− ' + (-b) : '+ ' + b) + ' = ' + f(val) + '. Is ' + f(val) + ' ' + op + ' ' + f(r) + ' true?' }] }],
      success: a + '(' + t + ') ' + (b < 0 ? '− ' + (-b) : '+ ' + b) + ' = ' + f(val) + ', and ' + f(val) + ' ' + op + ' ' + f(r) + ' is ' + (truth ? 'true' : 'false') + '.',
      hint: '<p>Test the value: put x = ' + t + ' in and see if the statement is true. Careful at the boundary: ' + f(r) + ' > ' + f(r) + ' is false, but ' + f(r) + ' ≥ ' + f(r) + ' is true.</p>',
      solution: '<p>' + a + '(' + t + ') ' + (b < 0 ? '− ' + (-b) : '+ ' + b) + ' = ' + f(val) + '. Is ' + f(val) + ' ' + op + ' ' + f(r) + '? <strong>' + (truth ? 'Yes' : 'No') + '</strong>.</p>'
    });
  }

  function make(index, nextName) {
    if (index === 0) return solveQ(false);
    if (index === 1) return graphQ();
    if (index === 2) return readQ();
    if (index === 3) return solveQ(true);
    if (index === 4) return storyQ(nextName());
    return testQ();
  }
  U.BANK.l10 = make;
})();
