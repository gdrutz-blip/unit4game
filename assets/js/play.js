/*
 * Starts a game page. The page's <body> says which game and question bank to use:
 *   <body class="game-page" data-game="pattern-race" data-bank="l1">
 * The bank comes from assets/js/lessons/<bank>.js (or boss.js), loaded before this file.
 */
(function () {
  'use strict';
  var body = document.body;
  var bank = window.U4.BANK[body.getAttribute('data-bank')];
  if (!bank) return;
  window.U4.runRound({
    id: body.getAttribute('data-game'),
    questions: bank.questions || 6,
    makeQuestion: bank
  });
})();
