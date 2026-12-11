/*
 * Boss rounds. Each one mixes questions from the lesson games, plus "Which tool?" questions
 * from the Toolkit table. Load the lesson files a boss uses before this file.
 *
 * Checkpoint Boss: after Lesson 5 (mid-unit review): Lessons 1 to 5.
 * Launch Day Boss: after Lesson 12 (unit review): the whole unit, like the test's C1, C2 and C3.
 */
(function () {
  'use strict';
  var U = window.U4;

  var SCENES = {
    'Pattern rule': [
      function () { var s = 5 * U.randInt(4, 12), r = 5 * U.randInt(2, 5); return 'Pixel Run starts with ' + s + ' players and gains ' + r + ' players every day. Pixie wants an expression for the players after n days.'; },
      function () { var s = 10 * U.randInt(6, 12), r = U.randInt(3, 9); return 'A shield starts at ' + s + ' and drops ' + r + ' with each hit. Write a rule for the shield after n hits.'; }
    ],
    'Work backwards': [
      function () { var a = U.randInt(3, 9), b = U.randInt(5, 40); return 'The coin rule is ' + a + 'n + ' + b + '. Which level is the first to reach ' + (a * U.randInt(10, 30) + b) + ' coins?'; },
      function () { var s = 10 * U.randInt(7, 12), r = U.randInt(4, 8); return 'A timer follows t = ' + s + ' − ' + r + 'n. When does it reach ' + (s - r * U.randInt(4, 9)) + ' seconds?'; }
    ],
    'Evaluate': [
      function () { return 'Find the value of 3x − 2y when x = ' + U.randInt(2, 8) + ' and y = −' + U.randInt(1, 5) + '.'; },
      function () { return 'A player has p = ' + U.randInt(4, 12) + ', m = ' + U.randInt(1, 5) + ' and b = ' + 2 * U.randInt(1, 6) + '. What is their score S = 3p − 2m + 0.5b?'; }
    ],
    'Combine like terms': [
      function () { return 'Pixie fences a map ' + U.randInt(2, 5) + 'x + ' + U.randInt(1, 9) + ' long and x − ' + U.randInt(1, 4) + ' wide. Write the perimeter in simplest form.'; },
      function () { return 'Simplify ' + U.randInt(3, 8) + 'c − ' + U.randInt(2, 5) + 'g + c + ' + U.randInt(2, 7) + 'g.'; }
    ],
    'Equation': [
      function () { var a = U.randInt(2, 4), b = a + U.randInt(1, 3); return 'Basic costs $' + U.randInt(10, 20) + ' plus $' + a + ' per pack. Pro costs $' + U.randInt(1, 8) + ' plus $' + b + ' per pack. For how many packs do they cost the same?'; },
      function () { return 'Racer A starts ' + 10 * U.randInt(5, 15) + ' m ahead and runs 6 m each second. Racer B starts at 0 m and runs 10 m each second. When are they at the same spot?'; }
    ],
    'Inequality': [
      function () { var r = U.randInt(4, 9); return 'A player has ' + U.randInt(2, 12) + ' points and earns ' + r + ' per level. They need at least ' + 10 * U.randInt(5, 9) + ' points. How many levels?'; },
      function () { return 'A level must take less than 90 seconds. The run takes 30 seconds plus ' + U.randInt(3, 6) + ' seconds for each jump. What is the most jumps a player can make?'; }
    ],
    'Code': [
      function () { return 'Pixie has a list of ' + U.randInt(20, 40) + ' player ratings and wants the mean rating.'; },
      function () { return 'Pixie has a list of coins for every level and wants to know how many levels had at least 5 coins.'; }
    ]
  };

  function toolQ(tools) {
    var tool = U.pick(tools);
    var scene = U.pick(SCENES[tool])();
    var opts = U.TOOLS.slice();
    return new U.Q({
      prompt: 'Which tool? Read the question, then pick the tool you’d use. (You don’t need to solve it.)',
      before: '<p class="scene">' + scene + '</p>',
      fields: [{ label: 'Tool', kind: 'choice', options: opts, answer: opts.indexOf(tool),
        mistakes: [{ test: function () { return true; }, msg: 'Look for the key words: ' + U.TOOL_CLUES[tool] + '.' }] }],
      success: U.TOOL_CLUES[tool] + '.',
      hint: '<p>Find the key words in the question, then use the “Which tool?” table:</p><ul>' +
        U.TOOLS.map(function (t) { return '<li><strong>' + t + ':</strong> ' + U.TOOL_CLUES[t] + '</li>'; }).join('') + '</ul>',
      solution: '<p><strong>' + tool + '</strong>: ' + U.TOOL_CLUES[tool] + '.</p>'
    });
  }

  function from(bank, idxs) { return function (nextName) { return U.BANK[bank](U.pick(idxs), nextName); }; }

  var CHECKPOINT = [
    from('l1', [3, 5]),
    from('l2', [1, 2, 3]),
    from('l3', [2, 3, 5]),
    from('l4', [2, 4]),
    from('l5', [1, 2, 3]),
    function () { return toolQ(['Pattern rule', 'Work backwards', 'Evaluate']); }
  ];
  var LAUNCH = [
    function () { return toolQ(U.TOOLS); },
    from('l3', [1, 3, 4]),
    from('l7', [3, 4]),
    from('l9', [0, 2, 3]),
    from('l10', [3, 4]),
    function () { return toolQ(U.TOOLS); },
    from('l11', [2, 3, 5]),
    from('l12', [1, 2, 4])
  ];

  U.BANK.checkpoint = function (index, nextName) { return CHECKPOINT[index](nextName); };
  U.BANK.checkpoint.questions = CHECKPOINT.length;
  U.BANK.launch = function (index, nextName) { return LAUNCH[index](nextName); };
  U.BANK.launch.questions = LAUNCH.length;
  U.toolQ = toolQ;
})();
