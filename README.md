# Pixie's Pixels: Unit 4 practice games

Practice games for Grade 8 math, Unit 4: Patterns, Algebra and Coding (Ontario: C1.1 to C1.4, C2.1 to C2.4, C3.1, C3.2).
Students help Pixie build the game Pixel Run. There is one game for each of the 12 lessons, plus a mid-unit boss and a unit review boss.

- Plain HTML, CSS and JavaScript. No frameworks, no build step, no backend.
- No logins and no student data. Stars are saved in `localStorage` on the device only.
  The Content-Security-Policy (`connect-src 'none'`) stops the pages from sending anything anywhere.

## What's here

| Path | What it is |
|---|---|
| `index.html` | Home screen: the Pixel Run level select, one tile per game. A tile gets a star once that game is completed. |
| `pattern-race/` | Lesson 1: Pattern Race. Rate of change and initial value from a table, linear or not. |
| `quick-draw/` | Lesson 2: Equation Quick Draw. Expressions and equations from a table, story or dot graph. |
| `rule-breaker/` | Lesson 3: Rule Breaker. Predict from the rule, work backwards, first step more than a target. |
| `decimal-ladder/` | Lesson 4: Decimal Ladder. Decimal and fraction patterns. |
| `target-score/` | Lesson 5: Target Score. Evaluating expressions with several variables, negatives, decimals and fractions. |
| `checkpoint-boss/` | Mid-unit · Boss: Checkpoint Boss. Mixed review of Lessons 1 to 5, with “which tool?” questions. |
| `tile-match/` | Lesson 6: Tile Match. Combining like terms. |
| `binomial-builder/` | Lesson 7: Binomial Builder. Adding binomials, perimeters, the missing binomial. |
| `balance-it/` | Lesson 8: Balance It. One-step and two-step equations. |
| `equal-plans/` | Lesson 9: Equal Plans. Equations with variables on both sides, and how many solutions. |
| `number-line-dash/` | Lesson 10: Number Line Dash. Solving and graphing inequalities. |
| `predict-duel/` | Lesson 11: Predict Duel. Predicting Python output with lists, loops and if. |
| `fix-the-code/` | Lesson 12: Fix the Code. Altering and fixing Python code. |
| `launch-boss/` | Unit review · Boss: Launch Day Boss. Multi-step review of all 12 lessons; pick the tool first. |
| `teacher/` | Teacher page: how to use the site, games by lesson and expectation, privacy notes. |
| `assets/js/common.js` | Shared code: name list, answer checking for numbers, expressions, equations and inequalities, number lines and dot graphs, saved stars, and the round engine (hint after one wrong try, worked solution after two). |
| `assets/js/lessons/l1.js` to `l12.js` | Each lesson's question generators, hints and worked solutions. |
| `assets/js/lessons/boss.js` | The two boss rounds, built from the lesson questions plus “which tool?” questions. |
| `assets/js/play.js` | Starts the round for the game named on the page. |
| `assets/js/calculator.js` | Optional calculator on every game page (closed by default). Set `ENABLED = false` at the top to turn it off for the whole site. |
| `assets/css/style.css` | All styles. |
| `tests/check-questions.js` | Builds thousands of random questions and checks every answer passes its own checker. |

## Put it online with GitHub Pages

1. Merge the pull request into `main`.
2. In the repo, open **Settings → Pages**. Under **Build and deployment**, pick **Deploy from a branch**, then branch `main` and folder `/ (root)`, and press **Save**.
3. After a few minutes the site is at https://gdrutz-blip.github.io/unit4game/.

The empty `.nojekyll` file tells GitHub Pages to serve the files as they are.

## Check the questions

```bash
node tests/check-questions.js        # 400 random questions per question type
node tests/check-questions.js 2000   # more
```

## Run it on your computer

Run a tiny local server from this folder (opening the file directly will not follow the game links):

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Adding or changing a question

Each lesson file registers `U4.BANK.lN = make(index, nextName)`, which returns question `index` (0 to 5) of the round.
Most questions are a `new U.Q({ ... })` with a prompt, the answer fields (`num`, `expr`, `ineq` or `choice`), common mistakes with their feedback, a hint and a worked solution. See the comment above `Q` in `common.js`.
Run the test after any change.
