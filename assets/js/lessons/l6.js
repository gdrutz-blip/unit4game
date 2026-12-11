/*
 * Tile Match (Lesson 6: combining like terms, C2.1)
 * Key move: like terms have the same variable part. Add or subtract the coefficients; a lone c means 1c.
 * Traps from the handout: unlike terms stay separate (5c + 3g is NOT 8cg); 6c − 2c + c is 5c, not 3c;
 * the sign in front belongs to the term.
 */
(function () {
  'use strict';
  var U = window.U4, f = U.fmt;

  var combine = U.combine;

  function groupLines(terms) {
    var order = [], groups = {};
    terms.forEach(function (t) { if (!(t[1] in groups)) { order.push(t[1]); groups[t[1]] = []; } groups[t[1]].push(t); });
    return order.map(function (k) {
      var g = groups[k], tot = g.reduce(function (s, t) { return U.clean(s + t[0]); }, 0);
      return (k ? k + '-terms' : 'Numbers') + ': ' + U.fmtExpr(g) + ' = ' + U.fmtExpr([[tot, k]]);
    });
  }

  function simplifyQ(prompt, terms, extra) {
    var ans = U.fmtExpr(combine(terms));
    var vars = {}; terms.forEach(function (t) { if (t[1]) vars[t[1]] = true; });
    var keys = Object.keys(vars);
    var mistakes = (extra || []).slice();
    if (keys.length === 2) {
      var allCoef = terms.filter(function (t) { return t[1]; }).reduce(function (s, t) { return s + t[0]; }, 0);
      mistakes.push({ value: U.fmtExpr([[allCoef, keys.slice().sort().join('')]].concat(terms.filter(function (t) { return !t[1]; }).length ? [[terms.filter(function (t) { return !t[1]; }).reduce(function (s, t) { return s + t[0]; }, 0), '']] : [])),
        msg: 'Unlike terms stay separate: ' + keys[0] + ' and ' + keys[1] + ' can’t be combined. ' + keys.join('') + ' means ' + keys[0] + ' × ' + keys[1] + '.' });
    }
    // Sign slip: every subtraction treated as addition.
    var signSlip = U.fmtExpr(combine(terms.map(function (t, i) { return i === 0 ? t : [Math.abs(t[0]), t[1]]; })));
    if (signSlip !== ans) mistakes.push({ value: signSlip, msg: 'The sign in front belongs to the term: a − in front means that term is subtracted.' });
    return new U.Q({
      prompt: prompt + ' Simplify <span class="math">' + U.fmtExpr(terms) + '</span>.',
      fields: [{ label: 'Simplest form', kind: 'expr', answer: ans, mistakes: mistakes, wrong: 'Group the like terms and add their coefficients. Check by putting the same numbers into both.' }],
      success: U.fmtExpr(terms) + ' = ' + ans + '.',
      hint: '<p>Like terms have the same letter. Group them, then add or subtract the coefficients. A lone ' + (keys[0] || 'x') + ' means 1' + (keys[0] || 'x') + '. The sign in front belongs to the term.</p>',
      solution: U.steps(groupLines(terms).concat(['<strong>' + ans + '</strong>']))
    });
  }

  function make(index, nextName) {
    var name = nextName();
    var a, b, cc, d;
    if (index === 0) {
      a = U.randInt(2, 7); b = U.randInt(2, 6); cc = U.randInt(2, 7);
      return simplifyQ(name + '’s bag has coin tiles (c) and gem tiles (g).', [[a, 'c'], [b, 'g'], [cc, 'c']]);
    }
    if (index === 1) {
      // 6c − 2c + c: the lone c is added
      a = U.randInt(5, 9); b = U.randInt(2, a - 2);
      var v = U.pick(['c', 'g', 's']);
      return simplifyQ('Tile Match!', [[a, v], [-b, v], [1, v]],
        [{ value: U.fmtExpr([[a - b - 1, v]]), msg: 'The last ' + v + ' is ADDED: + ' + v + ' means + 1' + v + '.' },
          { value: U.fmtExpr([[a - b, v]]), msg: 'Don’t forget the lone ' + v + ': it means 1' + v + '.' }]);
    }
    if (index === 2) {
      a = U.randInt(2, 7); b = U.randInt(3, 9); cc = U.randInt(1, a - 1); d = U.randInt(1, 8);
      return simplifyQ(name + ' adds up a level’s path.', [[a, 'x'], [b, ''], [-cc, 'x'], [Math.random() < 0.5 ? d : -d, '']]);
    }
    if (index === 3) {
      // 3c − 2g − 5c + 6g: negatives
      a = U.randInt(2, 5); b = U.randInt(2, 5); cc = U.randInt(a + 1, 9); d = U.randInt(1, 8);
      return simplifyQ('Opposite tiles make zero pairs.', [[a, 'c'], [-b, 'g'], [-cc, 'c'], [d, 'g']]);
    }
    if (index === 4) {
      a = U.pick([1.5, 2.5, 0.5]); b = U.randInt(2, 6); cc = U.pick([0.5, 1.5, 2]); d = U.randInt(1, 9);
      return simplifyQ(name + ' checks the boost formula.', [[a, 'n'], [b, ''], [cc, 'n'], [-d, '']]);
    }
    return matchQ(name);
  }

  /** Which one is NOT equal to the others? (like Medium question 8) */
  function matchQ(name) {
    var m = U.randInt(2, 5), n = U.randInt(2, 5);
    var right = [[m, 'm'], [n, 'n']];
    var A = U.fmtExpr([[m + 1, 'm'], [n, 'n'], [-1, 'm']]);
    var B = U.fmtExpr(right);
    var C = U.fmtExpr([[n, 'n'], [m + 2, 'm'], [-2, 'm']]);
    var odd = U.fmtExpr([[m + n, 'mn']]);
    var opts = U.shuffle([A, B, C, odd]);
    return new U.Q({
      prompt: name + ' made four tile cards. Which one is NOT equal to the others?',
      fields: [{ label: 'Pick the odd one out', kind: 'choice', options: opts, answer: opts.indexOf(odd),
        mistakes: [{ test: function () { return true; }, msg: 'Simplify each card. Unlike terms (m and n) stay separate.' }] }],
      success: odd + ' is the odd one: the others all simplify to ' + B + '. m and n are unlike terms, so they can’t make ' + (m + n) + 'mn.',
      hint: '<p>Simplify each card by combining like terms. m and n are unlike: they stay separate.</p>',
      solution: U.steps([A + ' = ' + B, C + ' = ' + B, B + ' is already simplest.', '<strong>' + odd + '</strong> is not equal: you can’t add m-terms and n-terms into mn-terms.'])
    });
  }

  U.BANK.l6 = make;
})();
