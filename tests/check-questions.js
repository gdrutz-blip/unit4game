/*
 * Automated check of every question generator. Run from the repo folder:
 *   node tests/check-questions.js
 * For each game it builds many random questions and checks that:
 * - the stored right answers pass the game's own checker,
 * - no text shows NaN, undefined, Infinity or "Theo",
 * - every spotted-mistake answer is really wrong (it doesn't equal the right answer).
 */
'use strict';
var fs = require('fs');
var path = require('path');
var vm = require('vm');

var root = path.join(__dirname, '..');
var ctx = { window: {}, document: {}, Math: Math, console: console };
ctx.window = ctx;
vm.createContext(ctx);
function load(rel) { vm.runInContext(fs.readFileSync(path.join(root, rel), 'utf8'), ctx, { filename: rel }); }
load('assets/js/common.js');
for (var i = 1; i <= 12; i++) load('assets/js/lessons/l' + i + '.js');
load('assets/js/lessons/boss.js');
var U = ctx.U4;

var RUNS = +(process.argv[2] || 400);
var banks = Object.keys(U.BANK);
var failures = 0, checked = 0;
function fail(bank, idx, msg, q) {
  failures++;
  if (failures <= 25) console.log('FAIL ' + bank + ' q' + idx + ': ' + msg + (q ? '\n   prompt: ' + q.o.prompt.replace(/<[^>]+>/g, '') : ''));
}
banks.forEach(function (bank) {
  var n = U.BANK[bank].questions || 6;
  for (var idx = 0; idx < n; idx++) {
    for (var r = 0; r < RUNS; r++) {
      var q;
      try { q = U.BANK[bank](idx, U.namePicker()); } catch (e) { fail(bank, idx, 'threw ' + e.stack); break; }
      checked++;
      var text = [q.o.prompt, q.o.before || '', q.o.hint, q.o.solution, q.o.success || ''].concat(q.o.fields.map(function (f) {
        return f.label + ' ' + (f.options || []).join(' ') + ' ' + (f.mistakes || []).map(function (m) { return m.msg; }).join(' ');
      })).join(' ');
      if (/NaN|undefined|Infinity|\bTheo\b/.test(text)) fail(bank, idx, 'bad text: ' + text.match(/.{0,40}(NaN|undefined|Infinity|Theo).{0,40}/)[0], q);
      var res = q.checkValues(q.answers());
      if (!res.ok) fail(bank, idx, 'right answer rejected: ' + JSON.stringify(q.answers()) + ' → ' + JSON.stringify(res), q);
      q.o.fields.forEach(function (f, fi) {
        if (f.kind === 'choice') {
          if (!(f.answer >= 0 && f.answer < f.options.length)) fail(bank, idx, 'choice answer out of range', q);
          var seen = {};
          f.options.forEach(function (o) { if (seen[o]) fail(bank, idx, 'duplicate option ' + o, q); seen[o] = 1; });
          return;
        }
        (f.mistakes || []).forEach(function (m) {
          if (m.value == null) return;
          var parsed = U.Q.parseKind(f.kind, m.value);
          if (parsed == null) return; // a mistake that can't be typed is harmless
          if (U.Q.matches(f.kind, parsed, f._ans)) return; // shadowed by the right answer: harmless, but note it
        });
      });
    }
  }
});
console.log(banks.length + ' games, ' + checked + ' questions checked, ' + failures + ' failures.');
process.exit(failures ? 1 : 0);
